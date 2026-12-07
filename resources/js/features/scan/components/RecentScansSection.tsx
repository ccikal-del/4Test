import { Link } from '@inertiajs/react';
import { RecentScanItem, RecentScansSectionProps } from '../type/scan';

function getScanVisual(scan: RecentScanItem) {
    const hasHigh = scan.summaryHigh > 0;
    const totalFindings =
        scan.summaryHigh + scan.summaryMedium + scan.summaryLow;
    const hasAny = totalFindings > 0;

    if (hasHigh) {
        return {
            hasAny,
            icon: 'warning',
            iconClass: 'text-[#ef4444]',
        };
    }

    if (hasAny) {
        return {
            hasAny,
            icon: 'info',
            iconClass: 'text-[#a78bfa]',
        };
    }

    return {
        hasAny,
        icon: 'check_circle',
        iconClass: 'text-[#34d399]',
    };
}

function RecentScansSection({ recentScans }: RecentScansSectionProps) {
    return (
        <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                        history
                    </span>
                    <h3 className="text-sm font-semibold text-[#fafafa]">
                        Recent Completed Scans
                    </h3>
                </div>
                <Link
                    href="/vulnerabilities"
                    prefetch
                    className="font-mono text-[11px] text-[#a78bfa] hover:underline"
                >
                    View History
                </Link>
            </div>

            <div className="flex flex-col gap-2.5">
                {recentScans.length === 0 ? (
                    <div className="rounded-lg bg-[#0f0f12] p-4 text-center font-mono text-xs text-[#71717a]">
                        No completed scan jobs found.
                    </div>
                ) : (
                    recentScans.map((scan) => {
                        const visual = getScanVisual(scan);

                        return (
                            <div
                                key={scan.id}
                                className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                        <span
                                            className={`material-symbols-outlined text-[18px] ${visual.iconClass}`}
                                        >
                                            {visual.icon}
                                        </span>
                                    </div>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate font-mono text-xs font-semibold text-[#fafafa]">
                                            {scan.targetName} (
                                            {scan.profileName})
                                        </span>
                                        <span className="text-[11px] text-[#a1a1aa]">
                                            {scan.finishedAtHuman} •{' '}
                                            {visual.hasAny ? (
                                                <>
                                                    <span className="font-medium text-[#ef4444]">
                                                        {scan.summaryHigh} High
                                                    </span>
                                                    , {scan.summaryMedium} Med,{' '}
                                                    {scan.summaryLow} Low
                                                </>
                                            ) : (
                                                '0 Vulnerabilities'
                                            )}
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    href={`/vulnerabilities?scan_job_id=${scan.id}`}
                                    prefetch
                                    className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    View Findings
                                </Link>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
}

export default RecentScansSection;
