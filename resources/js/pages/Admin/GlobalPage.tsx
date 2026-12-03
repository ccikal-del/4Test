import { Head, Link, router } from '@inertiajs/react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';

export interface AuditRow {
    id: number | string;
    name: string;
    scope: string;
    targetUrl?: string;
    icon: string;
    high: number;
    med: number;
    low: number;
    status: string;
    statusStyle: 'green' | 'amber' | 'red';
    score: number;
    remediation: number;
}

export interface RiskMetric {
    count: number;
    changePercent: number;
    sparkline: number[];
}

export interface TrendPoint {
    label: string;
    critical: number;
    high: number;
    medium: number;
    low: number;
}

export interface GlobalPageProps {
    lastSyncedText?: string | null;
    selectedRange?: string;
    metrics: {
        high: RiskMetric;
        medium: RiskMetric;
        low: RiskMetric;
    };
    trendSeries: TrendPoint[];
    audits: AuditRow[];
    summary: {
        totalRepositories: number;
        averageRiskScore: number;
        remediationVelocityPercent: number;
    };
}

interface LiveSeverityCounts {
    high: number;
    medium: number;
    low: number;
    informational: number;
}

const RANGES = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'ytd', label: 'Year to Date' },
] as const;

function getScoreColor(score: number): string {
    if (score >= 75) return 'text-[#ef4444]';
    if (score >= 45) return 'text-amber-400';
    return 'text-[#34d399]';
}

function buildSparklinePaths(values: number[], width = 100, height = 32) {
    if (values.length === 0) {
        return {
            linePath: `M 0 ${height - 4} L ${width} ${height - 4}`,
            areaPath: `M 0 ${height - 4} L ${width} ${height - 4} L ${width} ${height} L 0 ${height} Z`,
        };
    }

    const pts = values.length === 1 ? [values[0], values[0]] : values;
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const span = max - min || 1;
    const padY = 4;

    const coords = pts.map((val, idx) => {
        const x = (idx / (pts.length - 1)) * width;
        const y = height - padY - ((val - min) / span) * (height - padY * 2);
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    });

    const linePath = coords
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
        .join(' ');
    const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

    return { linePath, areaPath };
}

function buildTrendChart(series: TrendPoint[]) {
    const left = 40;
    const right = 525;
    const top = 15;
    const bottom = 120;

    const allValues = series.flatMap((p) => [
        p.critical,
        p.high,
        p.medium,
        p.low,
    ]);
    const rawMax = Math.max(1, ...allValues);
    const maxVal = Math.ceil(rawMax / 5) * 5;

    const mapPoint = (idx: number, value: number) => {
        const x =
            series.length <= 1
                ? (left + right) / 2
                : left + (idx / (series.length - 1)) * (right - left);
        const y = bottom - (value / maxVal) * (bottom - top);
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), value };
    };

    const buildSeries = (key: 'critical' | 'high' | 'medium' | 'low') => {
        const points = series.map((item, idx) => mapPoint(idx, item[key]));
        const path = points
            .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
            .join(' ');
        return { points, path };
    };

    const yTicks = [
        maxVal,
        Math.round((maxVal * 2) / 3),
        Math.round(maxVal / 3),
        0,
    ];

    return {
        yTicks,
        critical: buildSeries('critical'),
        high: buildSeries('high'),
        medium: buildSeries('medium'),
        low: buildSeries('low'),
    };
}

