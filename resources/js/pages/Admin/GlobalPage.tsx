import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type TimeframeKey = '7d' | '30d' | 'q3';

interface TrendDataset {
    highCount: number;
    highDelta: string;
    medCount: number;
    medDelta: string;
    lowCount: number;
    lowDelta: string;
    highPoints: string;
    highArea: string;
    medPoints: string;
    lowPoints: string;
    circleY: { high: number; med: number; low: number };
    labels: string[];
    summary: string;
}

interface ProjectRow {
    id: string;
    name: string;
    repo: string;
    icon: string;
    iconColor: string;
    env: string;
    envDot: string;
    endpoints: number;
    high: number;
    med: number;
    low: number;
    score: number;
    scoreBadgeClass: string;
    lastPentest: string;
    livePulse?: boolean;
}

const TREND_DATA: Record<TimeframeKey, TrendDataset> = {
    '7d': {
        highCount: 14,
        highDelta: '(-3 this wk)',
        medCount: 38,
        medDelta: '(+2 this wk)',
        lowCount: 62,
        lowDelta: '(-8 this wk)',
        highPoints:
            '20,120 100,135 180,110 260,95 340,75 420,90 500,115 580,130 660,145',
        highArea:
            'M 20 120 L 100 135 L 180 110 L 260 95 L 340 75 L 420 90 L 500 115 L 580 130 L 660 145 L 660 180 L 20 180 Z',
        medPoints:
            '20,95 100,90 180,105 260,110 340,98 420,85 500,92 580,102 660,108',
        lowPoints:
            '20,70 100,65 180,80 260,75 340,60 420,55 500,62 580,70 660,82',
        circleY: { high: 145, med: 108, low: 82 },
        labels: [
            'W1 (Jul 07)',
            'W2',
            'W3',
            'W4',
            'W5',
            'W6',
            'W7',
            'W8 (Today)',
        ],
        summary: 'High findings reduced by 48% since v2.7 baseline',
    },
    '30d': {
        highCount: 18,
        highDelta: '(-9 this mo)',
        medCount: 41,
        medDelta: '(-4 this mo)',
        lowCount: 68,
        lowDelta: '(-14 this mo)',
        highPoints:
            '20,95 100,105 180,92 260,110 340,102 420,118 500,128 580,138 660,152',
        highArea:
            'M 20 95 L 100 105 L 180 92 L 260 110 L 340 102 L 420 118 L 500 128 L 580 138 L 660 152 L 660 180 L 20 180 Z',
        medPoints:
            '20,78 100,84 180,88 260,95 340,90 420,96 500,104 580,110 660,116',
        lowPoints:
            '20,52 100,58 180,62 260,68 340,64 420,72 500,76 580,82 660,88',
        circleY: { high: 152, med: 116, low: 88 },
        labels: ['D1', 'D5', 'D10', 'D15', 'D20', 'D25', 'D28', 'D30 (Today)'],
        summary: '30-day MTTR velocity improved by 31% across Prod clusters',
    },
    q3: {
        highCount: 27,
        highDelta: '(-19 Q3 delta)',
        medCount: 52,
        medDelta: '(-11 Q3 delta)',
        lowCount: 84,
        lowDelta: '(-22 Q3 delta)',
        highPoints:
            '20,65 100,78 180,88 260,80 340,98 420,112 500,124 580,136 660,148',
        highArea:
            'M 20 65 L 100 78 L 180 88 L 260 80 L 340 98 L 420 112 L 500 124 L 580 136 L 660 148 L 660 180 L 20 180 Z',
        medPoints:
            '20,55 100,66 180,72 260,82 340,86 420,94 500,98 580,108 660,114',
        lowPoints:
            '20,40 100,45 180,50 260,56 340,62 420,68 500,72 580,78 660,85',
        circleY: { high: 148, med: 114, low: 85 },
        labels: [
            'Jul W1',
            'Jul W3',
            'Aug W1',
            'Aug W3',
            'Sep W1',
            'Sep W3',
            'Oct W1',
            'Q3 Close',
        ],
        summary: 'Q3 release cycle closed 64% of inherited API gateway risks',
    },
};

