<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use App\Models\Target;
use App\Models\Vulnerability;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class GlobalController extends Controller
{
    public function index(Request $request): Response
    {
        $range = $request->query('range', '30d');
        $selectedRange = in_array($range, ['7d', '30d', '90d', 'ytd'], true) ? $range : '30d';

        $now = now();
        [$start, $prevStart] = match ($selectedRange) {
            '7d' => [$now->copy()->subDays(7), $now->copy()->subDays(14)],
            '90d' => [$now->copy()->subDays(90), $now->copy()->subDays(180)],
            'ytd' => [$now->copy()->startOfYear(), $now->copy()->subYear()->startOfYear()],
            default => [$now->copy()->subDays(30), $now->copy()->subDays(60)],
        };

        $currentVulns = Vulnerability::query()
            ->where('created_at', '>=', $start)
            ->get();

        $previousVulns = Vulnerability::query()
            ->where('created_at', '>=', $prevStart)
            ->where('created_at', '<', $start)
            ->get();

        $scanJobs = ScanJob::query()
            ->with('vulnerabilities')
            ->whereRaw('COALESCE(started_at, created_at) >= ?', [$start])
            ->orderByRaw('COALESCE(started_at, created_at) asc')
            ->get();

        $buildMetric = function (string $severity) use ($currentVulns, $previousVulns, $scanJobs): array {
            $currCount = $currentVulns->where('severity', $severity)->count();
            $prevCount = $previousVulns->where('severity', $severity)->count();

            $changePercent = $prevCount > 0
                ? (int) round((($currCount - $prevCount) / $prevCount) * 100)
                : ($currCount > 0 ? 100 : 0);

            $sparkline = $scanJobs
                ->map(static fn (ScanJob $job): int => $job->vulnerabilities->where('severity', $severity)->count())
                ->values()
                ->all();

            return [
                'count' => $currCount,
                'changePercent' => $changePercent,
                'sparkline' => $sparkline,
            ];
        };

        $trendSeries = $scanJobs->map(static function (ScanJob $job): array {
            $timestamp = $job->started_at ?? $job->created_at;
            $counts = $job->severityCounts();

            return [
                'label' => $timestamp?->format('M d H:i') ?? 'Scan #'.$job->id,
                'critical' => 0,
                'high' => $counts['high'],
                'medium' => $counts['medium'],
                'low' => $counts['low'],
            ];
        })->values()->all();

        $targets = Target::query()
            ->with(['scanJobs', 'vulnerabilities'])
            ->latest()
            ->get();

        $audits = $targets->map(static function (Target $target): array {
            $high = $target->vulnerabilities->where('severity', 'high')->count();
            $med = $target->vulnerabilities->where('severity', 'medium')->count();
            $low = $target->vulnerabilities->where('severity', 'low')->count();

            $unresolved = $target->vulnerabilities->whereNotIn('status', ['resolved', 'false_positive']);
            $openHigh = $unresolved->where('severity', 'high')->count();
            $openMed = $unresolved->where('severity', 'medium')->count();
            $openLow = $unresolved->where('severity', 'low')->count();

            $totalVulns = $target->vulnerabilities->count();
            $resolvedVulns = $target->vulnerabilities->whereIn('status', ['resolved', 'false_positive'])->count();
            $remediation = $totalVulns > 0 ? (int) round(($resolvedVulns / $totalVulns) * 100) : 100;

            $latestJob = $target->scanJobs->sortByDesc('id')->first();

            if (! $target->is_verified) {
                $status = 'Unverified';
                $statusStyle = 'red';
            } elseif ($latestJob !== null && in_array($latestJob->status, ['running', 'queued'], true)) {
                $status = ucfirst($latestJob->status);
                $statusStyle = 'amber';
            } elseif ($openHigh > 0) {
                $status = 'Action Required';
                $statusStyle = 'red';
            } else {
                $status = 'Verified';
                $statusStyle = 'green';
            }

            $score = min(100, ($openHigh * 35) + ($openMed * 15) + ($openLow * 5));

            $scopeParts = array_filter([
                $target->environment ? strtoupper($target->environment) : null,
                $target->target_url,
            ]);

            return [
                'id' => $target->id,
                'name' => $target->name,
                'scope' => implode(' • ', $scopeParts),
                'targetUrl' => $target->target_url,
                'icon' => match ($target->target_type) {
                    'api' => 'api',
                    'web' => 'language',
                    default => 'security',
                },
                'high' => $high,
                'med' => $med,
                'low' => $low,
                'status' => $status,
                'statusStyle' => $statusStyle,
                'score' => $score,
                'remediation' => $remediation,
            ];
        })->values();

        $totalInPeriod = $currentVulns->count();
        $resolvedInPeriod = $currentVulns->whereIn('status', ['resolved', 'false_positive'])->count();
        $velocityPercent = $totalInPeriod > 0 ? (int) round(($resolvedInPeriod / $totalInPeriod) * 100) : 0;

        $latestSyncRaw = ScanJob::query()->max('finished_at')
            ?? ScanJob::query()->max('updated_at')
            ?? Target::query()->max('updated_at');

        $lastSyncedText = $latestSyncRaw !== null
            ? Carbon::parse((string) $latestSyncRaw)->diffForHumans()
            : null;

        return Inertia::render('Admin/GlobalPage', [
            'lastSyncedText' => $lastSyncedText,
            'selectedRange' => $selectedRange,
            'metrics' => [
                'high' => $buildMetric('high'),
                'medium' => $buildMetric('medium'),
                'low' => $buildMetric('low'),
            ],
            'trendSeries' => $trendSeries,
            'audits' => $audits->all(),
            'summary' => [
                'totalRepositories' => $targets->count(),
                'averageRiskScore' => $audits->isNotEmpty() ? round((float) $audits->avg('score'), 1) : 0.0,
                'remediationVelocityPercent' => $velocityPercent,
            ],
        ]);
    }
}
