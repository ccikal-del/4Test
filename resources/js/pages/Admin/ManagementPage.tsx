import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type TargetType = 'web' | 'api';
type FilterChip = 'all' | 'prod' | 'staging' | 'qa' | 'high';

interface TargetItem {
    id: string;
    name: string;
    url: string;
    icon: string;
    iconBgClass: string;
    scopeType: string;
    env: 'Prod' | 'Staging' | 'QA' | 'Sandbox / Dev';
    cidr: string;
    high: number;
    med: number;
    low: number;
    lastAudited: string;
    state: 'ready' | 'scanning' | 'clean' | 'rescan';
    scanProgress?: number;
}

const INITIAL_TARGETS: TargetItem[] = [
    {
        id: 't1',
        name: 'Banking Core Gateway',
        url: 'https://api.banking-core.corp.local',
        icon: 'account_balance',
        iconBgClass: 'bg-[#18181b] text-[#a78bfa]',
        scopeType: 'API Endpoint',
        env: 'Prod',
        cidr: '10.240.4.18',
        high: 4,
        med: 8,
        low: 12,
        lastAudited: 'Today 10:45 AM',
        state: 'ready',
    },
    {
        id: 't2',
        name: 'SSO / OAuth Authority',
        url: 'https://sso.auth.corp.internal:9443',
        icon: 'passkey',
        iconBgClass: 'bg-[#18181b] text-[#a78bfa]',
        scopeType: 'Web & OAuth',
        env: 'Prod',
        cidr: '10.240.1.5',
        high: 1,
        med: 5,
        low: 14,
        lastAudited: 'Yesterday',
        state: 'ready',
    },
    {
        id: 't3',
        name: 'Payments Worker RPC',
        url: 'https://payments-worker.intranet.priv/rpc',
        icon: 'sync_alt',
        iconBgClass: 'bg-[#18181b] text-[#34d399]',
        scopeType: 'Microservice RPC',
        env: 'Prod',
        cidr: '10.240.9.112',
        high: 6,
        med: 11,
        low: 9,
        lastAudited: '4h ago',
        state: 'scanning',
        scanProgress: 64,
    },
    {
        id: 't4',
        name: 'KYC Verification Vault',
        url: 'https://kyc-vault.staging.corp.local',
        icon: 'folder_shared',
        iconBgClass: 'bg-[#18181b] text-[#a78bfa]',
        scopeType: 'Web Portal',
        env: 'Staging',
        cidr: '172.20.10.4',
        high: 0,
        med: 2,
        low: 8,
        lastAudited: '3d ago',
        state: 'clean',
    },
    {
        id: 't5',
        name: 'Merchant Webhook Ingress',
        url: 'https://merchant-webhook.qa.corp.internal',
        icon: 'webhook',
        iconBgClass: 'bg-[#18181b] text-[#a78bfa]',
        scopeType: 'REST API',
        env: 'QA',
        cidr: '192.168.40.22',
        high: 3,
        med: 12,
        low: 19,
        lastAudited: '5d ago',
        state: 'rescan',
    },
];

