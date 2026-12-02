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

const OWASP_VECTORS = [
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
                {/* Header */}
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                        <h1 className="font-['Hanken_Grotesk',sans-serif] text-[26px] leading-[32px] font-bold tracking-[-0.02em] text-[#fafafa]">
                            Global Pentest &amp; Vulnerability Posture
                        </h1>
                        <p className="mt-1 font-['Inter',sans-serif] text-[14px] text-[#a1a1aa]">
                            Automated scanning and security metrics across
                            active infrastructure.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 self-start md:self-auto">
                        <div className="hidden items-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2 text-[12px] font-medium text-[#fafafa] sm:flex">
                            <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                                verified_user
                            </span>
                            <span>SOC2 Type II Enforced</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleTriggerScan}
                            className={`flex cursor-pointer items-center gap-2 rounded-lg bg-[#7c3aed] px-4 py-2 text-[13px] font-semibold text-[#0a0012] transition-colors hover:bg-[#a78bfa] ${
                                scanBtnState !== 'idle' ? 'opacity-75' : ''
                            }`}
                        >
                            {scanBtnState === 'idle' && (
                                <>
                                    <span className="material-symbols-outlined text-[17px]">
                                        play_circle
                                    </span>
                                    <span>Run Scope Scan</span>
                                </>
                            )}
                            {scanBtnState === 'dispatching' && (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-[17px]">
                                        refresh
                                    </span>
                                    <span>Dispatched...</span>
                                </>
                            )}
                            {scanBtnState === 'queued' && (
                                <>
                                    <span className="material-symbols-outlined text-[17px]">
                                        check
                                    </span>
                                    <span>Scan Queued</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* 1. Top KPI Summary Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {/* Card 1: Active Projects */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] font-medium text-[#a1a1aa]">
                                Total Active Projects
                            </span>
                            <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                lan
                            </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa] tabular-nums">
                                18
                            </span>
                            <span className="text-[13px] font-medium text-[#34d399]">
                                +3 this month
                            </span>
                        </div>
                        <span className="text-[12px] text-[#71717a]">
                            142 endpoints • 99.4% coverage
                        </span>
                    </div>

                    {/* Card 2: Security Health Score */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] font-medium text-[#a1a1aa]">
                                Security Health Score
                            </span>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                Grade B+
                            </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa] tabular-nums">
                                84
                            </span>
                            <span className="text-[13px] text-[#71717a]">
                                / 100
                            </span>
                            <span className="ml-auto text-[12px] font-medium text-[#34d399]">
                                +4.2 pts
                            </span>
                        </div>
                        <span className="text-[12px] text-[#71717a]">
                            Target: &gt;90 • Bench: 78% Median
                        </span>
                    </div>

                    {/* Card 3: Active Findings */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] font-medium text-[#a1a1aa]">
                                Active Findings
                            </span>
                            <span className="text-[12px] font-semibold text-[#ef4444]">
                                2 Critical
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <div className="text-[11px] font-medium text-[#ef4444]">
                                    High
                                </div>
                                <div className="font-['Hanken_Grotesk',sans-serif] text-[24px] leading-[30px] font-bold text-[#fafafa] tabular-nums">
                                    14
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] font-medium text-[#71717a]">
                                    Medium
                                </div>
                                <div className="font-['Hanken_Grotesk',sans-serif] text-[24px] leading-[30px] font-bold text-[#fafafa] tabular-nums">
                                    38
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] font-medium text-[#34d399]">
                                    Low
                                </div>
                                <div className="font-['Hanken_Grotesk',sans-serif] text-[24px] leading-[30px] font-bold text-[#fafafa] tabular-nums">
                                    62
                                </div>
                            </div>
                        </div>
                        <span className="text-[12px] text-[#71717a]">
                            114 total open tickets
                        </span>
                    </div>

                    {/* Card 4: MTTR */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] font-medium text-[#a1a1aa]">
                                Mean Time to Remediate
                            </span>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                94% SLA
                            </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[#fafafa] tabular-nums">
                                4.2
                            </span>
                            <span className="text-[14px] font-medium text-[#a1a1aa]">
                                Days
                            </span>
                        </div>
                        <span className="text-[12px] text-[#71717a]">
                            High: 18h avg • Med: 3.8d avg
                        </span>
                    </div>
                </div>

                {/* 2. Two-Column Analytical Section */}
                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
                    {/* Left Column: Vulnerability Trend Over Time */}
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#18181b] bg-[#09090b] p-5 lg:col-span-7">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                    Vulnerability Trend Over Time
                                </h2>
                                <p className="text-[12px] text-[#a1a1aa]">
                                    Release velocity vs identified threat delta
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
                                        className={`cursor-pointer rounded px-3 py-1 text-[12px] transition-colors ${
                                            timeframe === tab.key
                                                ? 'bg-[#18181b] font-semibold text-[#fafafa]'
                                                : 'font-medium text-[#a1a1aa] hover:text-[#fafafa]'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Clean Inline Legend */}
                        <div className="flex flex-wrap items-center gap-5 text-[12px]">
                            <span className="inline-flex items-center gap-2 text-[#fafafa]">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                                <span className="font-semibold text-[#ef4444]">
                                    High: {trend.highCount}
                                </span>
                                <span className="text-[#ef4444]/80">
                                    {trend.highDelta}
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-2 text-[#fafafa]">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#71717a]" />
                                <span className="font-semibold">
                                    Medium: {trend.medCount}
                                </span>
                                <span className="text-[#a1a1aa]">
                                    {trend.medDelta}
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-2 text-[#fafafa]">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#065f46]" />
                                <span className="font-semibold">
                                    Low: {trend.lowCount}
                                </span>
                                <span className="text-[#a1a1aa]">
                                    {trend.lowDelta}
                                </span>
                            </span>
                        </div>

                        {/* Trend Chart SVG */}
                        <div className="relative h-[220px] w-full pt-2">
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
                                {[30, 80, 130].map((y) => (
                                    <line
                                        key={y}
                                        className="text-[#18181b]"
                                        stroke="currentColor"
                                        strokeDasharray="3 3"
                                        strokeWidth="1"
                                        x1="0"
                                        x2="680"
                                        y1={y}
                                        y2={y}
                                    />
                                ))}
                                <line
                                    className="text-[#1e1e22]"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    x1="0"
                                    x2="680"
                                    y1="180"
                                    y2="180"
                                />

                                {/* Release Markers */}
                                {[
                                    {
                                        x: 160,
                                        label: 'v2.7',
                                        lineClass: 'text-[#c4b5fd]/50',
                                        textClass: 'fill-[#a78bfa]',
                                    },
                                    {
                                        x: 380,
                                        label: 'v2.8-RC',
                                        lineClass: 'text-[#c4b5fd]/50',
                                        textClass: 'fill-[#a78bfa]',
                                    },
                                    {
                                        x: 580,
                                        label: 'v2.8-Prod',
                                        lineClass: 'text-[#6ee7b7]/50',
                                        textClass: 'fill-[#34d399]',
                                    },
                                ].map((marker) => (
                                    <g key={marker.label}>
                                        <line
                                            className={marker.lineClass}
                                            stroke="currentColor"
                                            strokeDasharray="4 3"
                                            strokeWidth="1"
                                            x1={marker.x}
                                            x2={marker.x}
                                            y1="18"
                                            y2="180"
                                        />
                                        <text
                                            className={`${marker.textClass} font-['JetBrains_Mono',monospace] text-[10px] font-semibold`}
                                            textAnchor="middle"
                                            x={marker.x}
                                            y="12"
                                        >
                                            {marker.label}
                                        </text>
                                    </g>
                                ))}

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

                            <div className="flex items-center justify-between px-1 pt-2 font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a]">
                                {trend.labels.map((label, idx) => (
                                    <span
                                        key={label}
                                        className={
                                            idx === trend.labels.length - 1
                                                ? 'font-semibold text-[#fafafa]'
                                                : ''
                                        }
                                    >
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#18181b] pt-3 text-[12px] text-[#a1a1aa]">
                            <span className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[15px] text-[#34d399]">
                                    check_circle
                                </span>
                                {trend.summary}
                            </span>
                            <Link
                                href="/vulnerability"
                                prefetch
                                className="flex items-center gap-1 font-medium text-[#a78bfa] hover:underline"
                            >
                                Full Audit Logs
                                <span className="material-symbols-outlined text-[15px]">
                                    arrow_forward
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: OWASP Top 10 */}
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#18181b] bg-[#09090b] p-5 lg:col-span-5">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                    OWASP Top 10 Vectors
                                </h2>
                                <p className="text-[12px] text-[#a1a1aa]">
                                    Classification across audited microservices
                                </p>
                            </div>
                            <span className="rounded bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#a1a1aa]">
                                2024 Scope
                            </span>
                        </div>

                        <div className="flex flex-col gap-3.5">
                            {OWASP_VECTORS.map((vec) => (
                                <div
                                    key={vec.code}
                                    className="flex flex-col gap-1.5"
                                >
                                    <div className="flex items-center justify-between text-[13px]">
                                        <span className="flex items-center gap-2 font-medium text-[#fafafa]">
                                            <span
                                                className={`font-['JetBrains_Mono',monospace] text-[11px] font-bold ${vec.codeColor}`}
                                            >
                                                {vec.code}
                                            </span>
                                            {vec.title}
                                        </span>
                                        <span className="font-['JetBrains_Mono',monospace] text-[12px] font-semibold text-[#fafafa] tabular-nums">
                                            {vec.pct}
                                        </span>
                                    </div>
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#18181b]">
                                        <div
                                            className={`h-full rounded-full ${vec.barColor}`}
                                            style={{ width: vec.pct }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-lg bg-[#0f0f12] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#a1a1aa]">
                            <strong className="font-semibold text-[#ef4444]">
                                82% of High vulnerabilities
                            </strong>{' '}
                            are concentrated in{' '}
                            <span className="text-[#fafafa]">Auth</span> and{' '}
                            <span className="text-[#fafafa]">API Gateway</span>{' '}
                            microservices.
                        </div>
                    </div>
                </div>

                {/* 3. Project Security Health Table */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-[#18181b] bg-[#09090b]">
                    <div className="flex flex-col justify-between gap-3 border-b border-[#18181b] p-5 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                Project Security Health
                            </h3>
                            <span className="rounded bg-[#18181b] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                {filteredProjects.length} Active
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="relative flex items-center">
                                <span className="material-symbols-outlined absolute left-3 text-[18px] text-[#52525b]">
                                    search
                                </span>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Filter projects or env..."
                                    className="w-52 rounded-lg bg-[#0f0f12] py-1.5 pr-3 pl-9 text-[12px] text-[#fafafa] placeholder-[#71717a] focus:outline-none sm:w-64"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={cycleEnvFilter}
                                className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-1.5 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[16px]">
                                    tune
                                </span>
                                <span>Filter: {envFilter}</span>
                            </button>
                        </div>
                    </div>

                    <div className="w-full overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="bg-[#0f0f12] text-[12px] font-medium text-[#a1a1aa] select-none">
                                    <th className="px-5 py-3">Project</th>
                                    <th className="px-4 py-3">Environment</th>
                                    <th className="px-4 py-3 text-right">
                                        Endpoints
                                    </th>
                                    <th className="min-w-[190px] px-5 py-3">
                                        Risk Distribution (H / M / L)
                                    </th>
                                    <th className="px-4 py-3 text-center">
                                        Score
                                    </th>
                                    <th className="px-4 py-3">Last Pentest</th>
                                    <th className="px-5 py-3 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#121215] text-[13px] text-[#fafafa]">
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
                                            <td className="px-5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#18181b] ${row.iconColor}`}
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            {row.icon}
                                                        </span>
                                                    </div>
                                                    <div className="flex min-w-0 flex-col">
                                                        <span className="truncate font-['Hanken_Grotesk',sans-serif] text-[14px] font-semibold text-[#fafafa] transition-colors group-hover:text-[#a78bfa]">
                                                            {row.name}
                                                        </span>
                                                        <span className="truncate font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a]">
                                                            {row.repo}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="inline-flex items-center gap-1.5 rounded bg-[#18181b] px-2.5 py-1 text-[12px] font-medium text-[#fafafa]">
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${row.envDot}`}
                                                    />
                                                    {row.env}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right font-['JetBrains_Mono',monospace] text-[13px] font-semibold text-[#fafafa] tabular-nums">
                                                {row.endpoints}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#121215]">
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
                                                    <div className="flex items-center gap-3 font-['JetBrains_Mono',monospace] text-[11px] tabular-nums">
                                                        <span
                                                            className={
                                                                row.high > 0
                                                                    ? 'font-semibold text-[#ef4444]'
                                                                    : 'text-[#a1a1aa]'
                                                            }
                                                        >
                                                            {row.high}H
                                                        </span>
                                                        <span className="text-[#71717a]">
                                                            {row.med}M
                                                        </span>
                                                        <span className="text-[#34d399]">
                                                            {row.low}L
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-bold tabular-nums ${row.scoreBadgeClass}`}
                                                >
                                                    {row.score}%
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-[12px] whitespace-nowrap text-[#a1a1aa]">
                                                {row.livePulse ? (
                                                    <span className="flex items-center gap-1.5 text-[#fafafa]">
                                                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#a78bfa]" />
                                                        {row.lastPentest}
                                                    </span>
                                                ) : (
                                                    row.lastPentest
                                                )}
                                            </td>
                                            <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                                <div className="inline-flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleQuickScan(
                                                                row.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded-md bg-[#18181b] px-2.5 py-1 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#a78bfa] hover:text-[#0a0012]"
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
                                                        className="rounded-md p-1.5 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                                        title="View Detailed Findings"
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">
                                                            visibility
                                                        </span>
                                                    </Link>
                                                    <Link
                                                        href="/report"
                                                        prefetch
                                                        className="rounded-md p-1.5 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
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
                                            className="px-5 py-8 text-center text-[#a1a1aa]"
                                        >
                                            No scoped projects match &ldquo;
                                            {searchQuery}&rdquo;.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer / Pagination */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#18181b] bg-[#0f0f12]/40 px-5 py-3.5 text-[12px] text-[#a1a1aa] sm:flex-row">
                        <span>
                            Showing {filteredProjects.length} of 18 active
                            infrastructure projects
                        </span>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((p) => Math.max(1, p - 1))
                                }
                                className={`rounded bg-[#121215] px-2.5 py-1 text-[#fafafa] transition-colors ${
                                    currentPage === 1
                                        ? 'cursor-not-allowed opacity-50'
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
                                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                                        currentPage === page
                                            ? 'bg-[#18181b] font-semibold text-[#a78bfa]'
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
                                        ? 'cursor-not-allowed opacity-50'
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