const PROJECTS: ProjectRow[] = [
    {
        id: 'p1',
        name: 'Core Banking API Gateway',
        repo: 'github.com/bank-corp/core-api-gw (v2.8-prod)',
        icon: 'account_balance',
        iconColor: 'text-[#a78bfa]',
        env: 'Prod-East',
        envDot: 'bg-[#ef4444]',
        endpoints: 48,
        high: 4,
        med: 8,
        low: 12,
        score: 72,
        scoreBadgeClass: 'bg-[#3b1111] text-[#ef4444]',
        lastPentest: '2 hours ago',
        livePulse: true,
    },
    {
        id: 'p2',
        name: 'Identity & OAuth SSO Cluster',
        repo: 'github.com/bank-corp/sso-vault-auth',
        icon: 'passkey',
        iconColor: 'text-[#065f46]',
        env: 'Internal Prod',
        envDot: 'bg-[#ef4444]',
        endpoints: 24,
        high: 1,
        med: 5,
        low: 14,
        score: 89,
        scoreBadgeClass: 'bg-[#18181b] text-[#a78bfa]',
        lastPentest: 'Yesterday',
    },
    {
        id: 'p3',
        name: 'Customer KYC Documents Vault',
        repo: 'github.com/bank-corp/kyc-s3-broker',
        icon: 'folder_supervised',
        iconColor: 'text-[#a78bfa]',
        env: 'Staging',
        envDot: 'bg-[#71717a]',
        endpoints: 19,
        high: 0,
        med: 2,
        low: 8,
        score: 96,
        scoreBadgeClass: 'bg-[#7c3aed] text-[#0a0012]',
        lastPentest: '3 days ago',
    },
    {
        id: 'p4',
        name: 'Payments Settlement Bus',
        repo: 'github.com/bank-corp/settle-wire-engine',
        icon: 'currency_exchange',
        iconColor: 'text-[#ef4444]',
        env: 'Prod-Isolated',
        envDot: 'bg-[#ef4444]',
        endpoints: 32,
        high: 6,
        med: 11,
        low: 9,
        score: 64,
        scoreBadgeClass: 'bg-[#3b1111] text-[#ef4444]',
        lastPentest: '4 hours ago',
    },
    {
        id: 'p5',
        name: 'Merchant Webhook Dispatcher',
        repo: 'github.com/bank-corp/merchant-dispatch-mq',
        icon: 'send_and_archive',
        iconColor: 'text-[#71717a]',
        env: 'QA Cluster',
        envDot: 'bg-[#52525b]',
        endpoints: 15,
        high: 3,
        med: 12,
        low: 19,
        score: 81,
        scoreBadgeClass: 'bg-[#18181b] text-[#fafafa]',
        lastPentest: '5 days ago',
    },
];

const ENV_FILTERS = ['All', 'Prod', 'Staging', 'QA'] as const;