export default function ManagementPage() {
    const [targetType, setTargetType] = useState<TargetType>('web');
    const [targetName, setTargetName] = useState('Auth Service V2 API');
    const [targetFqdn, setTargetFqdn] = useState(
        'auth-internal.corp.local:8443/v2',
    );
    const [deploymentEnv, setDeploymentEnv] = useState<
        'Internal Prod' | 'Staging' | 'QA' | 'Sandbox / Dev'
    >('Internal Prod');
    const [targetPort, setTargetPort] = useState('8443');
    const [restrictedPath, setRestrictedPath] = useState('/v2/auth/*');
    const [formMessage, setFormMessage] = useState<string | null>(null);

    const [targets, setTargets] = useState<TargetItem[]>(INITIAL_TARGETS);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeChip, setActiveChip] = useState<FilterChip>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [batchRunning, setBatchRunning] = useState(false);

    const isRfc1918OrInternal = (host: string): boolean => {
        const lower = host.toLowerCase();
        return (
            lower.includes('.corp.internal') ||
            lower.includes('.corp.local') ||
            lower.includes('.intranet.priv') ||
            /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(lower)
        );
    };

    const allowlistValid = isRfc1918OrInternal(targetFqdn);

    const handleAddTarget = () => {
        if (!targetName.trim() || !targetFqdn.trim()) {
            setFormMessage(
                'Please specify both target name and internal FQDN.',
            );
            return;
        }
        if (!allowlistValid) {
            setFormMessage(
                'Rejected by Packet Governor: target must match RFC-1918 or *.corp.internal / *.corp.local.',
            );
            return;
        }

        const mappedEnv: TargetItem['env'] =
            deploymentEnv === 'Internal Prod' ? 'Prod' : deploymentEnv;

        const newItem: TargetItem = {
            id: `t-${Date.now()}`,
            name: targetName.trim(),
            url: `https://${targetFqdn.trim()}`,
            icon: targetType === 'api' ? 'api' : 'language',
            iconBgClass: 'bg-[#18181b] text-[#a78bfa]',
            scopeType: targetType === 'api' ? 'REST / GraphQL' : 'Web Portal',
            env: mappedEnv,
            cidr: '10.240.12.24',
            high: 0,
            med: 0,
            low: 0,
            lastAudited: 'Just verified',
            state: 'ready',
        };

        setTargets((prev) => [newItem, ...prev]);
        setFormMessage(
            `SYN/TLS handshake verified. "${newItem.name}" added to internal allowlist.`,
        );
        setTimeout(() => setFormMessage(null), 3500);
    };

    const handleRunTargetScan = (id: string) => {
        setTargets((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          state: 'scanning',
                          scanProgress: 18,
                          lastAudited: 'Just now',
                      }
                    : item,
            ),
        );
    };

    const handleBatchRun = () => {
        setBatchRunning(true);
        setTargets((prev) =>
            prev.map((item) =>
                item.state === 'ready' || item.state === 'rescan'
                    ? { ...item, state: 'scanning', scanProgress: 12 }
                    : item,
            ),
        );
        setTimeout(() => setBatchRunning(false), 1800);
    };

    const filteredTargets = targets.filter((item) => {
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.url.toLowerCase().includes(q) ||
            item.cidr.toLowerCase().includes(q) ||
            item.env.toLowerCase().includes(q);

        if (!matchesSearch) {
            return false;
        }
        if (activeChip === 'prod') {
            return item.env === 'Prod';
        }
        if (activeChip === 'staging') {
            return item.env === 'Staging';
        }
        if (activeChip === 'qa') {
            return item.env === 'QA';
        }
        if (activeChip === 'high') {
            return item.high > 0;
        }
        return true;
    });

    return (
        <div className="flex w-full flex-col">
            <Head title="Target Management" />
            <div className="flex flex-col gap-6 px-4 py-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                        <h1 className="font-['Hanken_Grotesk',sans-serif] text-[26px] leading-[32px] font-bold tracking-[-0.02em] text-[#fafafa]">
                            Target Scope Management
                        </h1>
                        <p className="mt-1 font-['Inter',sans-serif] text-[14px] text-[#a1a1aa]">
                            Manage verified internal target boundaries and
                            RFC-1918 allowlist controls.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                        <div className="flex items-center gap-2 rounded-lg bg-[#18181b] px-3 py-2 text-[12px] font-medium text-[#fafafa]">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#a78bfa]" />
                            <span>{23 + targets.length} In-Scope Hosts</span>
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2 text-[12px] font-medium text-[#34d399]">
                            <span className="material-symbols-outlined text-[16px]">
                                lock
                            </span>
                            <span>100% RFC-1918 Bound</span>
                        </div>
                    </div>
                </div>

                {/* 1. Compact Scope Policy Notice */}
                <section className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] border-l-2 border-l-[#a78bfa] bg-[#09090b] p-4 lg:flex-row lg:items-center">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined mt-0.5 text-[20px] text-[#a78bfa]">
                            gshield
                        </span>
                        <div className="text-[13px] leading-relaxed text-[#a1a1aa]">
                            <span className="font-semibold text-[#fafafa]">
                                Internal Scope Enforcement Active:
                            </span>{' '}
                            Only RFC-1918 subnets (
                            <span className="font-['JetBrains_Mono',monospace] text-[12px] text-[#fafafa]">
                                10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
                            </span>
                            ) and{' '}
                            <span className="font-['JetBrains_Mono',monospace] text-[12px] text-[#fafafa]">
                                *.corp.internal / *.corp.local
                            </span>{' '}
                            are permitted. External hosts are auto-dropped.
                        </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#0f0f12] px-3 py-1.5 text-[12px] lg:self-center">
                        <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                            verified
                        </span>
                        <span className="font-['JetBrains_Mono',monospace] text-[#fafafa]">
                            gw-ipsec-04.corp
                        </span>
                    </div>
                </section>

                {/* 2. Add Target Form */}
                <section className="flex flex-col gap-4 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                add_moderator
                            </span>
                            <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                Add New Target
                            </h2>
                        </div>

                        <div className="inline-flex self-start rounded-lg bg-[#0f0f12] p-1 sm:self-auto">
                            <button
                                type="button"
                                onClick={() => setTargetType('web')}
                                className={`flex cursor-pointer items-center gap-1.5 rounded px-3 py-1 text-[12px] font-medium transition-colors ${
                                    targetType === 'web'
                                        ? 'bg-[#18181b] text-[#a78bfa]'
                                        : 'text-[#a1a1aa] hover:text-[#fafafa]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[15px]">
                                    language
                                </span>
                                <span>Web Application</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setTargetType('api')}
                                className={`flex cursor-pointer items-center gap-1.5 rounded px-3 py-1 text-[12px] font-medium transition-colors ${
                                    targetType === 'api'
                                        ? 'bg-[#18181b] text-[#a78bfa]'
                                        : 'text-[#a1a1aa] hover:text-[#fafafa]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[15px]">
                                    api
                                </span>
                                <span>REST / GraphQL API</span>
                            </button>
                        </div>
                    </div>

                    <form
                        className="grid grid-cols-1 gap-4 md:grid-cols-12"
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleAddTarget();
                        }}
                    >
                        <div className="flex flex-col gap-1.5 md:col-span-4">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Target Name / Service
                            </label>
                            <input
                                type="text"
                                value={targetName}
                                onChange={(e) => setTargetName(e.target.value)}
                                placeholder="e.g., Core Banking RPC Node"
                                className="h-9 w-full rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 text-[13px] text-[#fafafa] transition-colors outline-none placeholder:text-[#52525b] focus:border-[#a78bfa]"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 md:col-span-5">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Internal URL or FQDN
                            </label>
                            <div className="flex items-stretch overflow-hidden rounded-lg border border-[#18181b] bg-[#0f0f12] focus-within:border-[#a78bfa]">
                                <span className="inline-flex items-center bg-[#18181b] px-2.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa] select-none">
                                    https://
                                </span>
                                <input
                                    type="text"
                                    value={targetFqdn}
                                    onChange={(e) =>
                                        setTargetFqdn(e.target.value)
                                    }
                                    placeholder="10.240.x.x or hostname.corp.internal"
                                    className="h-9 w-full bg-transparent px-3 font-['JetBrains_Mono',monospace] text-[13px] text-[#fafafa] outline-none placeholder:text-[#52525b]"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 md:col-span-3">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Environment
                            </label>
                            <div className="relative flex items-center">
                                <select
                                    value={deploymentEnv}
                                    onChange={(e) =>
                                        setDeploymentEnv(
                                            e.target
                                                .value as typeof deploymentEnv,
                                        )
                                    }
                                    className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 text-[13px] text-[#fafafa] transition-colors outline-none focus:border-[#a78bfa]"
                                >
                                    <option value="Internal Prod">
                                        Internal Prod
                                    </option>
                                    <option value="Staging">Staging</option>
                                    <option value="QA">QA</option>
                                    <option value="Sandbox / Dev">
                                        Sandbox / Dev
                                    </option>
                                </select>
                                <span className="material-symbols-outlined pointer-events-none absolute right-2.5 text-[18px] text-[#a1a1aa]">
                                    expand_more
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 md:col-span-2">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Port
                            </label>
                            <input
                                type="text"
                                value={targetPort}
                                onChange={(e) => setTargetPort(e.target.value)}
                                className="h-9 w-full rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 font-['JetBrains_Mono',monospace] text-[13px] text-[#fafafa] outline-none focus:border-[#a78bfa]"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 md:col-span-4">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Path Constraint
                            </label>
                            <input
                                type="text"
                                value={restrictedPath}
                                onChange={(e) =>
                                    setRestrictedPath(e.target.value)
                                }
                                placeholder="/api/v1/*"
                                className="h-9 w-full rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 font-['JetBrains_Mono',monospace] text-[13px] text-[#fafafa] outline-none focus:border-[#a78bfa]"
                            />
                        </div>

                        <div className="flex items-end md:col-span-6">
                            <div className="flex h-9 w-full items-center justify-between rounded-lg border border-[#18181b] bg-[#0f0f12] px-3">
                                <div className="flex items-center gap-2 text-[12px]">
                                    <span
                                        className={`material-symbols-outlined text-[17px] ${
                                            allowlistValid
                                                ? 'text-[#34d399]'
                                                : 'text-[#ef4444]'
                                        }`}
                                    >
                                        {allowlistValid ? 'verified' : 'block'}
                                    </span>
                                    <span className="font-medium text-[#fafafa]">
                                        {allowlistValid
                                            ? 'Allowlist Verified'
                                            : 'Scope Blocked'}
                                    </span>
                                    <span className="hidden text-[#71717a] sm:inline">
                                        {allowlistValid
                                            ? '• Subnet 10.240.12.0/24'
                                            : '• External FQDN Rejected'}
                                    </span>
                                </div>
                                <span
                                    className={`rounded px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold uppercase ${
                                        allowlistValid
                                            ? 'bg-[#18181b] text-[#34d399]'
                                            : 'bg-[#3b1111] text-[#ef4444]'
                                    }`}
                                >
                                    {allowlistValid
                                        ? 'RFC-1918 Valid'
                                        : 'Out of Scope'}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#18181b] pt-3 md:col-span-12">
                            <span className="flex items-center gap-1.5 text-[12px] text-[#a1a1aa]">
                                <span className="material-symbols-outlined text-[16px] text-[#71717a]">
                                    info
                                </span>
                                {formMessage ??
                                    'Performs non-intrusive SYN/TLS handshakes within internal boundaries.'}
                            </span>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setFormMessage(
                                            'OpenAPI v3.1 spec parser ready — 14 internal endpoints detected.',
                                        )
                                    }
                                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3.5 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                                >
                                    <span className="material-symbols-outlined text-[17px] text-[#34d399]">
                                        file_upload
                                    </span>
                                    <span>Import OpenAPI</span>
                                </button>
                                <button
                                    type="submit"
                                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#7c3aed] px-4 text-[13px] font-semibold text-[#0a0012] transition-colors hover:bg-[#a78bfa]"
                                >
                                    <span className="material-symbols-outlined text-[17px]">
                                        rule
                                    </span>
                                    <span>Verify &amp; Add Target</span>
                                </button>
                            </div>
                        </div>
                    </form>
                </section>

                {/* 3. Filter & Targets Table */}
                <section className="flex flex-col overflow-hidden rounded-xl border border-[#18181b] bg-[#09090b]">
                    {/* Table Toolbar */}
                    <div className="flex flex-col gap-3 border-b border-[#18181b] p-5">
                        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                            <div className="flex items-center gap-2.5">
                                <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold text-[#fafafa]">
                                    Targets List
                                </h3>
                                <span className="rounded bg-[#18181b] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                    {filteredTargets.length} /{' '}
                                    {23 + targets.length} Scopes
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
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
                                        placeholder="Search hostname, CIDR, env..."
                                        className="h-9 w-56 rounded-lg border border-[#18181b] bg-[#0f0f12] pr-3 pl-9 text-[12px] text-[#fafafa] outline-none placeholder:text-[#71717a] focus:border-[#a78bfa] sm:w-64"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setActiveChip('all')}
                                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                                >
                                    <span className="material-symbols-outlined text-[16px] text-[#a1a1aa]">
                                        tune
                                    </span>
                                    <span>Reset</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={handleBatchRun}
                                    className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#34d399] px-3.5 text-[12px] font-semibold text-[#001a12] transition-colors hover:bg-[#065f46] hover:text-[#fafafa]"
                                >
                                    <span
                                        className={`material-symbols-outlined text-[16px] ${
                                            batchRunning ? 'animate-spin' : ''
                                        }`}
                                    >
                                        {batchRunning ? 'refresh' : 'bolt'}
                                    </span>
                                    <span>
                                        {batchRunning
                                            ? 'Dispatching...'
                                            : 'Batch Run Pentest'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Filter Chips */}
                        <div className="flex flex-wrap items-center gap-2">
                            {(
                                [
                                    {
                                        key: 'all',
                                        label: 'All Targets',
                                        count: 23 + targets.length,
                                    },
                                    {
                                        key: 'prod',
                                        label: 'Production',
                                        count: targets.filter(
                                            (t) => t.env === 'Prod',
                                        ).length,
                                    },
                                    {
                                        key: 'staging',
                                        label: 'Staging',
                                        count: targets.filter(
                                            (t) => t.env === 'Staging',
                                        ).length,
                                    },
                                    {
                                        key: 'qa',
                                        label: 'QA',
                                        count: targets.filter(
                                            (t) => t.env === 'QA',
                                        ).length,
                                    },
                                ] as const
                            ).map((chip) => (
                                <button
                                    key={chip.key}
                                    type="button"
                                    onClick={() => setActiveChip(chip.key)}
                                    className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                                        activeChip === chip.key
                                            ? 'bg-[#a78bfa] text-[#0a0012]'
                                            : 'bg-[#0f0f12] text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'
                                    }`}
                                >
                                    <span>{chip.label}</span>
                                    <span
                                        className={`rounded-full px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] ${
                                            activeChip === chip.key
                                                ? 'bg-[#09090b]/20 text-[#0a0012]'
                                                : 'bg-[#18181b] text-[#a1a1aa]'
                                        }`}
                                    >
                                        {chip.count}
                                    </span>
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={() => setActiveChip('high')}
                                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                                    activeChip === 'high'
                                        ? 'bg-[#ef4444] text-[#1a0000]'
                                        : 'bg-[#3b1111] text-[#ef4444] hover:bg-[#3b1111]/80'
                                }`}
                            >
                                <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                        activeChip === 'high'
                                            ? 'bg-[#1a0000]'
                                            : 'bg-[#ef4444]'
                                    }`}
                                />
                                <span>Has High Findings</span>
                                <span className="rounded-full bg-[#09090b] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#ef4444]">
                                    {targets.filter((t) => t.high > 0).length}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="bg-[#0f0f12] text-[12px] font-medium text-[#a1a1aa] select-none">
                                    <th className="px-5 py-3">Target</th>
                                    <th className="px-4 py-3">Scope Type</th>
                                    <th className="px-4 py-3">Env</th>
                                    <th className="px-4 py-3">CIDR</th>
                                    <th className="px-4 py-3">Findings</th>
                                    <th className="px-4 py-3">Last Audited</th>
                                    <th className="px-4 py-3">State</th>
                                    <th className="px-5 py-3 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#121215] text-[13px] text-[#fafafa]">
                                {filteredTargets.map((item) => (
                                    <tr
                                        key={item.id}
                                        className={`group transition-colors hover:bg-[#0f0f12]/60 ${
                                            item.state === 'scanning'
                                                ? 'bg-[#0f0f12]/30'
                                                : ''
                                        }`}
                                    >
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBgClass}`}
                                                >
                                                    <span className="material-symbols-outlined text-[17px]">
                                                        {item.icon}
                                                    </span>
                                                </div>
                                                <div className="flex min-w-0 flex-col">
                                                    <span className="truncate font-['Hanken_Grotesk',sans-serif] text-[14px] font-semibold text-[#fafafa]">
                                                        {item.name}
                                                    </span>
                                                    <span className="truncate font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a]">
                                                        {item.url}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap text-[#a1a1aa]">
                                            {item.scopeType}
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <span
                                                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                                                    item.env === 'Prod'
                                                        ? 'bg-[#18181b] text-[#a78bfa]'
                                                        : 'bg-[#121215] text-[#a1a1aa]'
                                                }`}
                                            >
                                                {item.env}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono',monospace] text-[12px] text-[#fafafa]">
                                                <span className="material-symbols-outlined text-[14px] text-[#34d399]">
                                                    lock
                                                </span>
                                                {item.cidr}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <div className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[12px] tabular-nums">
                                                <span
                                                    className={
                                                        item.high > 0
                                                            ? 'font-semibold text-[#ef4444]'
                                                            : 'text-[#52525b]'
                                                    }
                                                >
                                                    {item.high}H
                                                </span>
                                                <span className="text-[#a1a1aa]">
                                                    {item.med}M
                                                </span>
                                                <span className="text-[#71717a]">
                                                    {item.low}L
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 text-[12px] whitespace-nowrap text-[#a1a1aa]">
                                            {item.lastAudited}
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            {item.state === 'ready' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121215] px-2.5 py-0.5 text-[11px] font-medium text-[#fafafa]">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-[#71717a]" />
                                                    Ready
                                                </span>
                                            )}
                                            {item.state === 'scanning' && (
                                                <div className="flex items-center gap-2">
                                                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#a78bfa]" />
                                                    <div className="flex flex-col gap-1">
                                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                                            Scanning{' '}
                                                            {item.scanProgress ??
                                                                64}
                                                            %
                                                        </span>
                                                        <div className="h-1 w-16 overflow-hidden rounded-full bg-[#18181b]">
                                                            <div
                                                                className="h-full rounded-full bg-[#a78bfa]"
                                                                style={{
                                                                    width: `${item.scanProgress ?? 64}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {item.state === 'clean' && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-[#18181b] px-2.5 py-0.5 text-[11px] font-medium text-[#34d399]">
                                                    <span className="material-symbols-outlined text-[13px]">
                                                        check_circle
                                                    </span>
                                                    Clean
                                                </span>
                                            )}
                                            {item.state === 'rescan' && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-[#3b1111] px-2.5 py-0.5 text-[11px] font-medium text-[#ef4444]">
                                                    <span className="material-symbols-outlined text-[13px]">
                                                        replay
                                                    </span>
                                                    Needs Re-scan
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                            <div className="inline-flex items-center gap-1.5">
                                                {item.state === 'scanning' ? (
                                                    <Link
                                                        href="/scan"
                                                        prefetch
                                                        className="inline-flex h-7 items-center gap-1 rounded-md bg-[#18181b] px-2.5 text-[12px] font-medium text-[#a78bfa] transition-colors hover:bg-[#121215]"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">
                                                            radar
                                                        </span>
                                                        <span>Progress</span>
                                                    </Link>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRunTargetScan(
                                                                item.id,
                                                            )
                                                        }
                                                        className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md bg-[#7c3aed] px-2.5 text-[12px] font-semibold text-[#0a0012] transition-colors hover:bg-[#a78bfa]"
                                                    >
                                                        <span className="material-symbols-outlined text-[14px]">
                                                            bolt
                                                        </span>
                                                        <span>Run Scan</span>
                                                    </button>
                                                )}
                                                <Link
                                                    href="/scan"
                                                    prefetch
                                                    className="rounded-md p-1 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                                    title="Target Configuration"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        more_vert
                                                    </span>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredTargets.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={8}
                                            className="px-5 py-8 text-center text-[#a1a1aa]"
                                        >
                                            No targets match your filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer / Pagination */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#18181b] bg-[#0f0f12]/40 px-5 py-3 text-[12px] text-[#a1a1aa] sm:flex-row">
                        <span>
                            Showing {filteredTargets.length} of{' '}
                            {23 + targets.length} targets • VPC: vpc-08a9f24c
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
                                Prev
                            </button>
                            {[1, 2, 3].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setCurrentPage(p)}
                                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                                        currentPage === p
                                            ? 'bg-[#18181b] font-semibold text-[#a78bfa]'
                                            : 'text-[#fafafa] hover:bg-[#121215]'
                                    }`}
                                >
                                    {p}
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
                </section>
            </div>
        </div>
    );
}

ManagementPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;