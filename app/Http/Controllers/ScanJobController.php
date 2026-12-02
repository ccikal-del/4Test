<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\Vulnerability;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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
                'targetUrl' => $target->target_url ?? $target->api_spec_url ?? $target->name,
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
                'owaspFocus' => $profile->owasp_focus ?? [],
            ])
            ->values()
            ->all();

        $activeJob = ScanJob::query()
            ->with(['target', 'scanProfile', 'vulnerabilities'])
            ->whereIn('status', ['running', 'queued', 'paused'])
            ->latest('id')
            ->first();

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

            $activeScan = [
                'id' => $activeJob->id,
                'zapScanId' => $activeJob->zap_scan_id ?? (string) $activeJob->id,
                'status' => $activeJob->status,
                'progress' => $activeJob->progress,
                'elapsedText' => $elapsed,
                'targetId' => $activeJob->target_id,
                'targetName' => $activeJob->target->name,
                'targetUrl' => $activeJob->target->target_url ?? $activeJob->target->api_spec_url ?? $activeJob->target->name,
                'profileName' => $activeJob->scanProfile->name,
                'summaryHigh' => $activeJob->summary_high,
                'summaryMedium' => $activeJob->summary_medium,
                'summaryLow' => $activeJob->summary_low,
                'findings' => $findings,
            ];
        }

        $recentScans = ScanJob::query()
            ->with(['target', 'scanProfile'])
            ->where('status', 'completed')
            ->latest('finished_at')
            ->latest('id')
            ->take(10)
            ->get()
            ->map(static fn (ScanJob $job): array => [
                'id' => $job->id,
                'zapScanId' => $job->zap_scan_id ?? (string) $job->id,
                'targetId' => $job->target_id,
                'targetName' => $job->target->name,
                'targetUrl' => $job->target->target_url ?? $job->target->api_spec_url ?? $job->target->name,
                'profileName' => $job->scanProfile->name,
                'finishedAtHuman' => ($job->finished_at ?? $job->updated_at)?->diffForHumans() ?? 'Recently',
                'summaryHigh' => $job->summary_high,
                'summaryMedium' => $job->summary_medium,
                'summaryLow' => $job->summary_low,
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

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'target_id' => ['required', 'exists:targets,id'],
            'scan_profile_id' => ['required', 'exists:scan_profiles,id'],
        ]);

        $target = Target::query()->findOrFail($validated['target_id']);
        $profile = ScanProfile::query()->findOrFail($validated['scan_profile_id']);

        $scanJob = new ScanJob([
            'zap_scan_id' => (string) random_int(1004, 9999),
            'status' => 'queued',
            'progress' => 0,
            'started_at' => now(),
            'summary_high' => 0,
            'summary_medium' => 0,
            'summary_low' => 0,
        ]);
        $scanJob->target()->associate($target);
        $scanJob->scanProfile()->associate($profile);
        $scanJob->save();

        return back();
    }

    public function updateStatus(Request $request, ScanJob $scanJob): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:queued,running,paused,stopped,completed'],
        ]);

        $scanJob->status = $validated['status'];
        if ($validated['status'] === 'stopped' || $validated['status'] === 'completed') {
            $scanJob->finished_at = now();
        }
        $scanJob->save();

        return back();
    }
}
