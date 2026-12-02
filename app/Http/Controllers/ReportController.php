<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Models\ScanJob;
use App\Models\Target;
use App\Models\Vulnerability;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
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

        $totalVulns = $currentVulns->count();
        $resolvedStatuses = ['resolved', 'false_positive'];
        $mitigatedVulns = $currentVulns->whereIn('status', $resolvedStatuses);
        $totalMitigated = $mitigatedVulns->count();

        $overallRemediationPercent = $totalVulns > 0
            ? (int) round(($totalMitigated / $totalVulns) * 100)
            : 0;

        $prevTotal = $previousVulns->count();
        $prevMitigated = $previousVulns->whereIn('status', $resolvedStatuses)->count();
        $prevPercent = $prevTotal > 0 ? (int) round(($prevMitigated / $prevTotal) * 100) : 0;
        $remediationChangePercent = $prevTotal > 0
            ? $overallRemediationPercent - $prevPercent
            : $overallRemediationPercent;

        $patchDurations = $mitigatedVulns
            ->filter(static fn (Vulnerability $v): bool => $v->created_at !== null && $v->approved_at !== null)
            ->map(static fn (Vulnerability $v): float => max(0.0, $v->created_at->diffInHours($v->approved_at) / 24));

        $avgSpeedToPatchDays = $patchDurations->isNotEmpty()
            ? round((float) $patchDurations->avg(), 1)
            : 0.0;

        $unresolvedVulns = $currentVulns->whereNotIn('status', $resolvedStatuses);
        $openCriticalHigh = $unresolvedVulns->whereIn('severity', ['critical', 'high'])->count();
        $openMediumLow = $unresolvedVulns->whereIn('severity', ['medium', 'low'])->count();
        $totalUnresolved = $unresolvedVulns->count();

        $scanJobs = ScanJob::query()
            ->with('vulnerabilities')
            ->whereRaw('COALESCE(started_at, created_at) >= ?', [$start])
            ->orderByRaw('COALESCE(started_at, created_at) asc')
            ->get();

        $progressSeries = $scanJobs->map(static function (ScanJob $job) use ($resolvedStatuses): array {
            $timestamp = $job->finished_at ?? $job->started_at ?? $job->created_at;
            $mitigated = $job->vulnerabilities->whereIn('status', $resolvedStatuses)->count();
            $open = $job->vulnerabilities->whereNotIn('status', $resolvedStatuses)->count();

            if ($job->vulnerabilities->isEmpty()) {
                $open = (int) ($job->summary_high + $job->summary_medium + $job->summary_low);
            }

            return [
                'label' => $timestamp?->format('M d') ?? 'Scan #'.$job->id,
                'mitigated' => $mitigated,
                'open' => $open,
            ];
        })->values()->all();

        $projects = Target::query()
            ->with(['creator', 'vulnerabilities', 'scanJobs', 'reports'])
            ->latest()
            ->get()
            ->map(static function (Target $target) use ($resolvedStatuses): array {
                $vulns = $target->vulnerabilities;
                $total = $vulns->count();
                $resolved = $vulns->whereIn('status', $resolvedStatuses)->count();
                $progress = $total > 0 ? (int) round(($resolved / $total) * 100) : 100;

                $unresolved = $vulns->whereNotIn('status', $resolvedStatuses);
                $high = $unresolved->where('severity', 'high')->count();
                $medium = $unresolved->where('severity', 'medium')->count();
                $low = $unresolved->where('severity', 'low')->count();

                $badges = array_values(array_filter([
                    $high > 0 ? $high.' High' : null,
                    $medium > 0 ? $medium.' Medium' : null,
                    $low > 0 ? $low.' Low' : null,
                ]));

                if ($badges === []) {
                    $badges = ['All Cleared'];
                }

                $latestScan = $target->scanJobs->sortByDesc('id')->first();
                $latestReport = $target->reports->sortByDesc('id')->first();

                $due = ($latestReport?->created_at ?? $latestScan?->finished_at ?? $target->updated_at)?->format('M d, Y') ?? 'N/A';

                if ($progress === 100 && $total > 0) {
                    $status = 'Completed';
                    $statusTone = 'green';
                } elseif ($high > 0) {
                    $status = 'Action Required';
                    $statusTone = 'red';
                } elseif ($latestScan !== null && in_array($latestScan->status, ['running', 'queued'], true)) {
                    $status = 'In Progress';
                    $statusTone = 'purple';
                } elseif ($total === 0) {
                    $status = 'Pending Scan';
                    $statusTone = 'amber';
                } else {
                    $status = 'On Track';
                    $statusTone = 'green';
                }

                return [
                    'id' => $target->id,
                    'name' => $target->name,
                    'subtitle' => $target->target_url ?? $target->api_spec_url ?? strtoupper($target->environment),
                    'icon' => match ($target->target_type) {
                        'api' => 'api',
                        'web' => 'security_update',
                        default => 'lan',
                    },
                    'owner' => $target->creator->name ?? 'System',
                    'progress' => $progress,
                    'vulnerabilities' => $badges,
                    'due' => $due,
                    'status' => $status,
                    'statusTone' => $statusTone,
                ];
            })
            ->values()
            ->all();

        $reports = Report::query()
            ->with(['target', 'scanJob.scanProfile', 'generatedBy'])
            ->latest('created_at')
            ->get()
            ->map(static fn (Report $report): array => [
                'id' => $report->id,
                'title' => $report->title,
                'scopeType' => $report->scope_type,
                'format' => strtoupper($report->format),
                'filePath' => $report->file_path,
                'executiveSummary' => $report->executive_summary,
                'targetId' => $report->target_id,
                'targetName' => $report->target?->name ?? 'All Targets',
                'scanProfileName' => $report->scanJob?->scanProfile->name,
                'generatedByName' => $report->generatedBy->name ?? 'System',
                'createdAtFormatted' => $report->created_at?->format('M d, Y H:i') ?? 'N/A',
            ])
            ->values()
            ->all();

        $latestRaw = Report::query()->max('created_at')
            ?? Vulnerability::query()->max('updated_at')
            ?? ScanJob::query()->max('updated_at');

        $lastUpdatedText = $latestRaw !== null
            ? Carbon::parse((string) $latestRaw)->diffForHumans()
            : null;

        return Inertia::render('Admin/ReportPage', [
            'selectedRange' => $selectedRange,
            'lastUpdatedText' => $lastUpdatedText,
            'overview' => [
                'overallRemediationPercent' => $overallRemediationPercent,
                'remediationChangePercent' => $remediationChangePercent,
                'totalMitigated' => $totalMitigated,
                'avgSpeedToPatchDays' => $avgSpeedToPatchDays,
                'openCriticalHigh' => $openCriticalHigh,
                'openMediumLow' => $openMediumLow,
                'totalUnresolved' => $totalUnresolved,
            ],
            'progressSeries' => $progressSeries,
            'projects' => $projects,
            'reports' => $reports,
        ]);
    }
}
