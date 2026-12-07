import { useMemo } from 'react';
import type {
    ProgressSeriesPoint,
    ReportPageProps,
} from '@/features/report/type/report';

interface RemediationSectionProps {
    overview: ReportPageProps['overview'];
    progressSeries: ProgressSeriesPoint[];
    lastUpdatedText?: string | null;
}

function buildProgressChart(series: ProgressSeriesPoint[]) {
    const left = 12;
    const right = 308;
    const top = 14;
    const bottom = 126;

    const maxVal = Math.max(
        1,
        ...series.flatMap((pt) => [pt.mitigated, pt.open]),
    );

    const mapPoints = (key: 'mitigated' | 'open') => {
        const points = series.map((item, idx) => {
            const x =
                series.length <= 1
                    ? (left + right) / 2
                    : left + (idx / (series.length - 1)) * (right - left);
            const y = bottom - (item[key] / maxVal) * (bottom - top);

            return {
                x: Number(x.toFixed(1)),
                y: Number(y.toFixed(1)),
            };
        });

        const linePath = points
            .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
            .join(' ');

        const areaPath =
            points.length > 0
                ? `${linePath} L ${points[points.length - 1].x} ${bottom} L ${points[0].x} ${bottom} Z`
                : '';

        return { points, linePath, areaPath };
    };

    return {
        mitigated: mapPoints('mitigated'),
        open: mapPoints('open'),
    };
}

