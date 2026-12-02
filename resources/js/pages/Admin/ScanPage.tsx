import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type ProfileKey = 'quick' | 'api' | 'deep';

interface OwaspCheckItem {
    id: string;
    title: string;
    desc: string;
    checked: boolean;
}

const INITIAL_OWASP_CHECKS: OwaspCheckItem[] = [
    {
        id: 'a01',
        title: 'A01: Broken Access Control (BOLA)',
        desc: 'IDOR, horizontal privilege escalation tests',
        checked: true,
    },
    {
        id: 'a02',
        title: 'A02: Cryptographic Failures',
        desc: 'Weak ciphers, expired certs & cleartext keys',
        checked: true,
    },
    {
        id: 'a03',
        title: 'A03: Injection (SQL / Command)',
        desc: 'Polyglot vectors, NoSQL & OS injection',
        checked: true,
    },
    {
        id: 'a05',
        title: 'A05: Security Misconfiguration',
        desc: 'Default credentials, verbose stack traces',
        checked: true,
    },
    {
        id: 'a06',
        title: 'A06: Outdated Vulnerable Components',
        desc: 'CVE registry cross-check on software headers',
        checked: true,
    },
    {
        id: 'a10',
        title: 'A10: Server-Side Request Forgery',
        desc: 'Cloud metadata & internal proxy hopping',
        checked: true,
    },
];