export default function GlobalPage() {
    const [timeframe, setTimeframe] = useState<TimeframeKey>('7d');
    const [searchQuery, setSearchQuery] = useState('');
    const [envFilter, setEnvFilter] =
        useState<(typeof ENV_FILTERS)[number]>('All');
    const [scanBtnState, setScanBtnState] = useState<
        'idle' | 'dispatching' | 'queued'
    >('idle');
    const [rowScanningId, setRowScanningId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    const trend = TREND_DATA[timeframe];

    const filteredProjects = PROJECTS.filter((row) => {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
            !q ||
            row.name.toLowerCase().includes(q) ||
            row.repo.toLowerCase().includes(q) ||
            row.env.toLowerCase().includes(q);
        const matchesEnv =
            envFilter === 'All' ||
            row.env.toLowerCase().includes(envFilter.toLowerCase());
        return matchesQuery && matchesEnv;
    });

    const handleTriggerScan = () => {
        if (scanBtnState !== 'idle') {
            return;
        }
        setScanBtnState('dispatching');
        setTimeout(() => {
            setScanBtnState('queued');
            setTimeout(() => {
                setScanBtnState('idle');
            }, 2000);
        }, 900);
    };

    const handleQuickScan = (id: string) => {
        setRowScanningId(id);
        setTimeout(() => {
            setRowScanningId(null);
        }, 1800);
    };

    const cycleEnvFilter = () => {
        const idx = ENV_FILTERS.indexOf(envFilter);
        setEnvFilter(ENV_FILTERS[(idx + 1) % ENV_FILTERS.length]);
    };

    return (
        <div className="flex w-full flex-col">
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 px-4 py-6 lg:px-8">
                {/* Header Banner Area */}
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                    <div className="flex max-w-3xl flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-widest text-[#a78bfa] uppercase">
                                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#a78bfa]" />
                                Live Security Matrix
                            </span>
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                /
                            </span>
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                Global Telemetry
                            </span>
                        </div>
                        <h1 className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa]">
                            Global Pentest &amp; Vulnerability Posture
                        </h1>
                        <p className="font-['Inter',sans-serif] text-[15px] leading-[22px] text-[#a1a1aa]">
                            Continuous automated scanning and internal scope
                            security metrics across active infrastructure
                        </p>
                    </div>

                    {/* Quick Action Controls */}
                    <div className="flex shrink-0 items-center gap-2 self-start md:self-auto">
                        <div className="hidden items-center gap-1.5 rounded bg-[#18181b] px-3 py-1.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#fafafa] sm:flex">
                            <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                                verified_user
                            </span>
                            <span>Policy: SOC2 Type II Enforced</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleTriggerScan}
                            className={`flex cursor-pointer items-center gap-2 rounded bg-[#7c3aed] px-3 py-2 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#0a0012] shadow-sm transition-all hover:bg-[#a78bfa] ${
                                scanBtnState !== 'idle' ? 'opacity-75' : ''
                            }`}
                        >
                            {scanBtnState === 'idle' && (
                                <>
                                    <span className="material-symbols-outlined text-[16px]">
                                        play_circle
                                    </span>
                                    <span>Run Scope Scan</span>
                                </>
                            )}
                            {scanBtnState === 'dispatching' && (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-[16px]">
                                        refresh
                                    </span>
                                    <span>Dispatched...</span>
                                </>
                            )}
                            {scanBtnState === 'queued' && (
                                <>
                                    <span className="material-symbols-outlined text-[16px]">
                                        check
                                    </span>
                                    <span>Scan Queued</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* 1. Top KPI Summary Cards (4 Grid Layout) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {/* Card 1: Active Projects */}
                    <div className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-xl bg-[#09090b] p-4 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Active Inventory
                                </span>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-[#fafafa]">
                                    Total Active Projects
                                </span>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181b] text-[#a78bfa] transition-transform group-hover:scale-105">
                                <span className="material-symbols-outlined text-[20px]">
                                    lan
                                </span>
                            </div>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa]">
                                18
                            </span>
                            <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-medium text-[#a1a1aa]">
                                Services
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex items-center gap-1 rounded bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#fafafa]">
                                <span className="material-symbols-outlined text-[14px] text-[#34d399]">
                                    trending_up
                                </span>
                                <span>+3 this month</span>
                            </div>
                            <div className="flex items-center gap-1 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                                <span>142 endpoints</span>
                                <span>•</span>
                                <span className="rounded bg-[#18181b] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#a78bfa]">
                                    99.4% cov
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Security Health Score */}
                    <div className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-xl bg-[#09090b] p-4 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Posture Index
                                </span>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-[#fafafa]">
                                    Security Health Score
                                </span>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181b] text-[#065f46] transition-transform group-hover:scale-105">
                                <span className="material-symbols-outlined text-[20px]">
                                    shield
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex flex-col">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa]">
                                        84
                                    </span>
                                    <span className="text-[13px] leading-[18px] text-[#a1a1aa]">
                                        / 100
                                    </span>
                                </div>
                                <div className="mt-0.5 flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#34d399]">
                                    <span className="material-symbols-outlined text-[14px]">
                                        arrow_upward
                                    </span>
                                    <span>+4.2 pts last sprint</span>
                                </div>
                            </div>
                            <div className="relative flex h-14 w-14 items-center justify-center">
                                <svg
                                    className="h-full w-full -rotate-90"
                                    viewBox="0 0 36 36"
                                >
                                    <circle
                                        className="text-[#18181b]"
                                        cx="18"
                                        cy="18"
                                        fill="none"
                                        r="14"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    />
                                    <circle
                                        className="text-[#7c3aed]"
                                        cx="18"
                                        cy="18"
                                        fill="none"
                                        r="14"
                                        stroke="currentColor"
                                        strokeDasharray="88 100"
                                        strokeLinecap="round"
                                        strokeWidth="3"
                                    />
                                </svg>
                                <span className="absolute font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold text-[#fafafa]">
                                    B+
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                            <span>Target: &gt;90 (Tier 1)</span>
                            <span className="rounded bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] text-[#fafafa]">
                                Bench: 78% Median
                            </span>
                        </div>
                    </div>

                    {/* Card 3: Active Findings by Strict 3-Level Risk */}
                    <div className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-xl bg-[#09090b] p-4 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Severity Breakdown
                                </span>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-[#fafafa]">
                                    Active Findings
                                </span>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181b] text-[#ef4444] transition-transform group-hover:scale-105">
                                <span className="material-symbols-outlined text-[20px]">
                                    warning
                                </span>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex flex-col items-center justify-center rounded bg-[#3b1111]/40 p-2">
                                <div className="flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#ef4444]" />
                                    <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#ef4444] uppercase">
                                        High
                                    </span>
                                </div>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-bold text-[#ef4444]">
                                    14
                                </span>
                            </div>
                            <div className="flex flex-col items-center justify-center rounded bg-[#18181b] p-2">
                                <div className="flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#71717a]" />
                                    <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#71717a] uppercase">
                                        Med
                                    </span>
                                </div>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-bold text-[#fafafa]">
                                    38
                                </span>
                            </div>
                            <div className="flex flex-col items-center justify-center rounded bg-[#121215] p-2">
                                <div className="flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#065f46]" />
                                    <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#34d399] uppercase">
                                        Low
                                    </span>
                                </div>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-bold text-[#fafafa]">
                                    62
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                            <span>Total: 114 open tickets</span>
                            <span className="flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#ef4444]">
                                <span className="material-symbols-outlined text-[14px]">
                                    priority_high
                                </span>
                                2 Critical Exploitable
                            </span>
                        </div>
                    </div>

                    {/* Card 4: Mean Time to Remediate (MTTR) */}
                    <div className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-xl bg-[#09090b] p-4 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Remediation Velocity
                                </span>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-[#fafafa]">
                                    MTTR
                                </span>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181b] text-[#a78bfa] transition-transform group-hover:scale-105">
                                <span className="material-symbols-outlined text-[20px]">
                                    timer
                                </span>
                            </div>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <div className="flex items-baseline gap-1.5">
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa]">
                                    4.2
                                </span>
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#a1a1aa]">
                                    Days
                                </span>
                            </div>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#a78bfa]">
                                94% SLA Met
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                            <div className="flex items-center justify-between rounded bg-[#0f0f12] p-1.5">
                                <span className="font-bold text-[#ef4444]">
                                    High:
                                </span>
                                <span className="font-semibold text-[#fafafa]">
                                    18h avg
                                </span>
                            </div>
                            <div className="flex items-center justify-between rounded bg-[#0f0f12] p-1.5">
                                <span className="font-bold text-[#71717a]">
                                    Med:
                                </span>
                                <span className="font-semibold text-[#fafafa]">
                                    3.8d avg
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Two-Column Analytical Section */}
                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
                    {/* Left Column: Vulnerability Trend Over Time */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#09090b] p-4 shadow-sm lg:col-span-7">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                        Vulnerability Trend Over Time
                                    </h2>
                                    <span className="rounded bg-[#18181b] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#fafafa] uppercase">
                                        Burndown
                                    </span>
                                </div>
                                <p className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                                    Weekly release velocity vs identified threat
                                    delta
                                </p>
                            </div>
                            <div className="inline-flex self-start rounded-lg bg-[#0f0f12] p-1 sm:self-auto">
                                {(
                                    [
                                        { key: '7d', label: 'Last 7 Days' },
                                        { key: '30d', label: 'Last 30 Days' },
                                        {
                                            key: 'q3',
                                            label: 'Q3 Release Cycle',
                                        },
                                    ] as const
                                ).map((tab) => (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        onClick={() => setTimeframe(tab.key)}
                                        className={`cursor-pointer px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] transition-all ${
                                            timeframe === tab.key
                                                ? 'rounded bg-[#09090b] font-semibold text-[#fafafa] shadow-sm'
                                                : 'font-medium text-[#a1a1aa] hover:text-[#fafafa]'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Legend Pills */}
                        <div className="flex flex-wrap items-center gap-3 py-1">
                            <div className="flex items-center gap-2 rounded bg-[#3b1111]/30 px-2.5 py-1">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                    High: {trend.highCount}
                                </span>
                                <span className="text-[11px] text-[#ef4444]">
                                    {trend.highDelta}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 rounded bg-[#18181b] px-2.5 py-1">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#71717a]" />
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#fafafa]">
                                    Medium: {trend.medCount}
                                </span>
                                <span className="text-[11px] text-[#a1a1aa]">
                                    {trend.medDelta}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 rounded bg-[#121215] px-2.5 py-1">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#065f46]" />
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#fafafa]">
                                    Low: {trend.lowCount}
                                </span>
                                <span className="text-[11px] text-[#a1a1aa]">
                                    {trend.lowDelta}
                                </span>
                            </div>
                        </div>

                        {/* Multi-Line Trend Chart SVG Graphic */}
                        <div className="relative h-[240px] w-full pt-4">
                            <svg
                                className="h-full w-full overflow-visible"
                                preserveAspectRatio="none"
                                viewBox="0 0 680 200"
                            >
                                <defs>
                                    <linearGradient
                                        id="gradHigh"
                                        x1="0"
                                        x2="0"
                                        y1="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#ba1a1a"
                                            stopOpacity="0.25"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#ba1a1a"
                                            stopOpacity="0"
                                        />
                                    </linearGradient>
                                </defs>
                                <line
                                    className="text-[#18181b]"
                                    stroke="currentColor"
                                    strokeDasharray="3 3"
                                    strokeWidth="1"
                                    x1="0"
                                    x2="680"
                                    y1="30"
                                    y2="30"
                                />
                                <line
                                    className="text-[#18181b]"
                                    stroke="currentColor"
                                    strokeDasharray="3 3"
                                    strokeWidth="1"
                                    x1="0"
                                    x2="680"
                                    y1="80"
                                    y2="80"
                                />
                                <line
                                    className="text-[#18181b]"
                                    stroke="currentColor"
                                    strokeDasharray="3 3"
                                    strokeWidth="1"
                                    x1="0"
                                    x2="680"
                                    y1="130"
                                    y2="130"
                                />
                                <line
                                    className="text-[#1e1e22]"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    x1="0"
                                    x2="680"
                                    y1="180"
                                    y2="180"
                                />

                                <line
                                    className="text-[#c4b5fd]"
                                    stroke="currentColor"
                                    strokeDasharray="4 2"
                                    strokeWidth="1.5"
                                    x1="160"
                                    x2="160"
                                    y1="15"
                                    y2="180"
                                />
                                <rect
                                    className="fill-[#18181b]"
                                    height="18"
                                    rx="3"
                                    width="50"
                                    x="135"
                                    y="6"
                                />
                                <text
                                    className="fill-[#a78bfa] font-['JetBrains_Mono',monospace] text-[10px] font-bold"
                                    textAnchor="middle"
                                    x="160"
                                    y="19"
                                >
                                    v2.7
                                </text>

                                <line
                                    className="text-[#c4b5fd]"
                                    stroke="currentColor"
                                    strokeDasharray="4 2"
                                    strokeWidth="1.5"
                                    x1="380"
                                    x2="380"
                                    y1="15"
                                    y2="180"
                                />
                                <rect
                                    className="fill-[#18181b]"
                                    height="18"
                                    rx="3"
                                    width="70"
                                    x="345"
                                    y="6"
                                />
                                <text
                                    className="fill-[#a78bfa] font-['JetBrains_Mono',monospace] text-[10px] font-bold"
                                    textAnchor="middle"
                                    x="380"
                                    y="19"
                                >
                                    v2.8-RC
                                </text>

                                <line
                                    className="text-[#6ee7b7]"
                                    stroke="currentColor"
                                    strokeDasharray="4 2"
                                    strokeWidth="1.5"
                                    x1="580"
                                    x2="580"
                                    y1="15"
                                    y2="180"
                                />
                                <rect
                                    className="fill-[#065f46]"
                                    height="18"
                                    rx="3"
                                    width="80"
                                    x="540"
                                    y="6"
                                />
                                <text
                                    className="fill-[#001a12] font-['JetBrains_Mono',monospace] text-[10px] font-bold"
                                    textAnchor="middle"
                                    x="580"
                                    y="19"
                                >
                                    v2.8-Prod
                                </text>

                                <path
                                    d={trend.highArea}
                                    fill="url(#gradHigh)"
                                />
                                <polyline
                                    fill="none"
                                    points={trend.lowPoints}
                                    stroke="#0073ae"
                                    strokeLinecap="round"
                                    strokeWidth="2"
                                />
                                <polyline
                                    fill="none"
                                    points={trend.medPoints}
                                    stroke="#565e74"
                                    strokeLinecap="round"
                                    strokeWidth="2"
                                />
                                <polyline
                                    fill="none"
                                    points={trend.highPoints}
                                    stroke="#ba1a1a"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                />

                                <circle
                                    className="fill-[#ef4444] stroke-[#09090b]"
                                    cx="660"
                                    cy={trend.circleY.high}
                                    r="4.5"
                                    strokeWidth="2"
                                />
                                <circle
                                    className="fill-[#71717a] stroke-[#09090b]"
                                    cx="660"
                                    cy={trend.circleY.med}
                                    r="4"
                                    strokeWidth="2"
                                />
                                <circle
                                    className="fill-[#065f46] stroke-[#09090b]"
                                    cx="660"
                                    cy={trend.circleY.low}
                                    r="4"
                                    strokeWidth="2"
                                />
                            </svg>

                            <div className="flex items-center justify-between px-1 pt-2 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                {trend.labels.map((label, idx) => (
                                    <span
                                        key={label}
                                        className={
                                            idx === trend.labels.length - 1
                                                ? 'font-bold text-[#fafafa]'
                                                : ''
                                        }
                                    >
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#27272a]/10 pt-2 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                            <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-[#34d399]">
                                    check_circle
                                </span>
                                {trend.summary}
                            </span>
                            <Link
                                href="/vulnerability"
                                prefetch
                                className="flex items-center gap-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#a78bfa] hover:underline"
                            >
                                Full Audit Logs{' '}
                                <span className="material-symbols-outlined text-[14px]">
                                    arrow_forward
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: OWASP Top 10 Attack Vector Distribution */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#09090b] p-4 shadow-sm lg:col-span-5">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                    OWASP Top 10 Vectors
                                </h2>
                                <p className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                                    Vulnerability classification across audited
                                    microservices
                                </p>
                            </div>
                            <span className="rounded bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                2024 Scope
                            </span>
                        </div>

                        <div className="flex flex-col gap-3 py-1">
                            {[
                                {
                                    code: 'A01',
                                    title: 'Broken Access Control',
                                    pct: '38%',
                                    codeColor: 'text-[#ef4444]',
                                    barColor: 'bg-[#ef4444]',
                                },
                                {
                                    code: 'A03',
                                    title: 'Injection (SQL / Command)',
                                    pct: '24%',
                                    codeColor: 'text-[#a78bfa]',
                                    barColor: 'bg-[#7c3aed]',
                                },
                                {
                                    code: 'A05',
                                    title: 'Security Misconfiguration',
                                    pct: '18%',
                                    codeColor: 'text-[#71717a]',
                                    barColor: 'bg-[#71717a]',
                                },
                                {
                                    code: 'A02',
                                    title: 'Cryptographic Failures',
                                    pct: '12%',
                                    codeColor: 'text-[#34d399]',
                                    barColor: 'bg-[#065f46]',
                                },
                                {
                                    code: 'A10',
                                    title: 'Server-Side Request Forgery',
                                    pct: '8%',
                                    codeColor: 'text-[#52525b]',
                                    barColor: 'bg-[#52525b]',
                                },
                            ].map((vec) => (
                                <div
                                    key={vec.code}
                                    className="flex flex-col gap-1"
                                >
                                    <div className="flex items-center justify-between text-[12px] leading-[16px]">
                                        <span className="flex items-center gap-1.5 font-medium text-[#fafafa]">
                                            <span
                                                className={`font-['JetBrains_Mono',monospace] text-[10px] font-bold ${vec.codeColor}`}
                                            >
                                                {vec.code}
                                            </span>
                                            {vec.title}
                                        </span>
                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#fafafa]">
                                            {vec.pct}
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#18181b]">
                                        <div
                                            className={`h-full rounded-full ${vec.barColor}`}
                                            style={{ width: vec.pct }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-start gap-2.5 rounded-lg bg-[#0f0f12] p-3">
                            <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-[#a78bfa]">
                                insights
                            </span>
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                                    Triage Notice
                                </span>
                                <span className="text-[12px] leading-relaxed font-medium text-[#fafafa]">
                                    <strong className="font-bold text-[#ef4444]">
                                        82% of High vulnerabilities
                                    </strong>{' '}
                                    are concentrated in{' '}
                                    <span className="underline decoration-[#a78bfa]/40">
                                        Auth
                                    </span>{' '}
                                    and{' '}
                                    <span className="underline decoration-[#a78bfa]/40">
                                        API Gateway
                                    </span>{' '}
                                    microservices.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Project Security Health Table */}
                <div className="flex flex-col overflow-hidden rounded-xl bg-[#09090b] shadow-sm">
                    <div className="flex flex-col justify-between gap-3 bg-[#09090b] p-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col">
                                <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                    Project Security Health
                                </h3>
                                <span className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa]">
                                    Live scope boundary telemetry across
                                    repository targets
                                </span>
                            </div>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#a78bfa]">
                                {filteredProjects.length} Active Scopes
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="relative flex items-center">
                                <span className="material-symbols-outlined absolute left-2.5 text-[18px] text-[#52525b]">
                                    search
                                </span>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Filter projects or environments..."
                                    className="w-56 rounded bg-[#0f0f12] py-1.5 pr-3 pl-8 text-[12px] leading-[16px] text-[#fafafa] placeholder-[#a1a1aa]/60 transition-all focus:bg-[#09090b] focus:outline-none sm:w-64"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={cycleEnvFilter}
                                className="flex cursor-pointer items-center gap-1 rounded bg-[#18181b] px-3 py-1.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[16px]">
                                    tune
                                </span>
                                <span className="hidden sm:inline">
                                    Filter: {envFilter}
                                </span>
                            </button>
                        </div>
                    </div>

                    <div className="w-full overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="bg-[#0f0f12] font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] tracking-wider text-[#a1a1aa] uppercase select-none">
                                    <th className="px-4 py-3 font-semibold">
                                        Project Name / Repository
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Environment
                                    </th>
                                    <th className="px-4 py-3 text-right font-semibold">
                                        Endpoints
                                    </th>
                                    <th className="min-w-[200px] px-6 py-3 font-semibold">
                                        Risk Distribution (H / M / L)
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold">
                                        Score
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Last Pentest
                                    </th>
                                    <th className="px-4 py-3 text-right font-semibold">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#121215] text-[12px] leading-[16px] text-[#fafafa]">
                                {filteredProjects.map((row) => {
                                    const total =
                                        row.high + row.med + row.low || 1;
                                    const hPct = Math.round(
                                        (row.high / total) * 100,
                                    );
                                    const mPct = Math.round(
                                        (row.med / total) * 100,
                                    );
                                    const lPct = Math.max(0, 100 - hPct - mPct);
                                    const isRowScanning =
                                        rowScanningId === row.id;

                                    return (
                                        <tr
                                            key={row.id}
                                            className="group transition-colors hover:bg-[#0f0f12]/60"
                                        >
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#18181b] ${row.iconColor}`}
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            {row.icon}
                                                        </span>
                                                    </div>
                                                    <div className="flex min-w-0 flex-col">
                                                        <span className="truncate font-['Hanken_Grotesk',sans-serif] text-[14px] font-bold text-[#fafafa] transition-colors group-hover:text-[#a78bfa]">
                                                            {row.name}
                                                        </span>
                                                        <span className="truncate font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                            {row.repo}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="inline-flex items-center gap-1.5 rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#fafafa]">
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${row.envDot}`}
                                                    />
                                                    {row.env}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right font-['JetBrains_Mono',monospace] text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                {row.endpoints}
                                            </td>
                                            <td className="px-6 py-3.5">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#121215]">
                                                        <div
                                                            className="bg-[#ef4444]"
                                                            style={{
                                                                width: `${hPct}%`,
                                                            }}
                                                            title={`${row.high} High`}
                                                        />
                                                        <div
                                                            className="bg-[#71717a]"
                                                            style={{
                                                                width: `${mPct}%`,
                                                            }}
                                                            title={`${row.med} Medium`}
                                                        />
                                                        <div
                                                            className="bg-[#065f46]"
                                                            style={{
                                                                width: `${lPct}%`,
                                                            }}
                                                            title={`${row.low} Low`}
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-3 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                        <span
                                                            className={
                                                                row.high > 0
                                                                    ? 'font-bold text-[#ef4444]'
                                                                    : 'font-bold text-[#a1a1aa]'
                                                            }
                                                        >
                                                            {row.high}H
                                                        </span>
                                                        <span className="font-bold text-[#71717a]">
                                                            {row.med}M
                                                        </span>
                                                        <span className="font-bold text-[#34d399]">
                                                            {row.low}L
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold ${row.scoreBadgeClass}`}
                                                >
                                                    {row.score}%
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] whitespace-nowrap text-[#a1a1aa]">
                                                {row.livePulse ? (
                                                    <span className="flex items-center gap-1.5">
                                                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#a78bfa]" />
                                                        {row.lastPentest}
                                                    </span>
                                                ) : (
                                                    row.lastPentest
                                                )}
                                            </td>
                                            <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                                <div className="inline-flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleQuickScan(
                                                                row.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded bg-[#18181b] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] transition-colors hover:bg-[#a78bfa] hover:text-[#0a0012]"
                                                        title="Initiate instant vulnerability assessment"
                                                    >
                                                        <span
                                                            className={`material-symbols-outlined text-[14px] ${
                                                                isRowScanning
                                                                    ? 'animate-spin'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {isRowScanning
                                                                ? 'refresh'
                                                                : 'play_arrow'}
                                                        </span>
                                                        {isRowScanning
                                                            ? 'Queued...'
                                                            : 'Quick Scan'}
                                                    </button>
                                                    <Link
                                                        href="/vulnerability"
                                                        prefetch
                                                        className="rounded p-1 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                                        title="View Detailed Findings"
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            visibility
                                                        </span>
                                                    </Link>
                                                    <Link
                                                        href="/report"
                                                        prefetch
                                                        className="rounded p-1 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                                        title="Download Executive Brief"
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            download
                                                        </span>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {filteredProjects.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-8 text-center text-[#a1a1aa]"
                                        >
                                            No scoped projects match &ldquo;
                                            {searchQuery}&rdquo;.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer / Pagination */}
                    <div className="flex flex-col items-center justify-between gap-3 bg-[#0f0f12]/40 p-4 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa] sm:flex-row">
                        <span>
                            Showing {filteredProjects.length} of 18 active
                            infrastructure projects
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((p) => Math.max(1, p - 1))
                                }
                                className={`rounded bg-[#121215] px-2.5 py-1 text-[#fafafa] transition-colors ${
                                    currentPage === 1
                                        ? 'cursor-not-allowed opacity-60'
                                        : 'cursor-pointer hover:bg-[#18181b]'
                                }`}
                            >
                                Previous
                            </button>
                            {[1, 2, 3].map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() => setCurrentPage(page)}
                                    className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
                                        currentPage === page
                                            ? 'bg-[#18181b] font-bold text-[#a78bfa]'
                                            : 'text-[#fafafa] hover:bg-[#121215]'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                type="button"
                                disabled={currentPage === 3}
                                onClick={() =>
                                    setCurrentPage((p) => Math.min(3, p + 1))
                                }
                                className={`rounded bg-[#121215] px-2.5 py-1 text-[#fafafa] transition-colors ${
                                    currentPage === 3
                                        ? 'cursor-not-allowed opacity-60'
                                        : 'cursor-pointer hover:bg-[#18181b]'
                                }`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

GlobalPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