export default function RemediationSection({
    overview,
    progressSeries,
    lastUpdatedText = null,
}: RemediationSectionProps) {
    const chart = useMemo(
        () => buildProgressChart(progressSeries),
        [progressSeries],
    );

    const circumference = 251.2;

    const remediationPct = Math.min(
        100,
        Math.max(0, overview.overallRemediationPercent),
    );

    const dashOffset = circumference * (1 - remediationPct / 100);

    const highBarPct =
        overview.totalUnresolved > 0
            ? Math.round(
                  (overview.openCriticalHigh / overview.totalUnresolved) * 100,
              )
            : 0;

    const medLowBarPct =
        overview.totalUnresolved > 0 ? 100 - highBarPct : 0;

    return (
        <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <section className="flex flex-col gap-3 xl:col-span-7">
                <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold tracking-wider text-[#a1a1aa] uppercase">
                        Risk &amp; Remediation Overview
                    </span>
                    <span className="font-mono text-xs text-[#71717a]">
                        Live Database
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#121215] p-5 shadow-md">
                        <span className="block text-[11px] font-bold tracking-widest text-[#a1a1aa] uppercase">
                            Overall Remediation
                        </span>

                        <div className="relative my-4 flex items-center justify-center">
                            <svg
                                className="-rotate-90"
                                width="112"
                                height="112"
                                viewBox="0 0 100 100"
                                aria-label={`${remediationPct} percent remediation`}
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="transparent"
                                    stroke="#27272a"
                                    strokeWidth="8"
                                />
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="transparent"
                                    stroke="#34d399"
                                    strokeWidth="8"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={dashOffset}
                                    strokeLinecap="round"
                                />
                            </svg>

                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-extrabold tracking-tight text-[#fafafa]">
                                    {remediationPct}%
                                </span>
                                <span className="text-[10px] font-bold text-[#a1a1aa] uppercase">
                                    Closed
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#18181b]/70 py-1.5">
                            <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                                trending_up
                            </span>
                            <span className="text-xs font-semibold text-[#34d399]">
                                {overview.remediationChangePercent >= 0
                                    ? `+${overview.remediationChangePercent}%`
                                    : `${overview.remediationChangePercent}%`}
                            </span>
                            <span className="text-[11px] text-[#a1a1aa]">
                                vs prev period
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl bg-[#121215] p-5 shadow-md">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold tracking-widest text-[#a1a1aa] uppercase">
                                    Total Mitigated
                                </span>
                                <span className="material-symbols-outlined text-[18px] text-[#34d399]">
                                    verified
                                </span>
                            </div>

                            <div className="mt-3">
                                <span className="text-4xl font-extrabold tracking-tight text-[#fafafa]">
                                    {overview.totalMitigated}
                                </span>
                                <p className="mt-1 text-xs text-[#a1a1aa]">
                                    Resolved vulnerabilities
                                </p>
                            </div>
                        </div>

                        <div className="my-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e22]">
                            <div
                                className="h-full rounded-full bg-[#34d399]"
                                style={{ width: `${remediationPct}%` }}
                            />
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#34d399]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                            Speed to patch: {overview.avgSpeedToPatchDays} days
                            avg
                        </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl bg-[#121215] p-5 shadow-md">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold tracking-widest text-[#a1a1aa] uppercase">
                                    Open Vulnerabilities
                                </span>

                                {overview.totalUnresolved > 0 && (
                                    <span className="h-2 w-2 animate-ping rounded-full bg-[#ef4444]" />
                                )}
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2">
                                <div className="rounded-lg bg-[#18181b] p-2.5">
                                    <span className="block text-2xl font-bold tracking-tight text-[#ef4444]">
                                        {overview.openCriticalHigh}
                                    </span>
                                    <span className="text-[10px] font-bold tracking-wide text-[#a1a1aa] uppercase">
                                        Crit / High
                                    </span>
                                </div>

                                <div className="rounded-lg bg-[#18181b] p-2.5">
                                    <span className="block text-2xl font-bold tracking-tight text-amber-400">
                                        {overview.openMediumLow}
                                    </span>
                                    <span className="text-[10px] font-bold tracking-wide text-[#a1a1aa] uppercase">
                                        Med / Low
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 rounded-lg bg-[#18181b]/70 px-2.5 py-2">
                            <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-[#fafafa]">
                                    {overview.totalUnresolved} Total Unresolved
                                </span>
                                <span className="rounded bg-[#3b1111] px-1.5 py-0.5 text-[10px] font-bold text-[#fca5a5] uppercase">
                                    {overview.totalUnresolved > 0
                                        ? 'Action Req'
                                        : 'Clear'}
                                </span>
                            </div>

                            <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-[#27272a]">
                                <div
                                    className="h-full bg-[#ef4444]"
                                    style={{ width: `${highBarPct}%` }}
                                />
                                <div
                                    className="h-full bg-amber-400"
                                    style={{ width: `${medLowBarPct}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="flex flex-col gap-3 xl:col-span-5">
                <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold tracking-wider text-[#a1a1aa] uppercase">
                        Remediation Progress
                    </span>

                    <div className="flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa]" />
                            <span className="text-[11px] text-[#a1a1aa]">
                                Mitigated
                            </span>
                        </span>

                        <span className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                            <span className="text-[11px] text-[#a1a1aa]">
                                Open Risks
                            </span>
                        </span>
                    </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#121215] p-5 shadow-md">
                    {progressSeries.length === 0 ? (
                        <div className="flex h-44 items-center justify-center font-mono text-xs text-[#71717a]">
                            No scan progress history found in database.
                        </div>
                    ) : (
                        <>
                            <div className="relative my-auto h-44 w-full">
                                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-20">
                                    {[1, 2, 3, 4].map((item) => (
                                        <div
                                            key={item}
                                            className="h-px w-full bg-[#71717a]"
                                        />
                                    ))}
                                </div>

                                <svg
                                    className="h-full w-full overflow-visible"
                                    viewBox="0 0 320 140"
                                    preserveAspectRatio="none"
                                >
                                    {chart.mitigated.areaPath && (
                                        <path
                                            d={chart.mitigated.areaPath}
                                            fill="#a78bfa"
                                            fillOpacity="0.14"
                                        />
                                    )}

                                    {chart.mitigated.linePath && (
                                        <path
                                            d={chart.mitigated.linePath}
                                            fill="none"
                                            stroke="#a78bfa"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                    )}

                                    {chart.open.linePath && (
                                        <path
                                            d={chart.open.linePath}
                                            fill="none"
                                            stroke="#ef4444"
                                            strokeDasharray="3 3"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                    )}

                                    {chart.mitigated.points.map((pt, i) => (
                                        <circle
                                            key={`m-${i}`}
                                            cx={pt.x}
                                            cy={pt.y}
                                            r="3.5"
                                            fill="#a78bfa"
                                        />
                                    ))}

                                    {chart.open.points.map((pt, i) => (
                                        <circle
                                            key={`o-${i}`}
                                            cx={pt.x}
                                            cy={pt.y}
                                            r="3.5"
                                            fill="#ef4444"
                                        />
                                    ))}
                                </svg>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#27272a] pt-3 font-mono text-[11px] text-[#71717a]">
                                {progressSeries.map((pt, idx) => (
                                    <span key={`${pt.label}-${idx}`}>
                                        {pt.label}
                                    </span>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
