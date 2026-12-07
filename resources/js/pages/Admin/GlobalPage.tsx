import { Head, router } from '@inertiajs/react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';
import HeaderGlobalSection from '@/features/global/components/HeaderGlobalSection';
import MetricsGlobalSection from '@/features/global/components/MetricsSection';
import ProjectSecurityStatusGlobalSection from '@/features/global/components/ProjectSecurityStatusGlobalSection';
import VulnerabilityTrendGlobalSection from '@/features/global/components/VulnerabilityTrendGlobalSection';
import VulnerabilityTrendOverTimeGlobalSection from '@/features/global/components/VulnerabilityTrendOverTimeGlobalSection';
import {
    GlobalPageProps,
    LiveSeverityCounts,
    MetricCard,
} from '@/features/global/type/global';

const RANGES = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'ytd', label: 'Year to Date' },
] as const;

export default function GlobalPage({
    selectedRange = '30d',
    metrics,
    trendSeries = [],
    audits = [],
    summary,
}: GlobalPageProps) {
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

    const handleCycleRange = () => {
        const nextRange = RANGES[(currentRangeIndex + 1) % RANGES.length];
        router.get(
            window.location.pathname,
            { range: nextRange.value },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const metricCards: MetricCard[] = [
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
    ];

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Dashboard" />

            <div className="mb-6 flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
                <HeaderGlobalSection />

                <VulnerabilityTrendGlobalSection
                    handleCycleRange={handleCycleRange}
                    currentRangeIndex={currentRangeIndex}
                    RANGES={RANGES}
                />
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-12">
                <MetricsGlobalSection metricCards={metricCards} />

                <VulnerabilityTrendOverTimeGlobalSection
                    trendSeries={trendSeries}
                />
            </div>

            <ProjectSecurityStatusGlobalSection
                audits={audits}
                liveSummaries={liveSummaries}
                summary={summary}
            />
        </div>
    );
}

GlobalPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;