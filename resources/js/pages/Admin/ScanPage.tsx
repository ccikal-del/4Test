import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type ProfileId = 'quick' | 'api' | 'deep';
type QueueFilter = 'all' | 'running' | 'queued' | 'completed';

interface TargetAssetOption {
    id: string;
    url: string;
    meta: string;
}

interface OwaspModule {
    id: string;
    title: string;
    desc: string;
    code: string;
    badgeClass: string;
    checked: boolean;
}

interface ScanTask {
    id: string;
    status: 'running' | 'paused' | 'completed' | 'queued';
    title: string;
    target: string;
    worker?: string;
    elapsed?: string;
    remaining?: string;
    progress?: number;
    stage?: string;
    requests?: string;
    high?: number;
    med?: number;
    low?: number;
    activeThread?: string;
    duration?: string;
    completedAgo?: string;
    scheduledAt?: string;
    findingsTotal?: number;
    note?: string;
    urgent?: boolean;
}

const TARGET_ASSETS: TargetAssetOption[] = [
    {
        id: 'asset-1',
        url: 'https://api.banking-core.corp.local',
        meta: 'Internal Prod • IP: 10.240.4.18 • Port 443 (mTLS)',
    },
    {
        id: 'asset-2',
        url: 'https://sso.auth.corp.internal:9443',
        meta: 'Internal Prod • IP: 10.240.1.5 • Port 9443 (OIDC)',
    },
    {
        id: 'asset-3',
        url: 'https://payments-worker.intranet.priv/rpc',
        meta: 'Internal Prod • IP: 10.240.9.112 • Port 8443 (gRPC)',
    },
    {
        id: 'asset-4',
        url: 'https://kyc-vault.staging.corp.local',
        meta: 'Staging • IP: 172.20.10.4 • Port 443 (HTTPS)',
    },
];

const INITIAL_MODULES: OwaspModule[] = [
    {
        id: 'a01',
        title: 'Broken Access Control',
        desc: 'BOLA / IDOR vertical & horizontal privilege test suites',
        code: 'A01:2021',
        badgeClass: 'bg-[#3b1111] text-[#ef4444]',
        checked: true,
    },
    {
        id: 'a03',
        title: 'Injection',
        desc: 'SQLi, NoSQLi, Command Injection, and LDAP fuzzing vectors',
        code: 'A03:2021',
        badgeClass: 'bg-[#3b1111] text-[#ef4444]',
        checked: true,
    },
    {
        id: 'a05',
        title: 'Security Misconfiguration',
        desc: 'Default credentials, verbose debug stack traces, open CORS',
        code: 'A05:2021',
        badgeClass: 'bg-[#27272a] text-[#a1a1aa]',
        checked: true,
    },
    {
        id: 'a02',
        title: 'Cryptographic Failures',
        desc: 'Weak TLS 1.0/1.1 ciphers, cleartext API tokens, broken hashing',
        code: 'A02:2021',
        badgeClass: 'bg-[#27272a] text-[#a1a1aa]',
        checked: true,
    },
    {
        id: 'a06',
        title: 'Vulnerable & Outdated Components',
        desc: 'Real-time CVE database match & upstream dependency audit 2024',
        code: 'A06:2021',
        badgeClass: 'bg-[#ede9fe] text-[#2e1065]',
        checked: true,
    },
    {
        id: 'a10',
        title: 'Server-Side Request Forgery (SSRF)',
        desc: 'Intrusive internal metadata probe (AWS/GCP/Azure link-local)',
        code: 'A10:2021 (OFF)',
        badgeClass: 'bg-[#18181b] text-[#52525b]',
        checked: false,
    },
];

const INITIAL_SCANS: ScanTask[] = [
    {
        id: 'SC-9042',
        status: 'running',
        title: 'API Security Audit on Banking-Core API',
        target: 'Target: https://api.banking-core.corp.local (10.240.4.18)',
        worker: 'Worker Node #04',
        elapsed: '22m 14s',
        remaining: '~08m 10s',
        progress: 68,
        stage: 'Stage: Parameter Injection & BOLA Checks',
        requests: '8,412 / 12,300 requests',
        high: 2,
        med: 5,
        low: 9,
        activeThread: 'Active thread: BOLA test on /v2/transfers',
    },
    {
        id: 'SC-9041',
        status: 'completed',
        title: 'Quick OWASP Top 10 on SSO Auth Cluster',
        target: 'Target: https://sso.corp.local/oauth/v2 (10.240.2.14)',
        duration: 'Duration: 14m 32s',
        findingsTotal: 20,
        high: 1,
        med: 5,
        low: 14,
        note: '100% heuristics verified • 0 false positives reported',
    },
    {
        id: 'SC-9040',
        status: 'completed',
        title: 'Full Deep Attack on Payments Settlement Bus',
        target: 'Target: https://settlement-engine.banking-core.corp.local (10.240.12.80)',
        completedAgo: 'Completed 4h ago',
        findingsTotal: 26,
        high: 6,
        med: 11,
        low: 9,
        note: 'Immediate patching recommended',
        urgent: true,
    },
    {
        id: 'SC-9039',
        status: 'queued',
        title: 'Scheduled Nightly Regression Scan on KYC Vault',
        target: 'Target: KYC Documents Vault Staging • Profile: Quick OWASP',
        scheduledAt: 'Scheduled: 02:00 AM UTC',
        note: 'Awaiting nightly quiet maintenance window (02:00 - 05:00 UTC)',
    },
];

