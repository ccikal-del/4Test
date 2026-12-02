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
        badgeClass: 'bg-[#18181b] text-[#71717a]',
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
        stage: 'Parameter Injection & BOLA Checks',
        requests: '8,412 / 12,300 requests',
        high: 2,
        med: 5,
        low: 9,
        activeThread: 'BOLA test on /v2/transfers',
    },
    {
        id: 'SC-9041',
        status: 'completed',
        title: 'Quick OWASP Top 10 on SSO Auth Cluster',
        target: 'Target: https://sso.corp.local/oauth/v2 (10.240.2.14)',
        duration: '14m 32s',
        findingsTotal: 20,
        high: 1,
        med: 5,
        low: 14,
        note: '100% heuristics verified • 0 false positives',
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
        scheduledAt: '02:00 AM UTC',
        note: 'Awaiting nightly maintenance window (02:00 - 05:00 UTC)',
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
                stage: 'Perimeter SYN/TLS Handshake & Discovery',
                requests: '412 / 8,500 requests',
                high: 0,
                med: 0,
                low: 1,
                activeThread: `Probing ${activeAsset.url}`,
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

            <div className="flex flex-col gap-6 px-4 py-6 lg:px-8">
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono',monospace] font-medium text-[#34d399]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#34d399]" />
                                12 Worker Nodes Standby
                            </span>
                            <span className="text-[#52525b]">•</span>
                            <span className="font-['JetBrains_Mono',monospace] text-[#a1a1aa]">
                                Egress: 10.240.8.102
                            </span>
                        </div>
                        <h1 className="mt-1 font-['Hanken_Grotesk',sans-serif] text-[26px] leading-[32px] font-bold tracking-[-0.02em] text-[#fafafa]">
                            Scan Center &amp; Execution Profiles
                        </h1>
                        <p className="mt-1 font-['Inter',sans-serif] text-[14px] text-[#a1a1aa]">
                            Configure attack depth, rate limits, and OWASP
                            modules for internal assets.
                        </p>
                    </div>

                    <Link
                        href="/vulnerability"
                        prefetch
                        className="inline-flex items-center gap-1.5 self-start rounded-lg bg-[#18181b] px-3.5 py-2 text-[13px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215] md:self-auto"
                    >
                        <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                            history
                        </span>
                        <span>Execution Ledger</span>
                    </Link>
                </div>

                {/* Two-Column Engine Layout */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[46fr_54fr]">
                    {/* LEFT COLUMN: Configuration */}
                    <div className="flex flex-col gap-5 rounded-xl border border-[#18181b] bg-[#09090b] p-5">
                        <div className="flex items-center justify-between border-b border-[#18181b] pb-3.5">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                    tune
                                </span>
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] font-semibold text-[#fafafa]">
                                    Configure New Scan
                                </h2>
                            </div>
                            <Link
                                href="/management"
                                prefetch
                                className="text-[12px] font-medium text-[#a78bfa] hover:underline"
                            >
                                Import Spec
                            </Link>
                        </div>

                        {/* Target Selection */}
                        <div className="relative flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-[12px]">
                                <label className="font-medium text-[#a1a1aa]">
                                    Target Internal Asset
                                </label>
                                <span className="flex items-center gap-1 text-[#34d399]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                    Reachable
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() =>
                                    setAssetDropdownOpen((v) => !v)
                                }
                                className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#18181b] bg-[#0f0f12] p-2.5 text-left transition-colors hover:border-[#27272a]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#ede9fe] text-[#2e1065]">
                                        <span className="material-symbols-outlined text-[18px]">
                                            lan
                                        </span>
                                    </div>
                                    <div className="min-w-0">
                                        <div className="truncate text-[13px] font-semibold text-[#fafafa]">
                                            {activeAsset.url}
                                        </div>
                                        <div className="truncate font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                            {activeAsset.meta}
                                        </div>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined ml-2 shrink-0 text-[20px] text-[#71717a]">
                                    unfold_more
                                </span>
                            </button>

                            {assetDropdownOpen && (
                                <div className="absolute top-full right-0 left-0 z-20 mt-1 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                    {TARGET_ASSETS.map((asset) => (
                                        <button
                                            key={asset.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedAssetId(asset.id);
                                                setAssetDropdownOpen(false);
                                            }}
                                            className={`flex w-full cursor-pointer flex-col rounded-lg px-3 py-2 text-left transition-colors ${
                                                asset.id === selectedAssetId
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

                        {/* Attack Profile Cards */}
                        <div className="flex flex-col gap-2">
                            <label className="text-[12px] font-medium text-[#a1a1aa]">
                                Execution Attack Profile
                            </label>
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
                                            iconClass: 'text-[#a78bfa]',
                                            desc: 'Non-intrusive surface check with light heuristic payloads.',
                                            est: 'Est. 15 mins • Low Mutation',
                                        },
                                        {
                                            id: 'api',
                                            title: 'API Security Audit',
                                            icon: 'api',
                                            iconClass: 'text-[#34d399]',
                                            desc: 'JWT key-confusion, BOLA/BFLA probes, and rate-limit testing.',
                                            est: 'Est. 45 mins • Stateful Fuzzing',
                                        },
                                        {
                                            id: 'deep',
                                            title: 'Full Deep Attack Simulation',
                                            badge: 'AGGRESSIVE',
                                            badgeClass:
                                                'bg-[#3b1111] text-[#ef4444]',
                                            icon: 'crisis_alert',
                                            iconClass: 'text-[#ef4444]',
                                            desc: 'Full blind SQLi, directory brute-forcing, and race conditions.',
                                            est: 'Est. 3.5 hrs • Heavy Traffic',
                                        },
                                    ] as const
                                ).map((prof) => {
                                    const active = selectedProfile === prof.id;
                                    return (
                                        <button
                                            key={prof.id}
                                            type="button"
                                            onClick={() =>
                                                setSelectedProfile(prof.id)
                                            }
                                            className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                                                active
                                                    ? 'border-[#a78bfa] bg-[#0f0f12]'
                                                    : 'border-[#18181b] bg-[#09090b] hover:bg-[#0f0f12]/60'
                                            }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <span
                                                    className={`material-symbols-outlined mt-0.5 text-[20px] ${prof.iconClass}`}
                                                >
                                                    {prof.icon}
                                                </span>
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-[14px] font-semibold text-[#fafafa]">
                                                            {prof.title}
                                                        </span>
                                                        {'badge' in prof &&
                                                            prof.badge && (
                                                                <span
                                                                    className={`rounded px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-bold ${prof.badgeClass}`}
                                                                >
                                                                    {prof.badge}
                                                                </span>
                                                            )}
                                                    </div>
                                                    <p className="mt-0.5 text-[12px] text-[#a1a1aa]">
                                                        {prof.desc}
                                                    </p>
                                                    <span className="mt-1.5 inline-block font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a]">
                                                        {prof.est}
                                                    </span>
                                                </div>
                                            </div>
                                            <span
                                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                                    active
                                                        ? 'bg-[#a78bfa] text-[#0a0012]'
                                                        : 'bg-[#18181b] text-transparent'
                                                }`}
                                            >
                                                <span className="material-symbols-outlined text-[14px] font-bold">
                                                    check
                                                </span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Rate Limit & Concurrency */}
                        <div className="flex flex-col gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12] p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[13px] font-semibold text-[#fafafa]">
                                    Request Rate Limit
                                </span>
                                <span className="font-['JetBrains_Mono',monospace] text-[13px] font-bold text-[#a78bfa]">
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
                                    setRateLimit(Number(e.target.value))
                                }
                                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#18181b] accent-[#a78bfa]"
                            />

                            <div className="flex justify-between font-['JetBrains_Mono',monospace] text-[10px] text-[#71717a]">
                                <span>5 req/s (Stealth)</span>
                                <span>50 req/s (Standard)</span>
                                <span>200 req/s (Stress)</span>
                            </div>

                            <div className="flex items-start gap-2 border-t border-[#18181b] pt-2.5 text-[12px]">
                                <span
                                    className={`material-symbols-outlined mt-0.5 text-[16px] ${
                                        rateLimit <= 100
                                            ? 'text-[#34d399]'
                                            : 'text-[#ef4444]'
                                    }`}
                                >
                                    {rateLimit <= 100 ? 'verified' : 'warning'}
                                </span>
                                <span className="text-[#a1a1aa]">
                                    <strong
                                        className={
                                            rateLimit <= 100
                                                ? 'text-[#34d399]'
                                                : 'text-[#ef4444]'
                                        }
                                    >
                                        {rateLimit <= 100
                                            ? 'Safe Mode'
                                            : 'High Load Stress Mode'}
                                    </strong>{' '}
                                    • 8 concurrent threads • 4,500ms timeout
                                </span>
                            </div>
                        </div>

                        {/* OWASP Checklist Modules */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <span className="text-[13px] font-semibold text-[#fafafa]">
                                    OWASP Checklist Modules
                                </span>
                                <div className="flex items-center gap-2 text-[12px]">
                                    <button
                                        type="button"
                                        onClick={selectAllModules}
                                        className="cursor-pointer font-medium text-[#a78bfa] hover:underline"
                                    >
                                        Select All
                                    </button>
                                    <span className="text-[#52525b]">•</span>
                                    <button
                                        type="button"
                                        onClick={resetModules}
                                        className="cursor-pointer text-[#a1a1aa] hover:underline"
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>

                            <div className="divide-y divide-[#121215] overflow-hidden rounded-xl border border-[#18181b]">
                                {modules.map((mod) => (
                                    <label
                                        key={mod.id}
                                        className="flex cursor-pointer items-center justify-between gap-3 bg-[#09090b] px-3.5 py-2.5 transition-colors hover:bg-[#0f0f12]"
                                    >
                                        <div className="flex min-w-0 items-center gap-2.5">
                                            <input
                                                type="checkbox"
                                                checked={mod.checked}
                                                onChange={() =>
                                                    toggleModule(mod.id)
                                                }
                                                className="h-4 w-4 cursor-pointer rounded accent-[#a78bfa]"
                                            />
                                            <div className="min-w-0">
                                                <div
                                                    className={`truncate text-[13px] font-medium ${
                                                        mod.checked
                                                            ? 'text-[#fafafa]'
                                                            : 'text-[#71717a]'
                                                    }`}
                                                >
                                                    {mod.title}
                                                </div>
                                                <div className="truncate text-[11px] text-[#71717a]">
                                                    {mod.desc}
                                                </div>
                                            </div>
                                        </div>
                                        <span
                                            className={`shrink-0 rounded px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold ${mod.badgeClass}`}
                                        >
                                            {mod.code}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Launch & Save Buttons */}
                        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                            <button
                                type="button"
                                onClick={handleLaunchScan}
                                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#7c3aed] px-5 py-2.5 text-[14px] font-semibold text-[#0a0012] transition-colors hover:bg-[#a78bfa] ${
                                    launchState !== 'idle'
                                        ? 'pointer-events-none opacity-75'
                                        : ''
                                }`}
                            >
                                {launchState === 'idle' && (
                                    <>
                                        <span className="material-symbols-outlined text-[19px]">
                                            play_arrow
                                        </span>
                                        <span>Launch Penetration Scan</span>
                                    </>
                                )}
                                {launchState === 'dispatching' && (
                                    <>
                                        <span className="material-symbols-outlined animate-spin text-[19px]">
                                            progress_activity
                                        </span>
                                        <span>Dispatching...</span>
                                    </>
                                )}
                                {launchState === 'dispatched' && (
                                    <>
                                        <span className="material-symbols-outlined text-[19px]">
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
                                className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-4 py-2.5 text-[13px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[18px]">
                                    {savedNotice ? 'check' : 'bookmark_add'}
                                </span>
                                <span>
                                    {savedNotice ? 'Saved' : 'Save Profile'}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Scans Queue */}
                    <div className="flex flex-col gap-4">
                        {/* Queue Toolbar */}
                        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-2.5">
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] font-semibold text-[#fafafa]">
                                    Scans Queue
                                </h2>
                                <span className="rounded-full bg-[#ede9fe] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-bold text-[#2e1065]">
                                    {filteredScans.length}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <div className="flex items-center rounded-lg bg-[#0f0f12] p-0.5">
                                    {(
                                        [
                                            { key: 'all', label: 'All' },
                                            {
                                                key: 'running',
                                                label: 'Running',
                                            },
                                            { key: 'queued', label: 'Queued' },
                                            { key: 'completed', label: 'Done' },
                                        ] as const
                                    ).map((tab) => (
                                        <button
                                            key={tab.key}
                                            type="button"
                                            onClick={() =>
                                                setQueueFilter(tab.key)
                                            }
                                            className={`cursor-pointer rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                                                queueFilter === tab.key
                                                    ? 'bg-[#a78bfa] font-semibold text-[#0a0012]'
                                                    : 'text-[#a1a1aa] hover:text-[#fafafa]'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="relative flex items-center">
                                    <span className="material-symbols-outlined pointer-events-none absolute left-2.5 text-[16px] text-[#52525b]">
                                        search
                                    </span>
                                    <input
                                        type="text"
                                        value={queueSearch}
                                        onChange={(e) =>
                                            setQueueSearch(e.target.value)
                                        }
                                        placeholder="Filter ID/Target..."
                                        className="h-8 w-40 rounded-lg border border-[#18181b] bg-[#0f0f12] pr-2.5 pl-8 text-[12px] text-[#fafafa] outline-none placeholder:text-[#71717a] focus:border-[#a78bfa]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Scan Cards */}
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
                                            className="flex flex-col gap-3.5 rounded-xl border border-[#a78bfa]/40 bg-[#09090b] p-5"
                                        >
                                            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-['JetBrains_Mono',monospace] text-[12px] font-bold text-[#a78bfa]">
                                                            #{scan.id}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#7c3aed] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#0a0012]">
                                                            <span
                                                                className={`material-symbols-outlined text-[13px] ${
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
                                                        <span className="text-[12px] text-[#71717a]">
                                                            {scan.worker}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-1.5 text-[15px] font-semibold text-[#fafafa]">
                                                        {scan.title}
                                                    </h3>
                                                    <p className="mt-0.5 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                        {scan.target}
                                                    </p>
                                                </div>

                                                <div className="text-left text-[12px] sm:text-right">
                                                    <div className="font-['JetBrains_Mono',monospace] text-[#fafafa]">
                                                        {scan.elapsed}
                                                    </div>
                                                    <div className="text-[11px] text-[#34d399]">
                                                        ETA {scan.remaining}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Progress */}
                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                                                    <span className="text-[#a1a1aa]">
                                                        <strong className="text-[#a78bfa]">
                                                            {scan.progress}%
                                                        </strong>{' '}
                                                        • {scan.stage}
                                                    </span>
                                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a]">
                                                        {scan.requests}
                                                    </span>
                                                </div>
                                                <div className="h-2 w-full overflow-hidden rounded-full bg-[#18181b]">
                                                    <div
                                                        className="h-full rounded-full bg-[#a78bfa] transition-all duration-500"
                                                        style={{
                                                            width: `${scan.progress}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            {/* Findings + Active Thread */}
                                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#0f0f12] px-3.5 py-2.5 text-[12px]">
                                                <div className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[11px] font-semibold">
                                                    <span className="rounded bg-[#3b1111] px-2 py-0.5 text-[#ef4444]">
                                                        {scan.high} High
                                                    </span>
                                                    <span className="rounded bg-[#27272a] px-2 py-0.5 text-[#a1a1aa]">
                                                        {scan.med} Med
                                                    </span>
                                                    <span className="rounded bg-[#18181b] px-2 py-0.5 text-[#a1a1aa]">
                                                        {scan.low} Low
                                                    </span>
                                                </div>
                                                <span className="flex items-center gap-1.5 font-['JetBrains_Mono',monospace] text-[11px] text-[#34d399]">
                                                    <span className="material-symbols-outlined text-[15px]">
                                                        radar
                                                    </span>
                                                    {scan.activeThread}
                                                </span>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleTogglePause(
                                                                scan.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded-md bg-[#18181b] px-3 py-1.5 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                                                    >
                                                        <span className="material-symbols-outlined text-[15px] text-[#a1a1aa]">
                                                            {scan.status ===
                                                            'running'
                                                                ? 'pause'
                                                                : 'play_arrow'}
                                                        </span>
                                                        <span>
                                                            {scan.status ===
                                                            'running'
                                                                ? 'Pause'
                                                                : 'Resume'}
                                                        </span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleAbortScan(
                                                                scan.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded-md bg-[#3b1111] px-3 py-1.5 text-[12px] font-medium text-[#ef4444] transition-colors hover:bg-[#3b1111]/80"
                                                    >
                                                        <span className="material-symbols-outlined text-[15px]">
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
                                                    className="flex cursor-pointer items-center gap-1.5 rounded-md bg-[#18181b] px-3 py-1.5 text-[12px] font-medium text-[#a78bfa] transition-colors hover:bg-[#1e1e22]"
                                                >
                                                    <span className="material-symbols-outlined text-[15px]">
                                                        terminal
                                                    </span>
                                                    <span>
                                                        {logsOpen
                                                            ? 'Hide Logs'
                                                            : 'Live Logs'}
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
                                            className="flex flex-col gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5"
                                        >
                                            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-['JetBrains_Mono',monospace] text-[12px] font-bold text-[#fafafa]">
                                                            #{scan.id}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#34d399]">
                                                            <span className="material-symbols-outlined text-[13px]">
                                                                check_circle
                                                            </span>
                                                            COMPLETED
                                                        </span>
                                                        <span className="text-[12px] text-[#71717a]">
                                                            {scan.duration ??
                                                                scan.completedAgo}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-1.5 text-[15px] font-semibold text-[#fafafa]">
                                                        {scan.title}
                                                    </h3>
                                                    <p className="mt-0.5 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                        {scan.target}
                                                    </p>
                                                </div>

                                                <Link
                                                    href="/vulnerability"
                                                    prefetch
                                                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-[#a78bfa] px-3 py-1.5 text-[12px] font-semibold text-[#0a0012] transition-colors hover:bg-[#7c3aed] hover:text-[#fafafa]"
                                                >
                                                    <span>
                                                        Findings (
                                                        {scan.findingsTotal})
                                                    </span>
                                                    <span className="material-symbols-outlined text-[15px]">
                                                        arrow_forward
                                                    </span>
                                                </Link>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#18181b] pt-3 text-[12px]">
                                                <div className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[11px] font-semibold">
                                                    <span className="rounded bg-[#3b1111] px-2 py-0.5 text-[#ef4444]">
                                                        {scan.high} High
                                                    </span>
                                                    <span className="rounded bg-[#27272a] px-2 py-0.5 text-[#a1a1aa]">
                                                        {scan.med} Med
                                                    </span>
                                                    <span className="rounded bg-[#18181b] px-2 py-0.5 text-[#a1a1aa]">
                                                        {scan.low} Low
                                                    </span>
                                                </div>
                                                <span
                                                    className={`text-[12px] ${
                                                        scan.urgent
                                                            ? 'font-medium text-[#ef4444]'
                                                            : 'text-[#71717a]'
                                                    }`}
                                                >
                                                    {scan.note}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div
                                        key={scan.id}
                                        className="flex flex-col gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-5"
                                    >
                                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-['JetBrains_Mono',monospace] text-[12px] font-bold text-[#71717a]">
                                                        #{scan.id}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#a1a1aa]">
                                                        <span className="material-symbols-outlined text-[13px]">
                                                            schedule
                                                        </span>
                                                        QUEUED
                                                    </span>
                                                    <span className="text-[12px] text-[#71717a]">
                                                        {scan.scheduledAt}
                                                    </span>
                                                </div>
                                                <h3 className="mt-1.5 text-[15px] font-semibold text-[#fafafa]">
                                                    {scan.title}
                                                </h3>
                                                <p className="mt-0.5 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                    {scan.target}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-1.5 self-start">
                                                <Link
                                                    href="/management"
                                                    prefetch
                                                    className="inline-flex items-center gap-1 rounded-md bg-[#18181b] px-3 py-1.5 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                                                >
                                                    <span className="material-symbols-outlined text-[15px]">
                                                        edit
                                                    </span>
                                                    <span>Edit</span>
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleAbortScan(scan.id)
                                                    }
                                                    className="cursor-pointer rounded-md bg-[#18181b] p-1.5 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                                    title="Remove from queue"
                                                >
                                                    <span className="material-symbols-outlined text-[17px]">
                                                        close
                                                    </span>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#18181b] pt-2.5 text-[12px] text-[#71717a]">
                                            <span>{scan.note}</span>
                                            <span>Worker Node standby</span>
                                        </div>
                                    </div>
                                );
                            })}

                            {filteredScans.length === 0 && (
                                <div className="rounded-xl border border-[#18181b] bg-[#09090b] p-8 text-center text-[13px] text-[#a1a1aa]">
                                    No scan tasks match your filter.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;