export default function GlobalPage({
    lastSyncedText,
    selectedRange = '30d',
    metrics,
    trendSeries = [],
    audits = [],
    summary,
}: GlobalPageProps) {
    const [filterText, setFilterText] = useState('');
    const [liveSummaries, setLiveSummaries] = useState<
        Record<string, LiveSeverityCounts>
    >({});
    const { scanOWASPShort } = useZap();

    const auditTargetKey = useMemo(
        () => audits.map((row) => `${row.id}:${row.targetUrl ?? ''}`).join('|'),
        [audits],
    );

    useEffect(() => {
        let cancelled = false;

        const loadLiveSummaries = async () => {
            const results = await Promise.all(
                audits.map(async (row) => {
                    const url =
                        row.targetUrl ?? row.scope.split(' • ').pop() ?? '';

                    if (!url) {
                        return null;
                    }

                    const response = await scanOWASPShort(url);
                    const summary = (
                        response?.data as
                            | { alertsSummary?: Record<string, number> }
                            | undefined
                    )?.alertsSummary;

                    if (!response?.success || !summary) {
                        return null;
                    }

                    return [
                        String(row.id),
                        {
                            high: Number(summary.High ?? 0),
                            medium: Number(summary.Medium ?? 0),
                            low: Number(summary.Low ?? 0),
                            informational: Number(summary.Informational ?? 0),
                        },
                    ] as const;
                }),
            );

            if (cancelled) {
                return;
            }

            const next: Record<string, LiveSeverityCounts> = {};

            for (const result of results) {
                if (result) {
                    next[result[0]] = result[1];
                }
            }

            setLiveSummaries(next);
        };

        void loadLiveSummaries();

        return () => {
            cancelled = true;
        };
    }, [auditTargetKey, scanOWASPShort]);

    const liveTotals = useMemo(() => {
        const values = Object.values(liveSummaries);

        if (values.length === 0) {
            return null;
        }

        return values.reduce(
            (totals, item) => ({
                high: totals.high + item.high,
                medium: totals.medium + item.medium,
                low: totals.low + item.low,
            }),
            { high: 0, medium: 0, low: 0 },
        );
    }, [liveSummaries]);

    const currentRangeIndex = Math.max(
        0,
        RANGES.findIndex((r) => r.value === selectedRange),
    );

    const filteredRows = useMemo(() => {
        const q = filterText.toLowerCase().trim();
        return audits.filter(
            (row) =>
                !q ||
                row.name.toLowerCase().includes(q) ||
                row.scope.toLowerCase().includes(q),
        );
    }, [audits, filterText]);

    const chart = useMemo(() => buildTrendChart(trendSeries), [trendSeries]);

    const handleCycleRange = () => {
        const nextRange = RANGES[(currentRangeIndex + 1) % RANGES.length];
        router.get(
            window.location.pathname,
            { range: nextRange.value },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const metricCards = [
        {
            key: 'high',
            title: 'High Risks',
            icon: 'local_fire_department',
            accentText: 'text-[#ef4444]',
            iconBg: 'bg-[#ef4444]/15 text-[#ef4444]',
            gradient: 'from-[#3b1111]/40',
            data: {
                ...metrics.high,
                count: liveTotals?.high ?? metrics.high.count,
            },
        },
        {
            key: 'medium',
            title: 'Medium Risks',
            icon: 'shield',
            accentText: 'text-amber-400',
            iconBg: 'bg-amber-400/15 text-amber-400',
            gradient: 'from-[#2e1f08]/60',
            data: {
                ...metrics.medium,
                count: liveTotals?.medium ?? metrics.medium.count,
            },
        },
        {
            key: 'low',
            title: 'Low Risks',
            icon: 'lock_open',
            accentText: 'text-[#34d399]',
            iconBg: 'bg-[#34d399]/15 text-[#34d399]',
            gradient: 'from-[#065f46]/40',
            data: {
                ...metrics.low,
                count: liveTotals?.low ?? metrics.low.count,
            },
        },
    ] as const;

    const velocitySign = summary.remediationVelocityPercent > 0 ? '+' : '';

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Dashboard" />

            {/* Top Header / Context Row */}
            <div className="mb-6 flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
                <div>
                    <div className="mb-1 flex items-center gap-2">
                        <span className="inline-flex items-center rounded bg-[#7c3aed]/30 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#a78bfa] uppercase">
                            Live Threat Posture
                        </span>
                        <span className="font-mono text-xs text-[#71717a]">
                            {lastSyncedText
                                ? `SEC-ENG // SYNCED ${lastSyncedText}`
                                : 'SEC-ENG // LIVE DATABASE'}
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                        Executive Security Dashboard
                    </h1>
                    <p className="mt-0.5 text-xs text-[#a1a1aa] lg:text-sm">
                        Cross-system posture, threat exposure, and active
                        project mitigation.
                    </p>
                </div>

                {/* Time range selector & quick actions */}
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={handleCycleRange}
                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <span className="material-symbols-outlined text-[16px] text-[#a78bfa]">
                            calendar_today
                        </span>
                        <span>{RANGES[currentRangeIndex].label}</span>
                        <span className="material-symbols-outlined text-[16px] text-[#71717a]">
                            expand_more
                        </span>
                    </button>
                    <Link
                        href="/reports"
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <span className="material-symbols-outlined text-[16px]">
                            file_download
                        </span>
                        <span className="hidden sm:inline">
                            Reports / Export
                        </span>
                    </Link>
                </div>
            </div>

            {/* Top Metrics & Chart Grid */}
            <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-12">
                {/* 3 Metrics Columns */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:col-span-6">
                    {metricCards.map((card) => {
                        const { linePath, areaPath } = buildSparklinePaths(
                            card.data.sparkline,
                        );
                        const isPositive = card.data.changePercent > 0;
                        const absPercent = Math.abs(card.data.changePercent);

                        return (
                            <div
                                key={card.key}
                                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b ${card.gradient} via-[#121215] to-[#121215] p-4 shadow-md`}
                            >
                                <div className="mb-3 flex items-center justify-between">
                                    <span
                                        className={`text-[11px] font-semibold tracking-wider uppercase ${card.accentText}`}
                                    >
                                        {card.title}
                                    </span>
                                    <div
                                        className={`flex h-7 w-7 items-center justify-center rounded-lg ${card.iconBg}`}
                                    >
                                        <span className="material-symbols-outlined text-[16px]">
                                            {card.icon}
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <div className="mb-1 text-3xl font-bold tracking-tight text-[#fafafa]">
                                        {card.data.count}
                                    </div>
                                    <div
                                        className={`flex items-center gap-1 text-[11px] font-medium ${card.accentText}`}
                                    >
                                        <span className="material-symbols-outlined text-[14px]">
                                            {isPositive
                                                ? 'arrow_upward'
                                                : 'arrow_downward'}
                                        </span>
                                        <span>{absPercent}%</span>
                                        <span className="ml-1 font-normal text-[#71717a]">
                                            vs prev period
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-3 w-full pt-2">
                                    <svg
                                        className={`h-11 w-full overflow-visible ${card.accentText}`}
                                        fill="none"
                                        preserveAspectRatio="none"
                                        viewBox="0 0 100 32"
                                    >
                                        <path
                                            d={linePath}
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d={areaPath}
                                            fill="currentColor"
                                            fillOpacity="0.08"
                                        />
                                    </svg>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Right Side: Vulnerability Trend Over Time Card */}
                <div className="flex flex-col justify-between rounded-xl bg-[#121215] p-5 shadow-md xl:col-span-6">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-bold text-[#fafafa]">
                                Vulnerability Trend Over Time
                            </h2>
                            <p className="text-[11px] text-[#a1a1aa]">
                                Aggregate severity distribution across{' '}
                                {trendSeries.length || 0} periods
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                            <span className="inline-flex items-center gap-1.5 text-[#a78bfa]">
                                <span className="h-2 w-2 rounded-full bg-[#a78bfa]" />
                                High
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-amber-400">
                                <span className="h-2 w-2 rounded-full bg-amber-400" />
                                Medium
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[#34d399]">
                                <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                                Low
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[#ef4444]">
                                <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                                Critical
                            </span>
                        </div>
                    </div>

                    {trendSeries.length === 0 ? (
                        <div className="flex h-44 items-center justify-center font-mono text-xs text-[#71717a]">
                            No trend data available yet.
                        </div>
                    ) : (
                        <div className="relative flex h-44 w-full flex-col justify-end pt-3">
                            <svg
                                className="h-full w-full overflow-visible"
                                fill="none"
                                preserveAspectRatio="none"
                                viewBox="0 0 540 140"
                            >
                                {[15, 50, 85, 120].map((y, idx) => (
                                    <g key={y}>
                                        <line
                                            stroke="#27272a"
                                            strokeDasharray={
                                                y === 120 ? undefined : '3 3'
                                            }
                                            strokeWidth="1"
                                            x1="30"
                                            x2="530"
                                            y1={y}
                                            y2={y}
                                        />
                                        <text
                                            fill="#71717a"
                                            fontFamily="Geist"
                                            fontSize="9"
                                            textAnchor="end"
                                            x="24"
                                            y={y + 3}
                                        >
                                            {chart.yTicks[idx]}
                                        </text>
                                    </g>
                                ))}

                                {[
                                    {
                                        series: chart.critical,
                                        color: '#ef4444',
                                    },
                                    { series: chart.high, color: '#a78bfa' },
                                    { series: chart.medium, color: '#f59e0b' },
                                    { series: chart.low, color: '#34d399' },
                                ].map(({ series, color }) => (
                                    <g key={color}>
                                        <path
                                            d={series.path}
                                            stroke={color}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.2"
                                        />
                                        {series.points.map((pt, i) => (
                                            <circle
                                                key={i}
                                                cx={pt.x}
                                                cy={pt.y}
                                                fill={color}
                                                r="3.2"
                                                stroke="#121215"
                                                strokeWidth="1.5"
                                            />
                                        ))}
                                    </g>
                                ))}
                            </svg>
                            <div className="mt-1 flex justify-between pr-1 pl-7 font-mono text-[11px] text-[#71717a]">
                                {trendSeries.map((pt) => (
                                    <span key={pt.label}>{pt.label}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Section: Project Security Status Table */}
            <div className="flex flex-col rounded-xl bg-[#121215] p-5 shadow-md">
                <div className="mb-4 flex flex-col justify-between gap-3 pb-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <h2 className="text-base font-bold text-[#fafafa]">
                            Project Security Status
                        </h2>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-2.5 py-0.5 font-mono text-[11px] text-[#34d399]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                            {filteredRows.length} Audits Tracked
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute top-1/2 left-2.5 -translate-y-1/2 text-[16px] text-[#71717a]">
                                filter_list
                            </span>
                            <input
                                type="text"
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                                placeholder="Filter audit name..."
                                className="h-8 w-44 rounded-lg bg-[#18181b] pr-3 pl-8 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none sm:w-56"
                            />
                        </div>
                        <Link
                            href="/vulnerabilities"
                            prefetch
                            className="flex h-8 items-center rounded-lg bg-[#18181b] px-2.5 text-[#71717a] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                            title="View vulnerabilities"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                more_vert
                            </span>
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                                <th className="px-3 py-2.5 font-medium">
                                    Project Name
                                </th>
                                <th className="px-3 py-2.5 font-medium">
                                    Vulnerabilities
                                </th>
                                <th className="px-3 py-2.5 font-medium">
                                    Status
                                </th>
                                <th className="px-3 py-2.5 text-center font-medium">
                                    Risk Score
                                </th>
                                <th className="min-w-[140px] px-3 py-2.5 font-medium">
                                    Remediation
                                </th>
                                <th className="w-10 px-3 py-2.5 text-right font-medium" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-transparent text-xs">
                            {filteredRows.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-3 py-8 text-center font-mono text-xs text-[#71717a]"
                                    >
                                        No security audits found in database.
                                    </td>
                                </tr>
                            ) : (
                                filteredRows.map((row) => {
                                    const live = liveSummaries[String(row.id)];
                                    const high = live?.high ?? row.high;
                                    const med = live?.medium ?? row.med;
                                    const low = live?.low ?? row.low;

                                    return (
                                        <tr
                                            key={row.id}
                                            className="group rounded-lg transition-colors hover:bg-[#18181b]/60"
                                        >
                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181b] text-[#a78bfa] transition-transform group-hover:scale-105">
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            {row.icon ||
                                                                'security'}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="leading-tight font-medium text-[#fafafa]">
                                                            {row.name}
                                                        </span>
                                                        <span className="font-mono text-[10px] text-[#71717a]">
                                                            {row.scope}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                                                    <span className="inline-flex items-center gap-1 rounded bg-[#3b1111]/60 px-1.5 py-0.5 text-[#ef4444]">
                                                        <span className="material-symbols-outlined text-[12px]">
                                                            local_fire_department
                                                        </span>
                                                        {high}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 rounded bg-[#2e1f08]/80 px-1.5 py-0.5 text-amber-400">
                                                        <span className="material-symbols-outlined text-[12px]">
                                                            shield
                                                        </span>
                                                        {med}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 rounded bg-[#065f46]/60 px-1.5 py-0.5 text-[#34d399]">
                                                        <span className="material-symbols-outlined text-[12px]">
                                                            lock_open
                                                        </span>
                                                        {low}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3">
                                                {row.statusStyle ===
                                                    'green' && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065f46]/60 px-2 py-0.5 text-[11px] font-medium text-[#34d399]">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                                        {row.status}
                                                    </span>
                                                )}
                                                {row.statusStyle ===
                                                    'amber' && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2e1f08]/80 px-2 py-0.5 text-[11px] font-medium text-amber-400">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                                        {row.status}
                                                    </span>
                                                )}
                                                {row.statusStyle === 'red' && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3b1111]/60 px-2 py-0.5 text-[11px] font-medium text-[#ef4444]">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                                                        {row.status}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-3 py-3 text-center">
                                                <span
                                                    className={`inline-block rounded bg-[#1e1e22] px-2.5 py-0.5 font-mono font-bold ${getScoreColor(row.score)}`}
                                                >
                                                    {row.score}
                                                </span>
                                            </td>
                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-8 font-mono text-[11px] text-[#71717a]">
                                                        {row.remediation}%
                                                    </span>
                                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e22]">
                                                        <div
                                                            className="h-full rounded-full bg-[#a78bfa]"
                                                            style={{
                                                                width: `${Math.min(100, Math.max(0, row.remediation))}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3 text-right">
                                                <Link
                                                    href={`/vulnerabilities?target_id=${row.id}`}
                                                    prefetch
                                                    className="inline-flex rounded p-1 text-[#71717a] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        more_horiz
                                                    </span>
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-col items-center justify-between gap-3 pt-3 font-mono text-[11px] text-[#71717a] sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                        <span>
                            Continuous Threat Exposure (CTEM) active across{' '}
                            {summary.totalRepositories} targets
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span>
                            Average Risk Score:{' '}
                            <strong className="text-[#fafafa]">
                                {summary.averageRiskScore.toFixed(1)} / 100
                            </strong>
                        </span>
                        <span>
                            Remediation Velocity:{' '}
                            <strong className="text-[#34d399]">
                                {velocitySign}
                                {summary.remediationVelocityPercent}% wk/wk
                            </strong>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

GlobalPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
