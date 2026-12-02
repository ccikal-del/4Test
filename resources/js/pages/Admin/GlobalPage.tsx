import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

interface AuditRow {
    id: string;
    name: string;
    scope: string;
    icon: string;
    high: number;
    med: number;
    low: number;
    status: 'Active' | 'Completed';
    statusStyle: 'green' | 'amber' | 'red';
    score: number;
    scoreColor: string;
    remediation: number;
}

const RANGES = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 90 Days',
    'Year to Date',
] as const;

const AUDIT_ROWS: AuditRow[] = [
    {
        id: 'a1',
        name: 'Internal App Security Review',
        scope: 'Scope: Core API & Microservices',
        icon: 'terminal',
        high: 12,
        med: 24,
        low: 48,
        status: 'Active',
        statusStyle: 'green',
        score: 76,
        scoreColor: 'text-amber-400',
        remediation: 30,
    },
    {
        id: 'a2',
        name: 'External Cloud Infrastructure',
        scope: 'Scope: AWS US-East Prod Cluster',
        icon: 'cloud',
        high: 19,
        med: 38,
        low: 72,
        status: 'Completed',
        statusStyle: 'amber',
        score: 86,
        scoreColor: 'text-[#ef4444]',
        remediation: 30,
    },
    {
        id: 'a3',
        name: 'Network Segregation Audit',
        scope: 'Scope: Zero-Trust Perimeter VLANs',
        icon: 'lan',
        high: 4,
        med: 18,
        low: 62,
        status: 'Completed',
        statusStyle: 'red',
        score: 40,
        scoreColor: 'text-[#34d399]',
        remediation: 30,
    },
    {
        id: 'a4',
        name: 'Customer Data Portal',
        scope: 'Scope: OAuth2 & SAML IdP Flows',
        icon: 'badge',
        high: 3,
        med: 11,
        low: 35,
        status: 'Active',
        statusStyle: 'green',
        score: 40,
        scoreColor: 'text-[#34d399]',
        remediation: 20,
    },
    {
        id: 'a5',
        name: 'API Endpoint Test',
        scope: 'Scope: REST / GraphQL Gateways',
        icon: 'code',
        high: 8,
        med: 22,
        low: 50,
        status: 'Completed',
        statusStyle: 'green',
        score: 55,
        scoreColor: 'text-amber-400',
        remediation: 30,
    },
];

