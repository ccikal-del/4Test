import { Head, Link, router } from '@inertiajs/react';
import { type ReactNode, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

export interface ReportProjectRow {
    id: number;
    name: string;
    subtitle: string;
    icon: string;
    owner: string;
    progress: number;
    vulnerabilities: string[];
    due: string;
    status: string;
    statusTone: 'green' | 'amber' | 'red' | 'purple';
}

export interface ReportArchiveItem {
    id: number;
    title: string;
    scopeType: string;
    format: string;
    filePath: string;
    executiveSummary: string | null;
    targetId: number | null;
    targetName: string;
    scanProfileName: string | null;
    generatedByName: string;
    createdAtFormatted: string;
}

export interface ProgressSeriesPoint {
    label: string;
    mitigated: number;
    open: number;
}

export interface ReportPageProps {
    selectedRange?: string;
    lastUpdatedText?: string | null;
    overview: {
        overallRemediationPercent: number;
        remediationChangePercent: number;
        totalMitigated: number;
        avgSpeedToPatchDays: number;
        openCriticalHigh: number;
        openMediumLow: number;
        totalUnresolved: number;
    };
    progressSeries: ProgressSeriesPoint[];
    projects: ReportProjectRow[];
    reports: ReportArchiveItem[];
}

const RANGES = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'ytd', label: 'Year to Date' },
] as const;

const PAGE_SIZE = 5;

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
            return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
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

function MaterialIcon({
    children,
    className = '',
}: {
    children: string;
    className?: string;
}) {
    return (
        <span className={`material-symbols-outlined ${className}`}>
            {children}
        </span>
    );
}