export default function ScanPage() {
    const [selectedTarget, setSelectedTarget] = useState('api-core');
    const [selectedProfile, setSelectedProfile] = useState<ProfileKey>('quick');
    const [throttle, setThrottle] = useState(50);
    const [checks, setChecks] = useState<OwaspCheckItem[]>(INITIAL_OWASP_CHECKS);
    const [isPaused, setIsPaused] = useState(false);
    const [isStopped, setIsStopped] = useState(false);
    const [scanStartedNotice, setScanStartedNotice] = useState(false);

    const allChecked = checks.every((c) => c.checked);

    const toggleAllChecks = () => {
        const next = !allChecked;
        setChecks((prev) => prev.map((c) => ({ ...c, checked: next })));
    };

    const toggleSingleCheck = (id: string) => {
        setChecks((prev) =>
            prev.map((c) => (c.id === id ? { ...c, checked: !c.checked } : c)),
        );
    };

    const handleStartScan = () => {
        setIsStopped(false);
        setIsPaused(false);
        setScanStartedNotice(true);
        setTimeout(() => setScanStartedNotice(false), 2000);
    };

    return (
        <div className="flex w-full flex-col pb-16">
            <Head title="Scan Center" />

            {/* Main Asymmetric 2-Column Split */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                {/* LEFT COLUMN: Configuration & Scope (7 cols) */}
                <div className="flex flex-col gap-6 lg:col-span-7">
                    {/* New Scan Configuration Master Card */}
                    <section className="relative flex flex-col gap-7 overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm">
                        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#a78bfa]/5 blur-3xl" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#18181b] text-[#a78bfa]">
                                    <span className="material-symbols-outlined text-[18px]">
                                        tune
                                    </span>
                                </div>
                                <h2 className="text-base font-semibold tracking-tight text-[#fafafa]">
                                    New Scan Configuration
                                </h2>
                            </div>
                            <span className="font-mono text-[11px] text-[#a1a1aa]/80 uppercase">
                                Engine Rev. 2024.11
                            </span>
                        </div>

                        {/* Step 1: Select Internal Target Asset */}
                        <div className="flex flex-col gap-2.5">
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">
                                        1
                                    </span>
                                    Target Internal Asset
                                </label>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e22] px-2 py-0.5 text-[11px] font-medium text-[#34d399]">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d399]" />
                                    Safe Mode Active
                                </span>
                            </div>

                            <div className="relative">
                                <select
                                    value={selectedTarget}
                                    onChange={(e) =>
                                        setSelectedTarget(e.target.value)
                                    }
                                    className="w-full cursor-pointer appearance-none rounded-lg bg-[#0f0f12] px-3.5 py-3 pr-10 font-mono text-xs text-[#fafafa] shadow-inner transition-colors focus:ring-2 focus:ring-[#a78bfa] focus:outline-none"
                                >
                                    <option value="api-core">
                                        http://internal-api.local (Core Gateway
                                        • 10.14.2.18)
                                    </option>
                                    <option value="auth-vault">
                                        https://vault.internal.corp (Identity
                                        Service • 10.14.5.12)
                                    </option>
                                    <option value="billing-mesh">
                                        http://billing-mesh.local (Payment
                                        Pipeline • 10.14.8.99)
                                    </option>
                                    <option value="k8s-ingress">
                                        https://ingress.internal-k8s.net (Edge
                                        Router • 10.14.0.1)
                                    </option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#a1a1aa]">
                                    <span className="material-symbols-outlined text-[18px]">
                                        keyboard_arrow_down
                                    </span>
                                </div>
                            </div>
                            <p className="font-mono text-[11px] text-[#a1a1aa]/70">
                                Bound to routing boundary RFC-1918. Egress
                                packet verification enabled.
                            </p>
                        </div>

                        {/* Step 2: Choose Scan Profile */}
                        <div className="flex flex-col gap-3">
                            <label className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">
                                    2
                                </span>
                                Choose Scan Profile
                            </label>
                            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                {(
                                    [
                                        {
                                            key: 'quick',
                                            title: 'Quick OWASP',
                                            time: '~15 mins',
                                            timeClass: 'text-[#34d399]',
                                            desc: 'Lightweight header, transport layer, & CORS misconfiguration baseline.',
                                        },
                                        {
                                            key: 'api',
                                            title: 'API Security',
                                            time: '~45 mins',
                                            timeClass: 'text-[#a1a1aa]',
                                            desc: 'JWT verification, BOLA access checks, schema fuzzing & GraphQL introspection.',
                                        },
                                        {
                                            key: 'deep',
                                            title: 'Full Deep Scan',
                                            time: '~3 hours',
                                            timeClass: 'text-[#a1a1aa]',
                                            desc: 'Blind SSRF out-of-band probes, parameterized SQLi fuzzing & memory leak audit.',
                                        },
                                    ] as const
                                ).map((prof) => {
                                    const active = selectedProfile === prof.key;
                                    return (
                                        <button
                                            key={prof.key}
                                            type="button"
                                            onClick={() =>
                                                setSelectedProfile(prof.key)
                                            }
                                            className={`group relative flex cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-lg p-4 text-left shadow-sm transition-all ${
                                                active
                                                    ? 'bg-[#18181b] ring-1 ring-[#a78bfa]/40'
                                                    : 'bg-[#0f0f12] hover:bg-[#18181b]'
                                            }`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-semibold text-[#fafafa]">
                                                        {prof.title}
                                                    </span>
                                                    <span
                                                        className={`mt-0.5 font-mono text-[11px] ${prof.timeClass}`}
                                                    >
                                                        {prof.time}
                                                    </span>
                                                </div>
                                                <div
                                                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                                        active
                                                            ? 'bg-[#a78bfa] text-[#0a0012]'
                                                            : 'bg-[#1e1e22] text-transparent group-hover:text-[#a1a1aa]/40'
                                                    }`}
                                                >
                                                    <span className="material-symbols-outlined text-[14px]">
                                                        check
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-xs leading-relaxed text-[#a1a1aa]">
                                                {prof.desc}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Step 3: Network Throttle Protection */}
                        <div className="flex flex-col gap-3 rounded-lg bg-[#0f0f12] p-4">
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">
                                        3
                                    </span>
                                    Network Throttle Protection
                                </label>
                                <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#34d399]">
                                    INTERNAL PROTECTED
                                </span>
                            </div>
                            <div className="flex items-center gap-4 pt-1">
                                <input
                                    type="range"
                                    min={10}
                                    max={250}
                                    value={throttle}
                                    onChange={(e) =>
                                        setThrottle(Number(e.target.value))
                                    }
                                    className="h-2 w-full cursor-pointer rounded-lg bg-[#1e1e22] accent-[#a78bfa]"
                                />
                                <div className="min-w-[90px] text-right">
                                    <span className="font-mono text-sm font-bold text-[#fafafa]">
                                        {throttle}
                                    </span>{' '}
                                    <span className="font-mono text-xs text-[#a1a1aa]">
                                        req/sec
                                    </span>
                                </div>
                            </div>
                            <div className="flex justify-between font-mono text-[11px] text-[#a1a1aa]/70">
                                <span>Low impact (10/s)</span>
                                <span>Production Safe (50/s)</span>
                                <span>Aggressive (250/s)</span>
                            </div>
                        </div>

                        {/* Master Trigger CTA */}
                        <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                            <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
                                <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                                    verified_user
                                </span>
                                <span>
                                    {scanStartedNotice
                                        ? 'Scan dispatched to DAST worker pool.'
                                        : 'Policy check passed. No production lockups detected.'}
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={handleStartScan}
                                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#a78bfa] px-6 py-3 text-xs font-semibold tracking-wide text-[#0a0012] shadow-md transition-all hover:bg-[#a78bfa]/90 sm:w-auto"
                            >
                                <span className="material-symbols-outlined text-[18px]">
                                    {scanStartedNotice
                                        ? 'check_circle'
                                        : 'rocket_launch'}
                                </span>
                                <span>
                                    {scanStartedNotice
                                        ? 'Scan Launched'
                                        : 'Start Security Scan'}
                                </span>
                            </button>
                        </div>
                    </section>

                    {/* OWASP Top 10 Check Scope Card */}
                    <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                    checklist
                                </span>
                                <h3 className="text-sm font-semibold text-[#fafafa]">
                                    OWASP Top 10 Check Scope
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={toggleAllChecks}
                                className="cursor-pointer font-mono text-[11px] text-[#a78bfa] hover:underline"
                            >
                                {allChecked ? 'Deselect All' : 'Select All'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-2">
                            {checks.map((item) => (
                                <label
                                    key={item.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors select-none hover:bg-[#18181b]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={item.checked}
                                        onChange={() =>
                                            toggleSingleCheck(item.id)
                                        }
                                        className="h-4 w-4 cursor-pointer rounded bg-[#1e1e22] accent-[#a78bfa]"
                                    />
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate text-xs font-medium text-[#fafafa]">
                                            {item.title}
                                        </span>
                                        <span className="truncate text-[11px] text-[#a1a1aa]">
                                            {item.desc}
                                        </span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </section>
                </div>

                {/* RIGHT COLUMN: Active Audit & Recent Runs (5 cols) */}
                <div className="flex flex-col gap-6 lg:col-span-5">
                    {/* Running Active Audit Card */}
                    <section className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2.5 w-2.5">
                                    {!isPaused && !isStopped && (
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
                                    )}
                                    <span
                                        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                                            isStopped
                                                ? 'bg-[#ef4444]'
                                                : isPaused
                                                  ? 'bg-amber-400'
                                                  : 'bg-[#34d399]'
                                        }`}
                                    />
                                </span>
                                <h2 className="text-base font-semibold text-[#fafafa]">
                                    {isStopped
                                        ? 'Audit Stopped'
                                        : isPaused
                                          ? 'Audit Paused'
                                          : 'Running Active Audit'}
                                </h2>
                            </div>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-xs text-[#a1a1aa]">
                                PID #9482
                            </span>
                        </div>

                        <div className="flex flex-col gap-1 rounded-lg bg-[#0f0f12] p-3.5 font-mono">
                            <div className="flex items-center justify-between text-xs">
                                <span className="truncate font-semibold text-[#fafafa]">
                                    http://internal-api.local/v1
                                </span>
                                <span className="text-[11px] text-[#34d399]">
                                    200 OK • Live
                                </span>
                            </div>
                            <div className="truncate text-[11px] text-[#a1a1aa]">
                                Target Gateway • Profile: API Security Fuzzing
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex items-baseline justify-between">
                                <span className="text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Audit Execution
                                </span>
                                <span className="text-2xl font-bold text-[#fafafa]">
                                    68
                                    <span className="text-xs font-normal text-[#a78bfa]">
                                        %
                                    </span>
                                </span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#09090b] p-0.5">
                                <div
                                    className="h-full rounded-full bg-[#a78bfa] shadow-sm transition-all duration-500"
                                    style={{ width: '68%' }}
                                />
                            </div>
                            <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#a1a1aa]">
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[15px] text-[#a1a1aa]">
                                        schedule
                                    </span>
                                    <span>Elapsed: 18m 24s</span>
                                </div>
                                <span>
                                    Checks:{' '}
                                    <strong className="font-semibold text-[#fafafa]">
                                        816
                                    </strong>{' '}
                                    / 1200
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 pt-1">
                            <span className="text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                Realtime Discovered Findings
                            </span>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#ef4444] uppercase">
                                        High
                                    </span>
                                    <div className="mt-1 flex items-baseline gap-1.5">
                                        <span className="text-xl font-bold text-[#fafafa]">
                                            1
                                        </span>
                                        <span className="font-mono text-[11px] text-[#ef4444]">
                                            BOLA
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#a78bfa] uppercase">
                                        Medium
                                    </span>
                                    <div className="mt-1 flex items-baseline gap-1.5">
                                        <span className="text-xl font-bold text-[#fafafa]">
                                            2
                                        </span>
                                        <span className="font-mono text-[11px] text-[#a78bfa]">
                                            CORS
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                                        Low
                                    </span>
                                    <div className="mt-1 flex items-baseline gap-1.5">
                                        <span className="text-xl font-bold text-[#fafafa]">
                                            0
                                        </span>
                                        <span className="font-mono text-[11px] text-[#71717a]">
                                            Clear
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 rounded-lg bg-[#09090b] p-3 font-mono text-[11px] text-[#a1a1aa]/80">
                            <div className="flex items-center justify-between pb-1 text-[#71717a]">
                                <span>LIVE AUDIT TAIL</span>
                                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                            </div>
                            <div className="truncate text-[#fafafa]">
                                &gt; GET /v1/users/admin/export{' '}
                                <span className="text-[#ef4444]">
                                    [403 Bypass Attempted]
                                </span>
                            </div>
                            <div className="truncate text-[#a1a1aa]/70">
                                &gt; POST /v1/auth/refresh{' '}
                                <span className="text-[#34d399]">
                                    [200 Token Validated]
                                </span>
                            </div>
                            <div className="truncate text-[#a1a1aa]/50">
                                &gt; PUT /v1/tenants/992/policies{' '}
                                <span className="text-[#a78bfa]">
                                    [Testing SQLi vectors...]
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setIsPaused((v) => !v)}
                                className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2.5 text-xs font-semibold text-[#fafafa] shadow-sm transition-all hover:bg-[#1e1e22]"
                            >
                                <span className="material-symbols-outlined text-[16px]">
                                    {isPaused ? 'play_arrow' : 'pause'}
                                </span>
                                <span>
                                    {isPaused ? 'Resume Audit' : 'Pause Audit'}
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsStopped(true)}
                                className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#3b1111] px-3 py-2.5 text-xs font-semibold text-[#fca5a5] shadow-sm transition-all hover:bg-[#3b1111]/80"
                            >
                                <span className="material-symbols-outlined text-[16px]">
                                    stop_circle
                                </span>
                                <span>Stop Scan</span>
                            </button>
                        </div>
                    </section>

                    {/* Recent Completed Scans Card */}
                    <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                                    history
                                </span>
                                <h3 className="text-sm font-semibold text-[#fafafa]">
                                    Recent Completed Scans
                                </h3>
                            </div>
                            <Link
                                href="/vulnerability"
                                prefetch
                                className="font-mono text-[11px] text-[#a78bfa] hover:underline"
                            >
                                View History
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                        <span className="material-symbols-outlined text-[18px] text-[#34d399]">
                                            check_circle
                                        </span>
                                    </div>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate font-mono text-xs font-semibold text-[#fafafa]">
                                            staging-auth.corp
                                        </span>
                                        <span className="text-[11px] text-[#a1a1aa]">
                                            2h ago • 0 Vulnerabilities
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    href="/vulnerability"
                                    prefetch
                                    className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    View Findings
                                </Link>
                            </div>

                            <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                        <span className="material-symbols-outlined text-[18px] text-[#ef4444]">
                                            warning
                                        </span>
                                    </div>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate font-mono text-xs font-semibold text-[#fafafa]">
                                            mesh.k8s.internal
                                        </span>
                                        <span className="text-[11px] text-[#a1a1aa]">
                                            5h ago •{' '}
                                            <span className="font-medium text-[#ef4444]">
                                                3 High
                                            </span>
                                            , 1 Med
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    href="/vulnerability"
                                    prefetch
                                    className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    View Findings
                                </Link>
                            </div>

                            <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                        <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                            info
                                        </span>
                                    </div>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate font-mono text-xs font-semibold text-[#fafafa]">
                                            billing-adapter.corp
                                        </span>
                                        <span className="text-[11px] text-[#a1a1aa]">
                                            Yesterday • 2 Medium
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    href="/vulnerability"
                                    prefetch
                                    className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    View Findings
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