export default function GlobalPage() {
    const [rangeIdx, setRangeIdx] = useState(1);
    const [filterText, setFilterText] = useState('');
    const [exporting, setExporting] = useState(false);

    const filteredRows = AUDIT_ROWS.filter((row) => {
        const q = filterText.toLowerCase().trim();
        return (
            !q ||
            row.name.toLowerCase().includes(q) ||
            row.scope.toLowerCase().includes(q)
        );
    });

    const handleExport = () => {
        setExporting(true);
        setTimeout(() => setExporting(false), 1500);
    };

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
                            SEC-ENG // SYNCED 4m AGO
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
                        onClick={() =>
                            setRangeIdx((idx) => (idx + 1) % RANGES.length)
                        }
                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <span className="material-symbols-outlined text-[16px] text-[#a78bfa]">
                            calendar_today
                        </span>
                        <span>{RANGES[rangeIdx]}</span>
                        <span className="material-symbols-outlined text-[16px] text-[#71717a]">
                            expand_more
                        </span>
                    </button>
                    <button
                        type="button"
                        onClick={handleExport}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <span className="material-symbols-outlined text-[16px]">
                            {exporting ? 'check' : 'file_download'}
                        </span>
                        <span className="hidden sm:inline">
                            {exporting ? 'Exported' : 'Export PDF'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Top Metrics & Chart Grid */}
            <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-12">
                {/* 3 Metrics Columns */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:col-span-6">
                    {/* Card 1: High Risks */}
                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b from-[#3b1111]/40 via-[#121215] to-[#121215] p-4 shadow-md">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-wider text-[#ef4444] uppercase">
                                High Risks
                            </span>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ef4444]/15 text-[#ef4444]">
                                <span className="material-symbols-outlined text-[16px]">
                                    local_fire_department
                                </span>
                            </div>
                        </div>
                        <div>
                            <div className="mb-1 text-3xl font-bold tracking-tight text-[#fafafa]">
                                85
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-medium text-[#ef4444]">
                                <span className="material-symbols-outlined text-[14px]">
                                    arrow_downward
                                </span>
                                <span>5%</span>
                                <span className="ml-1 font-normal text-[#71717a]">
                                    vs last month
                                </span>
                            </div>
                        </div>
                        <div className="mt-3 w-full pt-2">
                            <svg
                                className="h-11 w-full overflow-visible text-[#ef4444]"
                                fill="none"
                                preserveAspectRatio="none"
                                viewBox="0 0 100 32"
                            >
                                <path
                                    d="M0 24 C15 22, 22 28, 35 18 C48 8, 55 26, 70 12 C82 2, 90 14, 100 8"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M0 24 C15 22, 22 28, 35 18 C48 8, 55 26, 70 12 C82 2, 90 14, 100 8 L100 32 L0 32 Z"
                                    fill="currentColor"
                                    fillOpacity="0.08"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Card 2: Medium Risks */}
                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b from-[#2e1f08]/60 via-[#121215] to-[#121215] p-4 shadow-md">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                                Medium Risks
                            </span>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400">
                                <span className="material-symbols-outlined text-[16px]">
                                    shield
                                </span>
                            </div>
                        </div>
                        <div>
                            <div className="mb-1 text-3xl font-bold tracking-tight text-[#fafafa]">
                                150
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-medium text-amber-400">
                                <span className="material-symbols-outlined text-[14px]">
                                    arrow_upward
                                </span>
                                <span>2%</span>
                                <span className="ml-1 font-normal text-[#71717a]">
                                    vs last month
                                </span>
                            </div>
                        </div>
                        <div className="mt-3 w-full pt-2">
                            <svg
                                className="h-11 w-full overflow-visible text-amber-400"
                                fill="none"
                                preserveAspectRatio="none"
                                viewBox="0 0 100 32"
                            >
                                <path
                                    d="M0 20 C18 26, 30 14, 45 22 C60 30, 72 10, 85 16 C92 20, 96 15, 100 12"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M0 20 C18 26, 30 14, 45 22 C60 30, 72 10, 85 16 C92 20, 96 15, 100 12 L100 32 L0 32 Z"
                                    fill="currentColor"
                                    fillOpacity="0.08"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Card 3: Low Risks */}
                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b from-[#065f46]/40 via-[#121215] to-[#121215] p-4 shadow-md">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-wider text-[#34d399] uppercase">
                                Low Risks
                            </span>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#34d399]/15 text-[#34d399]">
                                <span className="material-symbols-outlined text-[16px]">
                                    lock_open
                                </span>
                            </div>
                        </div>
                        <div>
                            <div className="mb-1 text-3xl font-bold tracking-tight text-[#fafafa]">
                                310
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-medium text-[#34d399]">
                                <span className="material-symbols-outlined text-[14px]">
                                    arrow_downward
                                </span>
                                <span>10%</span>
                                <span className="ml-1 font-normal text-[#71717a]">
                                    vs last month
                                </span>
                            </div>
                        </div>
                        <div className="mt-3 w-full pt-2">
                            <svg
                                className="h-11 w-full overflow-visible text-[#34d399]"
                                fill="none"
                                preserveAspectRatio="none"
                                viewBox="0 0 100 32"
                            >
                                <path
                                    d="M0 18 C20 12, 35 24, 50 14 C65 4, 75 18, 88 10 C94 6, 97 12, 100 9"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M0 18 C20 12, 35 24, 50 14 C65 4, 75 18, 88 10 C94 6, 97 12, 100 9 L100 32 L0 32 Z"
                                    fill="currentColor"
                                    fillOpacity="0.08"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Right Side: Vulnerability Trend Over Time Card */}
                <div className="flex flex-col justify-between rounded-xl bg-[#121215] p-5 shadow-md xl:col-span-6">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-bold text-[#fafafa]">
                                Vulnerability Trend Over Time
                            </h2>
                            <p className="text-[11px] text-[#a1a1aa]">
                                Aggregate severity distribution across 6-month
                                window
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

                    <div className="relative flex h-44 w-full flex-col justify-end pt-3">
                        <svg
                            className="h-full w-full overflow-visible"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 540 140"
                        >
                            <line
                                stroke="#27272a"
                                strokeDasharray="3 3"
                                strokeWidth="1"
                                x1="30"
                                x2="530"
                                y1="15"
                                y2="15"
                            />
                            <line
                                stroke="#27272a"
                                strokeDasharray="3 3"
                                strokeWidth="1"
                                x1="30"
                                x2="530"
                                y1="50"
                                y2="50"
                            />
                            <line
                                stroke="#27272a"
                                strokeDasharray="3 3"
                                strokeWidth="1"
                                x1="30"
                                x2="530"
                                y1="85"
                                y2="85"
                            />
                            <line
                                stroke="#27272a"
                                strokeWidth="1"
                                x1="30"
                                x2="530"
                                y1="120"
                                y2="120"
                            />
                            <text
                                fill="#71717a"
                                fontFamily="Geist"
                                fontSize="9"
                                textAnchor="end"
                                x="20"
                                y="18"
                            >
                                20
                            </text>
                            <text
                                fill="#71717a"
                                fontFamily="Geist"
                                fontSize="9"
                                textAnchor="end"
                                x="20"
                                y="53"
                            >
                                15
                            </text>
                            <text
                                fill="#71717a"
                                fontFamily="Geist"
                                fontSize="9"
                                textAnchor="end"
                                x="20"
                                y="88"
                            >
                                10
                            </text>
                            <text
                                fill="#71717a"
                                fontFamily="Geist"
                                fontSize="9"
                                textAnchor="end"
                                x="20"
                                y="123"
                            >
                                0
                            </text>
                            <path
                                d="M 45 105 C 100 80, 160 55, 230 80 C 300 105, 360 40, 430 75 C 470 95, 500 70, 525 60"
                                stroke="#ef4444"
                                strokeLinecap="round"
                                strokeWidth="2.2"
                            />
                            <circle
                                cx="230"
                                cy="80"
                                fill="#ef4444"
                                r="3.5"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <circle
                                cx="430"
                                cy="75"
                                fill="#ef4444"
                                r="3.5"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <path
                                d="M 45 35 C 110 90, 160 30, 240 40 C 310 50, 360 110, 430 25 C 475 -2, 505 60, 525 78"
                                stroke="#a78bfa"
                                strokeLinecap="round"
                                strokeWidth="2.2"
                            />
                            <circle
                                cx="45"
                                cy="35"
                                fill="#a78bfa"
                                r="3.5"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <circle
                                cx="240"
                                cy="40"
                                fill="#a78bfa"
                                r="3.5"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <circle
                                cx="430"
                                cy="25"
                                fill="#a78bfa"
                                r="3.5"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <path
                                d="M 45 78 C 110 110, 160 100, 240 70 C 320 40, 360 105, 430 72 C 480 50, 500 85, 525 88"
                                stroke="#f59e0b"
                                strokeLinecap="round"
                                strokeWidth="2"
                            />
                            <circle
                                cx="240"
                                cy="70"
                                fill="#f59e0b"
                                r="3"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <circle
                                cx="430"
                                cy="72"
                                fill="#f59e0b"
                                r="3"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <path
                                d="M 45 110 C 110 95, 160 115, 240 92 C 320 70, 370 75, 430 95 C 475 110, 505 100, 525 105"
                                stroke="#34d399"
                                strokeLinecap="round"
                                strokeWidth="2"
                            />
                            <circle
                                cx="160"
                                cy="115"
                                fill="#34d399"
                                r="3"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                            <circle
                                cx="320"
                                cy="70"
                                fill="#34d399"
                                r="3"
                                stroke="#121215"
                                strokeWidth="2"
                            />
                        </svg>
                        <div className="mt-1 flex justify-between pr-1 pl-7 font-mono text-[11px] text-[#71717a]">
                            <span>Jan</span>
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                        </div>
                    </div>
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
                            href="/vulnerability"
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
                            {filteredRows.map((row) => (
                                <tr
                                    key={row.id}
                                    className="group rounded-lg transition-colors hover:bg-[#18181b]/60"
                                >
                                    <td className="px-3 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181b] text-[#a78bfa] transition-transform group-hover:scale-105">
                                                <span className="material-symbols-outlined text-[18px]">
                                                    {row.icon}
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
                                                {row.high}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded bg-[#2e1f08]/80 px-1.5 py-0.5 text-amber-400">
                                                <span className="material-symbols-outlined text-[12px]">
                                                    shield
                                                </span>
                                                {row.med}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded bg-[#065f46]/60 px-1.5 py-0.5 text-[#34d399]">
                                                <span className="material-symbols-outlined text-[12px]">
                                                    lock_open
                                                </span>
                                                {row.low}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        {row.statusStyle === 'green' && (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065f46]/60 px-2 py-0.5 text-[11px] font-medium text-[#34d399]">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                                {row.status}
                                            </span>
                                        )}
                                        {row.statusStyle === 'amber' && (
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
                                            className={`inline-block rounded bg-[#1e1e22] px-2.5 py-0.5 font-mono font-bold ${row.scoreColor}`}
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
                                                        width: `${row.remediation}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3 text-right">
                                        <Link
                                            href="/vulnerability"
                                            prefetch
                                            className="inline-flex rounded p-1 text-[#71717a] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">
                                                more_horiz
                                            </span>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-col items-center justify-between gap-3 pt-3 font-mono text-[11px] text-[#71717a] sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                        <span>
                            Continuous Threat Exposure (CTEM) active across 5
                            repositories
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span>
                            Average Risk Score:{' '}
                            <strong className="text-[#fafafa]">
                                59.4 / 100
                            </strong>
                        </span>
                        <span>
                            Remediation Velocity:{' '}
                            <strong className="text-[#34d399]">
                                +14% wk/wk
                            </strong>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

GlobalPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