export default function ReportPage({
    selectedRange = '30d',
    lastUpdatedText = null,
    overview,
    progressSeries,
    projects,
    reports,
}: ReportPageProps) {
    const [rangeOpen, setRangeOpen] = useState(false);
    const [filter, setFilter] = useState('');
    const [page, setPage] = useState(1);

    const currentRangeLabel =
        RANGES.find((r) => r.value === selectedRange)?.label ?? 'Last 30 Days';

    const filteredProjects = useMemo(
        () =>
            projects.filter((project) =>
                `${project.name} ${project.subtitle} ${project.owner} ${project.status} ${project.vulnerabilities.join(' ')}`
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
            ),
        [projects, filter],
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProjects.length / PAGE_SIZE),
    );
    const safePage = Math.min(page, totalPages);
    const paginatedProjects = useMemo(() => {
        const start = (safePage - 1) * PAGE_SIZE;
        return filteredProjects.slice(start, start + PAGE_SIZE);
    }, [filteredProjects, safePage]);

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
    const medLowBarPct = overview.totalUnresolved > 0 ? 100 - highBarPct : 0;

    const handleSelectRange = (rangeValue: string) => {
        setRangeOpen(false);
        router.get(
            window.location.pathname,
            { range: rangeValue },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const getStatusBadgeClasses = (tone: ReportProjectRow['statusTone']) => {
        switch (tone) {
            case 'green':
                return 'bg-[#065f46]/50 text-[#34d399]';
            case 'red':
                return 'bg-[#3b1111]/70 text-[#fca5a5]';
            case 'amber':
                return 'bg-[#2e1f08]/80 text-amber-300';
            default:
                return 'bg-[#7c3aed]/25 text-[#a78bfa]';
        }
    };

    const getProgressBarColor = (tone: ReportProjectRow['statusTone']) => {
        switch (tone) {
            case 'red':
                return 'bg-[#ef4444]';
            case 'amber':
                return 'bg-amber-400';
            case 'green':
                return 'bg-[#34d399]';
            default:
                return 'bg-[#a78bfa]';
        }
    };

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Executive Reporting & PM Summary" />

            <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">
                            Executive Reporting &amp; PM Summary
                        </h1>
                        <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[11px] font-medium text-[#34d399]">
                            {reports.length} Reports Archived
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-[#a1a1aa]">
                        Cross-platform vulnerability burndown and remediation
                        health metrics.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <MaterialIcon className="text-[16px] text-[#a78bfa]">
                            picture_as_pdf
                        </MaterialIcon>
                        Export PDF
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            const blob = new Blob(
                                [document.documentElement.outerHTML],
                                { type: 'text/html' },
                            );
                            const url = URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = '4test-report.html';
                            link.click();
                            URL.revokeObjectURL(url);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <MaterialIcon className="text-[16px] text-[#34d399]">
                            code
                        </MaterialIcon>
                        Export HTML
                    </button>
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setRangeOpen((open) => !open)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#121215] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#18181b]"
                        >
                            <MaterialIcon className="text-[16px] text-[#a1a1aa]">
                                calendar_today
                            </MaterialIcon>
                            {currentRangeLabel}
                            <MaterialIcon className="text-[16px] text-[#a1a1aa]">
                                expand_more
                            </MaterialIcon>
                        </button>
                        {rangeOpen && (
                            <div className="absolute right-0 z-30 mt-2 w-44 rounded-lg border border-[#27272a] bg-[#18181b] py-1 text-xs shadow-xl">
                                {RANGES.map((range) => (
                                    <button
                                        key={range.value}
                                        type="button"
                                        onClick={() =>
                                            handleSelectRange(range.value)
                                        }
                                        className={`w-full cursor-pointer px-3 py-1.5 text-left transition-colors hover:bg-[#1e1e22] ${
                                            selectedRange === range.value
                                                ? 'font-medium text-[#a78bfa]'
                                                : 'text-[#fafafa]'
                                        }`}
                                    >
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-12">
                <section className="flex flex-col gap-3 xl:col-span-7">
                    <div className="flex items-center justify-between px-1">
                        <span className="text-xs font-bold tracking-wider text-[#a1a1aa] uppercase">
                            Risk &amp; Remediation Overview
                        </span>
                        <span className="font-mono text-xs text-[#71717a]">
                            {lastUpdatedText
                                ? `Updated ${lastUpdatedText}`
                                : 'Live Database'}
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
                                <MaterialIcon className="text-[16px] text-[#34d399]">
                                    trending_up
                                </MaterialIcon>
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
                                    <MaterialIcon className="text-[18px] text-[#34d399]">
                                        verified
                                    </MaterialIcon>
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
                                Speed to patch: {overview.avgSpeedToPatchDays}{' '}
                                days avg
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
                                        {overview.totalUnresolved} Total
                                        Unresolved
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

            {/* Generated Reports Archive from Database */}
            <section className="mb-8 flex flex-col gap-4 rounded-xl bg-[#121215] p-4 shadow-md md:p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-base font-bold tracking-tight text-[#fafafa]">
                            Generated Security Reports
                        </h2>
                        <p className="mt-0.5 text-xs text-[#a1a1aa]">
                            Records stored in the reports table
                        </p>
                    </div>
                    <span className="font-mono text-xs text-[#71717a]">
                        {reports.length} Report(s)
                    </span>
                </div>

                {reports.length === 0 ? (
                    <div className="rounded-lg bg-[#0f0f12] p-6 text-center font-mono text-xs text-[#71717a]">
                        No generated reports found in database.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {reports.map((rep) => (
                            <div
                                key={rep.id}
                                className="flex flex-col justify-between gap-3 rounded-lg bg-[#0f0f12] p-4 transition-colors hover:bg-[#18181b]"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="rounded bg-[#7c3aed]/25 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#a78bfa]">
                                                {rep.format}
                                            </span>
                                            <span className="font-mono text-[11px] text-[#71717a]">
                                                {rep.scopeType}
                                            </span>
                                        </div>
                                        <h3 className="mt-1.5 text-sm font-semibold text-[#fafafa]">
                                            {rep.title}
                                        </h3>
                                    </div>
                                    <span className="shrink-0 font-mono text-[11px] text-[#71717a]">
                                        {rep.createdAtFormatted}
                                    </span>
                                </div>
                                {rep.executiveSummary && (
                                    <p className="text-xs leading-relaxed text-[#a1a1aa]">
                                        {rep.executiveSummary}
                                    </p>
                                )}
                                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1e1e22] pt-2 font-mono text-[11px] text-[#71717a]">
                                    <span>
                                        Target:{' '}
                                        <strong className="text-[#fafafa]">
                                            {rep.targetName}
                                        </strong>{' '}
                                        • By {rep.generatedByName}
                                    </span>
                                    <span className="text-[#a78bfa]">
                                        {rep.filePath}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Project Summary & Remediation Status Table */}
            <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-4 shadow-md md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-base font-bold tracking-tight text-[#fafafa]">
                            Project Summary &amp; Remediation Status
                        </h2>
                        <p className="mt-0.5 text-xs text-[#a1a1aa]">
                            Continuous tracking across targets and scan findings
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative w-full md:w-64">
                            <MaterialIcon className="absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-[#a1a1aa]">
                                search
                            </MaterialIcon>
                            <input
                                value={filter}
                                onChange={(event) => {
                                    setFilter(event.target.value);
                                    setPage(1);
                                }}
                                className="h-8 w-full rounded-lg bg-[#18181b] pr-3 pl-9 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none"
                                placeholder="Filter projects..."
                            />
                        </div>
                    </div>
                </div>

                <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6">
                    <table className="w-full min-w-[760px] border-collapse text-left">
                        <thead>
                            <tr className="rounded-lg bg-[#0f0f12] text-[11px] font-bold tracking-wider text-[#a1a1aa] uppercase">
                                <th className="rounded-l-lg px-4 py-3">
                                    Project Name
                                </th>
                                <th className="px-3 py-3">PM Owner</th>
                                <th className="w-48 px-3 py-3">
                                    Remediation Progress
                                </th>
                                <th className="px-3 py-3">
                                    Vulnerability Status
                                </th>
                                <th className="px-3 py-3">Last Activity</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="rounded-r-lg px-4 py-3 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1e1e22] text-xs">
                            {paginatedProjects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="transition-colors hover:bg-[#18181b]/50"
                                >
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-2.5">
                                            <MaterialIcon className="rounded-md bg-[#18181b] p-1.5 text-[20px] text-[#a78bfa]">
                                                {project.icon}
                                            </MaterialIcon>
                                            <div>
                                                <div className="text-sm font-medium text-[#fafafa]">
                                                    {project.name}
                                                </div>
                                                <div className="font-mono text-[11px] text-[#71717a]">
                                                    {project.subtitle}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3.5">
                                        <span className="inline-flex items-center gap-2 rounded-full bg-[#18181b] px-2.5 py-1">
                                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7c3aed]/25 text-[10px] font-bold text-[#a78bfa]">
                                                {project.owner.charAt(0)}
                                            </span>
                                            <span className="text-xs text-[#fafafa]">
                                                {project.owner}
                                            </span>
                                        </span>
                                    </td>
                                    <td className="px-3 py-3.5">
                                        <div className="flex items-center gap-2.5">
                                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1e1e22]">
                                                <div
                                                    className={`h-full rounded-full ${getProgressBarColor(project.statusTone)}`}
                                                    style={{
                                                        width: `${project.progress}%`,
                                                    }}
                                                />
                                            </div>
                                            <span
                                                className={`font-mono text-xs font-medium ${
                                                    project.progress === 100
                                                        ? 'text-[#34d399]'
                                                        : 'text-[#fafafa]'
                                                }`}
                                            >
                                                {project.progress}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3.5">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            {project.vulnerabilities.map(
                                                (item) => (
                                                    <span
                                                        key={item}
                                                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ${
                                                            item.includes(
                                                                'Critical',
                                                            ) ||
                                                            item.includes(
                                                                'High',
                                                            )
                                                                ? 'bg-[#3b1111] text-[#fca5a5]'
                                                                : item ===
                                                                    'All Cleared'
                                                                  ? 'bg-[#065f46]/50 text-[#34d399]'
                                                                  : 'bg-[#18181b] text-[#a1a1aa]'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                item.includes(
                                                                    'Critical',
                                                                ) ||
                                                                item.includes(
                                                                    'High',
                                                                )
                                                                    ? 'bg-[#ef4444]'
                                                                    : item ===
                                                                        'All Cleared'
                                                                      ? 'bg-[#34d399]'
                                                                      : 'bg-amber-400'
                                                            }`}
                                                        />
                                                        {item}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3.5 font-mono text-[11px] text-[#a1a1aa]">
                                        {project.due}
                                    </td>
                                    <td className="px-3 py-3.5">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(project.statusTone)}`}
                                        >
                                            {project.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        <Link
                                            href={`/vulnerabilities?target_id=${project.id}`}
                                            prefetch
                                            aria-label={`View findings for ${project.name}`}
                                            className="inline-flex rounded p-1 text-[#a1a1aa] transition-colors hover:bg-[#18181b] hover:text-[#fafafa]"
                                        >
                                            <MaterialIcon className="text-[18px]">
                                                more_horiz
                                            </MaterialIcon>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {paginatedProjects.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-4 py-8 text-center text-sm text-[#71717a]"
                                    >
                                        No security projects found in database.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t border-[#27272a] pt-3 text-xs text-[#a1a1aa] sm:flex-row">
                    <div>
                        Showing{' '}
                        <span className="font-semibold text-[#fafafa]">
                            {paginatedProjects.length}
                        </span>{' '}
                        of{' '}
                        <span className="font-semibold text-[#fafafa]">
                            {filteredProjects.length}
                        </span>{' '}
                        Active Security Targets
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() =>
                                setPage((current) => Math.max(1, current - 1))
                            }
                            disabled={safePage === 1}
                            className="cursor-pointer rounded bg-[#18181b] px-2.5 py-1 transition-colors hover:bg-[#1e1e22] disabled:opacity-40"
                        >
                            Previous
                        </button>
                        {Array.from(
                            { length: totalPages },
                            (_, idx) => idx + 1,
                        ).map((number) => (
                            <button
                                key={number}
                                type="button"
                                onClick={() => setPage(number)}
                                className={`cursor-pointer rounded px-2.5 py-1 text-xs ${
                                    safePage === number
                                        ? 'bg-[#a78bfa] font-semibold text-[#0a0012]'
                                        : 'bg-[#18181b] text-[#a1a1aa] hover:bg-[#1e1e22] hover:text-[#fafafa]'
                                }`}
                            >
                                {number}
                            </button>
                        ))}
                        <button
                            type="button"
                            onClick={() =>
                                setPage((current) =>
                                    Math.min(totalPages, current + 1),
                                )
                            }
                            disabled={safePage === totalPages}
                            className="cursor-pointer rounded bg-[#18181b] px-2.5 py-1 transition-colors hover:bg-[#1e1e22] disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

ReportPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
