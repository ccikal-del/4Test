<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\Vulnerability;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class ScanJobController extends Controller
{
    public function index(): Response
    {
        $targets = Target::query()
            ->orderBy('name')
            ->get()
            ->map(static fn (Target $target): array => [
                'id' => $target->id,
                'name' => $target->name,
                'targetUrl' => $target->target_url,
                'targetType' => $target->target_type,
                'environment' => $target->environment,
                'isVerified' => $target->is_verified,
            ])
            ->values()
            ->all();

        $scanProfiles = ScanProfile::query()
            ->orderBy('id')
            ->get()
            ->map(static fn (ScanProfile $profile): array => [
                'id' => $profile->id,
                'name' => $profile->name,
                'zapScanPolicy' => $profile->zap_scan_policy,
                'spiderEnabled' => $profile->spider_enabled,
                'activeScanEnabled' => $profile->active_scan_enabled,
                'maxDurationMinutes' => $profile->max_duration_minutes,
            ])
            ->values()
            ->all();

        $activeJob = ScanJob::query()
            ->with(['target', 'scanProfile', 'vulnerabilities'])
            ->whereIn('status', ['running', 'queued', 'paused'])
            ->latest('id')
            ->first();

        if ($activeJob !== null) {
            $this->syncProgress($activeJob);

            if (! in_array($activeJob->status, ['running', 'queued', 'paused'], true)) {
                $activeJob = null;
            }
        }

        $activeScan = null;
        if ($activeJob !== null) {
            $startedAt = $activeJob->started_at ?? $activeJob->created_at;
            $elapsed = $startedAt !== null ? $startedAt->diffForHumans(null, true) : '0m';

            $findings = $activeJob->vulnerabilities
                ->take(3)
                ->map(static fn (Vulnerability $vuln): array => [
                    'id' => $vuln->id,
                    'title' => $vuln->title,
                    'severity' => $vuln->severity,
                    'url' => $vuln->url,
                    'status' => $vuln->status,
                ])
                ->values()
                ->all();

            $counts = $activeJob->severityCounts();

            $activeScan = [
                'id' => $activeJob->id,
                'zapScanId' => $activeJob->zap_scan_id ?? (string) $activeJob->id,
                'status' => $activeJob->status,
                'progress' => $activeJob->progress,
                'elapsedText' => $elapsed,
                'targetId' => $activeJob->target_id,
                'targetName' => $activeJob->target->name,
                'targetUrl' => $activeJob->target->target_url,
                'profileName' => $activeJob->scanProfile->name,
                'summaryHigh' => $counts['high'],
                'summaryMedium' => $counts['medium'],
                'summaryLow' => $counts['low'],
                'findings' => $findings,
            ];
        }

        $recentScans = ScanJob::query()
            ->with(['target', 'scanProfile', 'vulnerabilities'])
            ->where('status', 'completed')
            ->latest('finished_at')
            ->latest('id')
            ->take(10)
            ->get()
            ->map(static fn (ScanJob $job): array => [
                'id' => $job->id,
                'zapScanId' => $job->zap_scan_id ?? (string) $job->id,
                'status' => $job->status,
                'progress' => $job->progress,
                'targetId' => $job->target_id,
                'targetName' => $job->target->name,
                'targetUrl' => $job->target->target_url,
                'profileName' => $job->scanProfile->name,
                'finishedAtHuman' => ($job->finished_at ?? $job->updated_at)?->diffForHumans() ?? 'Recently',
                'summaryHigh' => $job->severityCounts()['high'],
                'summaryMedium' => $job->severityCounts()['medium'],
                'summaryLow' => $job->severityCounts()['low'],
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/ScanPage', [
            'targets' => $targets,
            'scanProfiles' => $scanProfiles,
            'activeScan' => $activeScan,
            'recentScans' => $recentScans,
        ]);
    }

    /**
     * Ambil progress spider dari ZAP, lalu simpan ke scan job.
     * Status: running selama < 100, completed saat spider selesai.
     */
    private function syncProgress(ScanJob $scanJob): void
    {
        if ($scanJob->zap_scan_id === null || $scanJob->status === 'paused') {
            return;
        }

        try {
            $response = Http::timeout(5)->get(rtrim((string) env('ZAP_URL'), '/').'/JSON/spider/view/status/', [
                'apikey' => env('ZAP_API_KEY'),
                'scanid' => $scanJob->zap_scan_id,
            ]);

            $status = $response->successful()
                ? filter_var($response->json('status'), FILTER_VALIDATE_INT)
                : false;

            if ($status === false) {
                return;
            }

            $progress = max(0, min(100, $status));

            $scanJob->progress = $progress;
            $scanJob->status = $progress >= 100 ? 'completed' : 'running';

            if ($progress >= 100 && $scanJob->finished_at === null) {
                $scanJob->finished_at = now();
            }

            $scanJob->save();

            // Spider selesai: tarik alert dari ZAP dan simpan sebagai vulnerability.
            if ($progress >= 100) {
                $this->syncVulnerabilities($scanJob);
            }
        } catch (\Throwable $e) {
            // ZAP sedang tidak bisa dihubungi: pakai progress terakhir, coba lagi saat refresh.
            Log::warning('ZAP progress sync failed', [
                'scan_job_id' => $scanJob->id,
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Simpan alert ZAP ke tabel vulnerabilities, di-dedupe lewat fingerprint.
     */
    private function syncVulnerabilities(ScanJob $scanJob): void
    {
        try {
            $response = Http::timeout(10)->get(rtrim((string) env('ZAP_URL'), '/').'/JSON/core/view/alerts/', [
                'apikey' => env('ZAP_API_KEY'),
                'baseurl' => $scanJob->target->scanUrl(),
                // 'start' => 0,
                // 'count' => 500,
            ]);
        } catch (\Throwable $e) {
            Log::warning('ZAP alerts request failed', [
                'scan_job_id' => $scanJob->id,
                'error' => $e->getMessage(),
            ]);

            return;
        }

        if (! $response->successful()) {
            Log::warning('ZAP alerts request returned an error', [
                'scan_job_id' => $scanJob->id,
                'status' => $response->status(),
            ]);

            return;
        }

        $alerts = (array) $response->json('alerts', []);

        DB::transaction(function () use ($scanJob, $alerts): void {
            foreach ($alerts as $alert) {
                if (! is_array($alert)) {
                    continue;
                }

                try {
                    $this->storeVulnerability($scanJob, $alert);
                } catch (\Throwable $e) {
                    // Satu alert bermasalah tidak boleh membatalkan alert lainnya.
                    Log::warning('ZAP alert could not be stored', [
                        'scan_job_id' => $scanJob->id,
                        'plugin_id' => $alert['pluginId'] ?? null,
                        'error' => $e->getMessage(),
                    ]);
                }
            }
        });
    }

    /**
     * @param  array<string, mixed>  $alert
     */
    private function storeVulnerability(ScanJob $scanJob, array $alert): void
    {
        $url = (string) ($alert['url'] ?? $scanJob->target->scanUrl());
        $parameter = trim((string) ($alert['param'] ?? '')) ?: null;
        $cweId = (int) ($alert['cweid'] ?? 0);
        $fingerprint = hash('sha256', implode('|', [
            $scanJob->target_id,
            (int) ($alert['pluginId'] ?? 0),
            $url,
            $parameter,
        ]));

        $vulnerability = Vulnerability::query()->firstOrNew(['fingerprint' => $fingerprint]);
        $vulnerability->fill([
            'title' => (string) ($alert['alert'] ?? $alert['name'] ?? 'ZAP finding'),
            'owasp_category' => $this->owaspCategory($alert),
            // ZAP memakai -1 untuk alert tanpa CWE; kolom cwe_id unsigned.
            'cwe_id' => $cweId > 0 ? $cweId : null,
            'severity' => match (strtolower((string) ($alert['risk'] ?? ''))) {
                'high' => 'high',
                'medium' => 'medium',
                default => 'low',
            },
            'url' => $url,
            'parameter' => $parameter,
            'attack_payload' => trim((string) ($alert['attack'] ?? '')) ?: null,
            'evidence_request' => trim((string) ($alert['method'] ?? '').' '.$url) ?: null,
            'evidence_response' => trim((string) ($alert['evidence'] ?? '')) ?: null,
            'remediation_recommendation' => trim((string) ($alert['solution'] ?? '')) ?: null,
        ]);
        $vulnerability->scanJob()->associate($scanJob);
        $vulnerability->target()->associate($scanJob->target);
        $vulnerability->save();
    }

    /**
     * Kategori OWASP dari tag alert ZAP, contoh OWASP_2021_A05 -> A05:2021.
     *
     * @param  array<string, mixed>  $alert
     */
    private function owaspCategory(array $alert): ?string
    {
        foreach (array_keys((array) ($alert['tags'] ?? [])) as $tag) {
            if (preg_match('/^OWASP_(\d{4})_A(\d{2})/', (string) $tag, $matches) === 1) {
                return 'A'.$matches[2].':'.$matches[1];
            }
        }

        return null;
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'target_id' => ['required', 'exists:targets,id'],
            'scan_profile_id' => ['required', 'exists:scan_profiles,id'],
            'zap_scan_id' => ['nullable', 'string', 'max:255'],
        ]);

        $target = Target::query()->findOrFail($validated['target_id']);
        abort_unless($target->is_verified, 403);

        $profile = ScanProfile::query()->findOrFail($validated['scan_profile_id']);

        $hasZapScanId = isset($validated['zap_scan_id']) && trim($validated['zap_scan_id']) !== '';

        $scanJob = new ScanJob([
            'zap_scan_id' => $hasZapScanId ? trim($validated['zap_scan_id']) : (string) random_int(1004, 9999),
            'status' => $hasZapScanId ? 'running' : 'queued',
            'progress' => 0,
            'started_at' => now(),
        ]);
        $scanJob->target()->associate($target);
        $scanJob->scanProfile()->associate($profile);
        $scanJob->save();

        if ($hasZapScanId) {
            $this->syncProgress($scanJob);
        }

        return back();
    }

    public function updateStatus(Request $request, ScanJob $scanJob): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:queued,running,paused,stopped,completed'],
        ]);

        $nextStatus = $validated['status'];
        $scanJob->status = $nextStatus;
        if ($nextStatus === 'stopped' || $nextStatus === 'completed') {
            $scanJob->finished_at = now();
        }
        $scanJob->save();

        if ($scanJob->zap_scan_id !== null) {
            $zapAction = match ($nextStatus) {
                'paused' => 'pause',
                'running' => 'resume',
                'stopped' => 'stop',
                default => null,
            };

            if ($zapAction !== null && env('ZAP_URL')) {
                try {
                    Http::timeout(3)->get(rtrim((string) env('ZAP_URL'), '/')."/JSON/spider/action/{$zapAction}/", [
                        'apikey' => env('ZAP_API_KEY'),
                        'scanId' => $scanJob->zap_scan_id,
                    ]);
                } catch (\Throwable $e) {
                    Log::warning('ZAP spider status action failed', [
                        'scan_job_id' => $scanJob->id,
                        'action' => $zapAction,
                        'error' => $e->getMessage(),
                    ]);
                }
            }
        }

        return back();
    }
}