export default function ScanPage() {
    const [selectedAssetId, setSelectedAssetId] = useState(TARGET_ASSETS[0].id);
    const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState<ProfileId>('quick');
    const [rateLimit, setRateLimit] = useState(50);
    const [modules, setModules] = useState<OwaspModule[]>(INITIAL_MODULES);
    const [launchState, setLaunchState] = useState<
        'idle' | 'dispatching' | 'dispatched'
    >('idle');
    const [savedNotice, setSavedNotice] = useState(false);

    const [scans, setScans] = useState<ScanTask[]>(INITIAL_SCANS);
    const [queueFilter, setQueueFilter] = useState<QueueFilter>('all');
    const [queueSearch, setQueueSearch] = useState('');
    const [openLogsScanId, setOpenLogsScanId] = useState<string | null>(null);

    const activeAsset =
        TARGET_ASSETS.find((a) => a.id === selectedAssetId) ?? TARGET_ASSETS[0];

    const toggleModule = (id: string) => {
        setModules((prev) =>
            prev.map((m) => (m.id === id ? { ...m, checked: !m.checked } : m)),
        );
    };

    const selectAllModules = () => {
        setModules((prev) => prev.map((m) => ({ ...m, checked: true })));
    };

    const resetModules = () => {
        setModules(INITIAL_MODULES);
    };

    const handleLaunchScan = () => {
        if (launchState !== 'idle') {
            return;
        }
        setLaunchState('dispatching');
        const profileTitle =
            selectedProfile === 'quick'
                ? 'Quick OWASP Top 10'
                : selectedProfile === 'api'
                  ? 'API Security Audit'
                  : 'Full Deep Attack Simulation';

        setTimeout(() => {
            const nextId = `SC-${9043 + scans.length - INITIAL_SCANS.length}`;
            const newScan: ScanTask = {
                id: nextId,
                status: 'running',
                title: `${profileTitle} on ${activeAsset.url.replace('https://', '')}`,
                target: `Target: ${activeAsset.url} (${rateLimit} req/s)`,
                worker: 'Worker Node #07',
                elapsed: '00m 03s',
                remaining:
                    selectedProfile === 'quick'
                        ? '~15m 00s'
                        : selectedProfile === 'api'
                          ? '~45m 00s'
                          : '~3h 30m',
                progress: 6,
                stage: 'Stage: Perimeter SYN/TLS Handshake & Discovery',
                requests: '412 / 8,500 requests',
                high: 0,
                med: 0,
                low: 1,
                activeThread: `Active thread: Probing ${activeAsset.url}`,
            };

            setScans((prev) => [newScan, ...prev]);
            setLaunchState('dispatched');
            setTimeout(() => {
                setLaunchState('idle');
            }, 2000);
        }, 1200);
    };

    const handleTogglePause = (id: string) => {
        setScans((prev) =>
            prev.map((s) =>
                s.id === id
                    ? {
                          ...s,
                          status: s.status === 'running' ? 'paused' : 'running',
                      }
                    : s,
            ),
        );
    };

    const handleAbortScan = (id: string) => {
        setScans((prev) => prev.filter((s) => s.id !== id));
    };

    const filteredScans = scans.filter((scan) => {
        const matchesTab =
            queueFilter === 'all' ||
            (queueFilter === 'running' &&
                (scan.status === 'running' || scan.status === 'paused')) ||
            scan.status === queueFilter;
        const q = queueSearch.toLowerCase().trim();
        const matchesSearch =
            !q ||
            scan.id.toLowerCase().includes(q) ||
            scan.title.toLowerCase().includes(q) ||
            scan.target.toLowerCase().includes(q);
        return matchesTab && matchesSearch;
    });

    return (
        <div className="flex w-full flex-col">
            <Head title="Scan Center" />

            {/* Top Command Banner */}
            <div className="w-full bg-[#0f0f12] px-4 py-3 lg:px-8">
                <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-center">
                    <div className="flex flex-col">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-[#ede9fe] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-wider text-[#2e1065] uppercase">
                                Module 03
                            </span>
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#52525b]">
                                • Execution Engine active
                            </span>
                            <span className="ml-2 flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#34d399]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#34d399]" />
                                Node pool: 12 instances standby
                            </span>
                        </div>
                        <h1 className="mt-1 font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-semibold tracking-[-0.015em] text-[#fafafa]">
                            Scan Center &amp; Attack Execution Profiles
                        </h1>
                        <p className="text-[12px] leading-[16px] text-[#a1a1aa]">
                            Configure payload depths, rate limits, and OWASP
                            checklist rules against target assets
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 rounded-lg bg-[#09090b] px-3 py-1.5 shadow-sm">
                            <span className="material-symbols-outlined text-[18px] text-[#065f46]">
                                verified_user
                            </span>
                            <div className="flex flex-col">
                                <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa] uppercase">
                                    Egress IP Anchor
                                </span>
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                    10.240.8.102 (NAT-SEC-01)
                                </span>
                            </div>
                        </div>
                        <Link
                            href="/vulnerability"
                            prefetch
                            className="flex items-center gap-1.5 rounded bg-[#121215] px-3 py-2 text-[12px] leading-[16px] font-medium text-[#fafafa] transition-colors hover:bg-[#18181b]"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                history
                            </span>
                            <span>Execution Ledger</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Workspace Two-Column Engine Layout */}
            <div className="w-full px-4 py-4 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[48fr_52fr]">
                    {/* LEFT COLUMN: Attack Configuration (48%) */}
                    <div className="flex flex-col gap-4">
                        <div className="overflow-hidden rounded-xl bg-[#09090b] shadow-sm">
                            <div className="flex items-center justify-between bg-[#0f0f12] px-6 py-3">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                        tune
                                    </span>
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                        Configure New Internal Pentest
                                    </span>
                                </div>
                                <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                    Session ID #CFG-8819
                                </span>
                            </div>

                            <div className="flex flex-col gap-4 p-6">
                                {/* Target Selection */}
                                <div className="relative flex flex-col gap-1.5">
                                    <label className="flex items-center justify-between font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-wider text-[#52525b] uppercase">
                                        <span>Target Internal Asset</span>
                                        <span className="flex items-center gap-1 text-[#34d399] lowercase">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                            network reachable
                                        </span>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setAssetDropdownOpen((v) => !v)
                                        }
                                        className="flex w-full cursor-pointer items-center justify-between rounded-lg bg-[#0f0f12] p-2 text-left transition-colors hover:bg-[#121215]"
                                    >
                                        <div className="flex min-w-0 items-center gap-2">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#ede9fe] text-[#2e1065]">
                                                <span className="material-symbols-outlined text-[20px]">
                                                    lan
                                                </span>
                                            </div>
                                            <div className="flex min-w-0 flex-col">
                                                <span className="truncate text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                    {activeAsset.url}
                                                </span>
                                                <span className="truncate font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    {activeAsset.meta}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1.5 pl-2">
                                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#fafafa]">
                                                VPC-LOCKED
                                            </span>
                                            <span className="material-symbols-outlined text-[20px] text-[#52525b]">
                                                unfold_more
                                            </span>
                                        </div>
                                    </button>

                                    {assetDropdownOpen && (
                                        <div className="absolute top-full right-0 left-0 z-20 mt-1 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                            {TARGET_ASSETS.map((asset) => (
                                                <button
                                                    key={asset.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedAssetId(
                                                            asset.id,
                                                        );
                                                        setAssetDropdownOpen(
                                                            false,
                                                        );
                                                    }}
                                                    className={`flex w-full cursor-pointer flex-col rounded-lg px-3 py-2 text-left transition-colors ${
                                                        asset.id ===
                                                        selectedAssetId
                                                            ? 'bg-[#7c3aed]/20 text-[#a78bfa]'
                                                            : 'text-[#fafafa] hover:bg-[#18181b]'
                                                    }`}
                                                >
                                                    <span className="text-[13px] font-semibold">
                                                        {asset.url}
                                                    </span>
                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                        {asset.meta}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Scan Profile Selection Cards */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <label className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-wider text-[#52525b] uppercase">
                                            Execution Attack Profile
                                        </label>
                                        <Link
                                            href="/management"
                                            prefetch
                                            className="text-[11px] leading-[14px] font-medium text-[#a78bfa] hover:underline"
                                        >
                                            Import Spec
                                        </Link>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        {(
                                            [
                                                {
                                                    id: 'quick',
                                                    title: 'Quick OWASP Top 10',
                                                    badge: 'RECOMMENDED',
                                                    badgeClass:
                                                        'bg-[#a78bfa] text-[#0a0012]',
                                                    icon: 'bolt',
                                                    iconBoxClass:
                                                        'bg-[#7c3aed] text-[#0a0012]',
                                                    desc: 'Non-intrusive surface check with light heuristic payload injections across headers & endpoints.',
                                                    est: 'Est. 15 mins',
                                                    rate: 'Low Payload Mutation Rate',
                                                },
                                                {
                                                    id: 'api',
                                                    title: 'API Security Audit',
                                                    icon: 'api',
                                                    iconBoxClass:
                                                        'bg-[#121215] text-[#34d399]',
                                                    desc: 'JWT key-confusion, BOLA/BFLA authorization probes, rate-limit testing, parameter pollution.',
                                                    est: 'Est. 45 mins',
                                                    rate: 'Stateful Auth Fuzzing',
                                                },
                                                {
                                                    id: 'deep',
                                                    title: 'Full Deep Attack Simulation',
                                                    badge: 'AGGRESSIVE',
                                                    badgeClass:
                                                        'bg-[#3b1111] text-[#ef4444]',
                                                    icon: 'crisis_alert',
                                                    iconBoxClass:
                                                        'bg-[#3b1111] text-[#ef4444]',
                                                    desc: 'Full blind SQLi payloads, recursive directory brute-forcing, race condition fuzzing, auth bypass.',
                                                    est: 'Est. 3.5 hrs',
                                                    rate: 'Heavy Traffic Generation',
                                                },
                                            ] as const
                                        ).map((prof) => {
                                            const active =
                                                selectedProfile === prof.id;
                                            return (
                                                <button
                                                    key={prof.id}
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedProfile(
                                                            prof.id,
                                                        )
                                                    }
                                                    className={`relative w-full cursor-pointer rounded-xl p-3 text-left transition-all ${
                                                        active
                                                            ? 'bg-[#0f0f12] shadow-sm ring-2 ring-[#a78bfa]'
                                                            : 'bg-[#09090b] hover:bg-[#0f0f12]'
                                                    }`}
                                                >
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="flex items-start gap-2">
                                                            <div
                                                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${prof.iconBoxClass}`}
                                                            >
                                                                <span className="material-symbols-outlined text-[20px]">
                                                                    {prof.icon}
                                                                </span>
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[15px] leading-[22px] font-semibold text-[#fafafa]">
                                                                        {
                                                                            prof.title
                                                                        }
                                                                    </span>
                                                                    {'badge' in
                                                                        prof &&
                                                                        prof.badge && (
                                                                            <span
                                                                                className={`rounded px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-bold ${prof.badgeClass}`}
                                                                            >
                                                                                {
                                                                                    prof.badge
                                                                                }
                                                                            </span>
                                                                        )}
                                                                </div>
                                                                <p className="mt-0.5 text-[12px] leading-[16px] text-[#a1a1aa]">
                                                                    {prof.desc}
                                                                </p>
                                                                <div className="mt-2 flex items-center gap-3">
                                                                    <span className="flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#fafafa]">
                                                                        <span className="material-symbols-outlined text-[15px] text-[#34d399]">
                                                                            timer
                                                                        </span>
                                                                        {
                                                                            prof.est
                                                                        }
                                                                    </span>
                                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                                        •
                                                                    </span>
                                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                                        {
                                                                            prof.rate
                                                                        }
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-sm ${
                                                                active
                                                                    ? 'bg-[#a78bfa] text-[#0a0012]'
                                                                    : 'bg-[#121215] text-transparent'
                                                            }`}
                                                        >
                                                            <span className="material-symbols-outlined text-[16px] font-bold">
                                                                check
                                                            </span>
                                                        </div>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Rate Limit & Concurrency Sliders */}
                                <div className="flex flex-col gap-3 rounded-xl bg-[#0f0f12] p-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                                speed
                                            </span>
                                            <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                                Throttling &amp; Concurrency
                                            </span>
                                        </div>
                                        <span className="rounded bg-[#09090b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] shadow-sm">
                                            Worker Nodes: 8 Threads
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] leading-[16px] font-semibold text-[#fafafa]">
                                                Request Rate Limit
                                            </span>
                                            <span className="font-['JetBrains_Mono',monospace] text-[13px] leading-[18px] font-bold text-[#a78bfa]">
                                                {rateLimit} req/sec
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            min={5}
                                            max={200}
                                            step={5}
                                            value={rateLimit}
                                            onChange={(e) =>
                                                setRateLimit(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#121215] accent-[#a78bfa]"
                                        />
                                        <div className="flex items-center justify-between font-['JetBrains_Mono',monospace] text-[10px] text-[#52525b]">
                                            <span>5 req/s (Stealth)</span>
                                            <span>50 req/s (Standard)</span>
                                            <span>200 req/s (Stress)</span>
                                        </div>

                                        <div className="flex items-start gap-2 rounded-lg bg-[#09090b] p-2.5 shadow-sm">
                                            <span
                                                className={`material-symbols-outlined mt-0.5 text-[18px] ${
                                                    rateLimit <= 100
                                                        ? 'text-[#34d399]'
                                                        : 'text-[#ef4444]'
                                                }`}
                                            >
                                                {rateLimit <= 100
                                                    ? 'verified'
                                                    : 'warning'}
                                            </span>
                                            <p className="text-[12px] leading-[16px] text-[#fafafa]">
                                                <span
                                                    className={`font-semibold ${
                                                        rateLimit <= 100
                                                            ? 'text-[#34d399]'
                                                            : 'text-[#ef4444]'
                                                    }`}
                                                >
                                                    {rateLimit <= 100
                                                        ? 'Safe for Internal Staging/Prod'
                                                        : 'High Load Stress Mode'}
                                                </span>{' '}
                                                —{' '}
                                                {rateLimit <= 100
                                                    ? 'Will not trigger DDoS mitigation alerts or degrade upstream core banking response times.'
                                                    : 'May trigger upstream rate limiters (429/503) on sensitive banking nodes.'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-2">
                                        <div className="flex flex-col rounded-lg bg-[#09090b] p-2 shadow-sm">
                                            <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa] uppercase">
                                                Max Concurrent Threads
                                            </span>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className="font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-semibold text-[#fafafa]">
                                                    8
                                                </span>
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                    workers
                                                </span>
                                            </div>
                                            <span className="mt-0.5 text-[10px] text-[#a1a1aa]">
                                                Auto-backoff on 429/503 errors
                                            </span>
                                        </div>
                                        <div className="flex flex-col rounded-lg bg-[#09090b] p-2 shadow-sm">
                                            <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa] uppercase">
                                                TCP Keep-Alive Timeout
                                            </span>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className="font-['Hanken_Grotesk',sans-serif] text-[22px] leading-[28px] font-semibold text-[#fafafa]">
                                                    4,500
                                                </span>
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                    ms
                                                </span>
                                            </div>
                                            <span className="mt-0.5 text-[10px] text-[#a1a1aa]">
                                                HTTP/2 multiplexing active
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* OWASP Top 10 Modular Checklist */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                                fact_check
                                            </span>
                                            <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                                OWASP Checklist Modules
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={selectAllModules}
                                                className="cursor-pointer font-['JetBrains_Mono',monospace] text-[11px] text-[#a78bfa] hover:underline"
                                            >
                                                Select All
                                            </button>
                                            <span className="text-[#52525b]">
                                                •
                                            </span>
                                            <button
                                                type="button"
                                                onClick={resetModules}
                                                className="cursor-pointer font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa] hover:underline"
                                            >
                                                Reset
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        {modules.map((mod) => (
                                            <label
                                                key={mod.id}
                                                className={`flex cursor-pointer items-center justify-between rounded-lg p-2.5 transition-colors hover:bg-[#121215] ${
                                                    mod.checked
                                                        ? 'bg-[#0f0f12]'
                                                        : 'bg-[#0f0f12]/60'
                                                }`}
                                            >
                                                <div className="flex min-w-0 items-center gap-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={mod.checked}
                                                        onChange={() =>
                                                            toggleModule(mod.id)
                                                        }
                                                        className="h-4 w-4 cursor-pointer rounded accent-[#a78bfa]"
                                                    />
                                                    <div className="flex min-w-0 flex-col">
                                                        <span
                                                            className={`text-[13px] leading-[18px] font-semibold ${
                                                                mod.checked
                                                                    ? 'text-[#fafafa]'
                                                                    : 'text-[#52525b]'
                                                            }`}
                                                        >
                                                            {mod.title}
                                                        </span>
                                                        <span
                                                            className={`text-[11px] leading-[14px] ${
                                                                mod.checked
                                                                    ? 'text-[#a1a1aa]'
                                                                    : 'text-[#52525b]'
                                                            }`}
                                                        >
                                                            {mod.desc}
                                                        </span>
                                                    </div>
                                                </div>
                                                <span
                                                    className={`shrink-0 rounded px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-bold ${mod.badgeClass}`}
                                                >
                                                    {mod.code}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons Footer */}
                                <div className="flex flex-col items-center gap-2 pt-2 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={handleLaunchScan}
                                        className={`flex w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded bg-[#7c3aed] px-6 py-3 text-[15px] leading-[22px] font-semibold text-[#0a0012] shadow-md transition-all hover:bg-[#a78bfa] active:scale-[0.99] sm:w-auto ${
                                            launchState !== 'idle'
                                                ? 'pointer-events-none opacity-75'
                                                : ''
                                        }`}
                                    >
                                        {launchState === 'idle' && (
                                            <>
                                                <span className="material-symbols-outlined text-[20px]">
                                                    play_arrow
                                                </span>
                                                <span>
                                                    Launch Penetration Scan
                                                </span>
                                            </>
                                        )}
                                        {launchState === 'dispatching' && (
                                            <>
                                                <span className="material-symbols-outlined animate-spin text-[20px]">
                                                    progress_activity
                                                </span>
                                                <span>
                                                    Dispatching Engine...
                                                </span>
                                            </>
                                        )}
                                        {launchState === 'dispatched' && (
                                            <>
                                                <span className="material-symbols-outlined text-[20px]">
                                                    check
                                                </span>
                                                <span>Scan Dispatched!</span>
                                            </>
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSavedNotice(true);
                                            setTimeout(
                                                () => setSavedNotice(false),
                                                2000,
                                            );
                                        }}
                                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded bg-[#121215] px-4 py-3 text-[13px] leading-[18px] font-medium text-[#fafafa] transition-colors hover:bg-[#18181b] sm:w-auto"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">
                                            {savedNotice
                                                ? 'check'
                                                : 'bookmark_add'}
                                        </span>
                                        <span>
                                            {savedNotice
                                                ? 'Profile Saved'
                                                : 'Save as Custom Profile'}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Active & Recent Scans Queue (52%) */}
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col items-start justify-between gap-2 rounded-xl bg-[#09090b] p-3 shadow-sm sm:flex-row sm:items-center">
                            <div className="flex items-center gap-2">
                                <span className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                    Active &amp; Recent Scans Queue
                                </span>
                                <span className="rounded-full bg-[#ede9fe] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#2e1065]">
                                    {filteredScans.length} Tasks
                                </span>
                            </div>

                            <div className="flex w-full items-center gap-2 sm:w-auto">
                                <div className="flex items-center rounded-lg bg-[#121215] p-0.5">
                                    {(
                                        [
                                            { key: 'all', label: 'All' },
                                            {
                                                key: 'running',
                                                label: 'Running',
                                            },
                                            { key: 'queued', label: 'Queued' },
                                            {
                                                key: 'completed',
                                                label: 'Completed',
                                            },
                                        ] as const
                                    ).map((tab) => (
                                        <button
                                            key={tab.key}
                                            type="button"
                                            onClick={() =>
                                                setQueueFilter(tab.key)
                                            }
                                            className={`cursor-pointer rounded-md px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] transition-colors ${
                                                queueFilter === tab.key
                                                    ? 'bg-[#a78bfa] font-semibold text-[#0a0012] shadow-sm'
                                                    : 'font-medium text-[#a1a1aa] hover:text-[#fafafa]'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="relative flex items-center">
                                    <input
                                        type="text"
                                        value={queueSearch}
                                        onChange={(e) =>
                                            setQueueSearch(e.target.value)
                                        }
                                        placeholder="Filter ID/Target..."
                                        className="h-8 w-36 rounded bg-[#0f0f12] pr-2 pl-7 text-[12px] leading-[16px] text-[#fafafa] placeholder:text-[#52525b] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none lg:w-44"
                                    />
                                    <span className="material-symbols-outlined pointer-events-none absolute left-2 text-[16px] text-[#52525b]">
                                        search
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Real-time Scan Cards List */}
                        <div className="flex flex-col gap-3">
                            {filteredScans.map((scan) => {
                                if (
                                    scan.status === 'running' ||
                                    scan.status === 'paused'
                                ) {
                                    const logsOpen = openLogsScanId === scan.id;
                                    return (
                                        <div
                                            key={scan.id}
                                            className="relative flex flex-col gap-3 overflow-hidden rounded-xl bg-[#09090b] p-4 shadow-sm ring-1 ring-[#a78bfa]/30"
                                        >
                                            <div
                                                className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#a78bfa] via-[#34d399] to-[#a78bfa] ${
                                                    scan.status === 'running'
                                                        ? 'animate-pulse'
                                                        : 'opacity-40'
                                                }`}
                                            />
                                            <div className="flex flex-col justify-between gap-2 pt-1 sm:flex-row sm:items-start">
                                                <div className="flex flex-col">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-['JetBrains_Mono',monospace] text-[13px] leading-[18px] font-bold text-[#a78bfa]">
                                                            Scan #{scan.id}
                                                        </span>
                                                        <span className="flex items-center gap-1.5 rounded-full bg-[#7c3aed] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#0a0012] shadow-sm">
                                                            <span
                                                                className={`material-symbols-outlined text-[14px] ${
                                                                    scan.status ===
                                                                    'running'
                                                                        ? 'animate-spin'
                                                                        : ''
                                                                }`}
                                                            >
                                                                {scan.status ===
                                                                'running'
                                                                    ? 'progress_activity'
                                                                    : 'pause_circle'}
                                                            </span>
                                                            {scan.status ===
                                                            'running'
                                                                ? 'RUNNING'
                                                                : 'PAUSED'}
                                                        </span>
                                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                            {scan.worker}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-1 text-[15px] leading-[22px] font-semibold text-[#fafafa]">
                                                        {scan.title}
                                                    </h3>
                                                    <span className="mt-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                        {scan.target}
                                                    </span>
                                                </div>

                                                <div className="flex shrink-0 flex-col rounded-lg bg-[#0f0f12] p-2 text-left sm:text-right">
                                                    <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa] uppercase">
                                                        Time Telemetry
                                                    </span>
                                                    <span className="mt-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                                        Elapsed: {scan.elapsed}
                                                    </span>
                                                    <span className="text-[10px] text-[#34d399]">
                                                        Est. Remaining:{' '}
                                                        {scan.remaining}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex items-center justify-between font-['JetBrains_Mono',monospace] text-[11px] leading-[14px]">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-bold text-[#a78bfa]">
                                                            {scan.progress}%
                                                            Complete
                                                        </span>
                                                        <span className="text-[#52525b]">
                                                            •
                                                        </span>
                                                        <span className="text-[#a1a1aa]">
                                                            {scan.stage}
                                                        </span>
                                                    </div>
                                                    <span className="font-medium text-[#52525b]">
                                                        {scan.requests}
                                                    </span>
                                                </div>
                                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#18181b] p-0.5">
                                                    <div
                                                        className="relative h-full rounded-full bg-[#a78bfa] transition-all duration-500"
                                                        style={{
                                                            width: `${scan.progress}%`,
                                                        }}
                                                    >
                                                        <div className="absolute inset-0 animate-[pulse_2s_infinite] bg-white/20" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-col justify-between gap-2 rounded-lg bg-[#0f0f12] p-3 sm:flex-row sm:items-center">
                                                <div className="flex flex-col">
                                                    <span className="text-[11px] leading-[14px] font-semibold text-[#52525b] uppercase">
                                                        Live Threat Telemetry
                                                    </span>
                                                    <div className="mt-1 flex items-center gap-2">
                                                        <div className="flex items-center gap-1.5 rounded bg-[#3b1111] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                                            <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                                                            <span>
                                                                {scan.high} High
                                                                Risk
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-1.5 rounded bg-[#27272a] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#a1a1aa]">
                                                            <span className="h-2 w-2 rounded-full bg-[#71717a]" />
                                                            <span>
                                                                {scan.med}{' '}
                                                                Medium
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-1.5 rounded bg-[#18181b] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#a1a1aa]">
                                                            <span className="h-2 w-2 rounded-full bg-[#52525b]" />
                                                            <span>
                                                                {scan.low} Low
                                                                Info
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#34d399]">
                                                    <span className="material-symbols-outlined text-[16px]">
                                                        radar
                                                    </span>
                                                    <span>
                                                        {scan.activeThread}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleTogglePause(
                                                                scan.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded bg-[#121215] px-3 py-1.5 text-[12px] leading-[16px] font-medium text-[#fafafa] transition-colors hover:bg-[#18181b]"
                                                    >
                                                        <span className="material-symbols-outlined text-[16px] text-[#52525b]">
                                                            {scan.status ===
                                                            'running'
                                                                ? 'pause'
                                                                : 'play_arrow'}
                                                        </span>
                                                        <span>
                                                            {scan.status ===
                                                            'running'
                                                                ? 'Pause Scan'
                                                                : 'Resume Scan'}
                                                        </span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleAbortScan(
                                                                scan.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded bg-[#3b1111] px-3 py-1.5 text-[12px] leading-[16px] font-medium text-[#ef4444] transition-colors hover:bg-[#3b1111]/80"
                                                    >
                                                        <span className="material-symbols-outlined text-[16px]">
                                                            cancel
                                                        </span>
                                                        <span>Abort</span>
                                                    </button>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOpenLogsScanId(
                                                            logsOpen
                                                                ? null
                                                                : scan.id,
                                                        )
                                                    }
                                                    className="flex cursor-pointer items-center gap-1.5 rounded bg-[#18181b] px-3 py-1.5 text-[12px] leading-[16px] font-semibold text-[#a78bfa] transition-colors hover:bg-[#1e1e22]"
                                                >
                                                    <span className="material-symbols-outlined text-[16px]">
                                                        terminal
                                                    </span>
                                                    <span>
                                                        {logsOpen
                                                            ? 'Hide Stream Logs'
                                                            : 'Live Stream Logs'}
                                                    </span>
                                                </button>
                                            </div>

                                            {logsOpen && (
                                                <div className="rounded-lg border border-[#27272a] bg-[#06080f] p-3 font-['JetBrains_Mono',monospace] text-[11px] leading-5 text-[#a1a1aa]">
                                                    <div className="text-[#34d399]">
                                                        [INFO] Worker #04
                                                        connected via mTLS to
                                                        10.240.4.18
                                                    </div>
                                                    <div>
                                                        [PROBE] Testing BOLA on
                                                        GET
                                                        /v2/accounts/9821447/balance
                                                        -&gt; 200 OK (Flagged)
                                                    </div>
                                                    <div className="text-[#a78bfa]">
                                                        [QUEUE] Fuzzing
                                                        /v2/transfers
                                                        idempotency headers (50
                                                        req/s)
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                }

                                if (scan.status === 'completed') {
                                    return (
                                        <div
                                            key={scan.id}
                                            className="flex flex-col gap-2 rounded-xl bg-[#09090b] p-4 shadow-sm transition-shadow hover:shadow-md"
                                        >
                                            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                                <div className="flex flex-col">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-['JetBrains_Mono',monospace] text-[13px] leading-[18px] font-bold text-[#fafafa]">
                                                            Scan #{scan.id}
                                                        </span>
                                                        <span className="flex items-center gap-1 rounded-full bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#34d399]">
                                                            <span className="material-symbols-outlined text-[14px]">
                                                                check_circle
                                                            </span>
                                                            COMPLETED
                                                        </span>
                                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                            {scan.duration ??
                                                                scan.completedAgo}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-1 text-[15px] leading-[22px] font-semibold text-[#fafafa]">
                                                        {scan.title}
                                                    </h3>
                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                        {scan.target}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href="/vulnerability"
                                                        prefetch
                                                        className="flex items-center gap-1.5 rounded bg-[#a78bfa] px-3 py-1.5 text-[12px] leading-[16px] font-semibold text-[#0a0012] shadow-sm transition-all hover:bg-[#7c3aed] hover:text-[#fafafa]"
                                                    >
                                                        <span>
                                                            View Findings (
                                                            {scan.findingsTotal}
                                                            )
                                                        </span>
                                                        <span className="material-symbols-outlined text-[16px]">
                                                            arrow_forward
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#0f0f12] p-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[11px] leading-[14px] font-medium text-[#52525b] uppercase">
                                                        Discovered
                                                        Vulnerabilities:
                                                    </span>
                                                    <span className="rounded bg-[#3b1111] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                                        {scan.high} High
                                                    </span>
                                                    <span className="rounded bg-[#27272a] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#a1a1aa]">
                                                        {scan.med} Medium
                                                    </span>
                                                    <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                        {scan.low} Low
                                                    </span>
                                                </div>
                                                {scan.urgent ? (
                                                    <span className="flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#ef4444]">
                                                        <span className="material-symbols-outlined text-[14px]">
                                                            warning
                                                        </span>
                                                        {scan.note}
                                                    </span>
                                                ) : (
                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                        {scan.note}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div
                                        key={scan.id}
                                        className="flex flex-col gap-2 rounded-xl bg-[#09090b] p-4 opacity-90 shadow-sm transition-opacity hover:opacity-100"
                                    >
                                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-['JetBrains_Mono',monospace] text-[13px] leading-[18px] font-bold text-[#52525b]">
                                                        Scan #{scan.id}
                                                    </span>
                                                    <span className="flex items-center gap-1 rounded-full bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#a1a1aa]">
                                                        <span className="material-symbols-outlined text-[14px]">
                                                            schedule
                                                        </span>
                                                        QUEUED
                                                    </span>
                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                                        {scan.scheduledAt}
                                                    </span>
                                                </div>
                                                <h3 className="mt-1 text-[15px] leading-[22px] font-semibold text-[#fafafa]">
                                                    {scan.title}
                                                </h3>
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    {scan.target}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href="/management"
                                                    prefetch
                                                    className="flex items-center gap-1 rounded bg-[#121215] px-3 py-1.5 text-[12px] leading-[16px] font-medium text-[#fafafa] transition-colors hover:bg-[#18181b]"
                                                >
                                                    <span className="material-symbols-outlined text-[16px]">
                                                        edit
                                                    </span>
                                                    <span>Edit Schedule</span>
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleAbortScan(scan.id)
                                                    }
                                                    className="cursor-pointer rounded bg-[#121215] p-1.5 text-[#a1a1aa] transition-colors hover:bg-[#18181b]"
                                                    title="Remove from queue"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        more_vert
                                                    </span>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-2 font-['JetBrains_Mono',monospace] text-[11px] text-[#52525b]">
                                            <span className="flex items-center gap-1">
                                                <span className="material-symbols-outlined text-[14px]">
                                                    lock_clock
                                                </span>
                                                {scan.note}
                                            </span>
                                            <span>Worker Node standby</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
