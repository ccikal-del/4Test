import { Head } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type Profile = 'Quick OWASP' | 'API Security' | 'Full Deep Scan';

const profiles: { name: Profile; duration: string; description: string }[] = [
    {
        name: 'Quick OWASP',
        duration: '~15 mins',
        description: 'Lightweight header, transport layer, and CORS configuration checks.',
    },
    {
        name: 'API Security',
        duration: '~45 mins',
        description: 'Authentication, authorization, API schema, and configuration checks.',
    },
    {
        name: 'Full Deep Scan',
        duration: '~3 hours',
        description: 'Comprehensive review of approved application security test coverage.',
    },
];

const owaspChecks = [
    ['A01: Broken Access Control (BOLA)', 'IDOR and authorization-boundary checks'],
    ['A02: Cryptographic Failures', 'Weak ciphers, expired certificates, and exposed keys'],
    ['A03: Injection (SQL / Command)', 'Input validation and injection-risk checks'],
    ['A05: Security Misconfiguration', 'Default settings and verbose error disclosures'],
    ['A06: Outdated Vulnerable Components', 'Dependency and software-version review'],
    ['A10: Server-Side Request Forgery', 'Server-side request boundary review'],
] as const;

function Icon({ children, className = '' }: { children: string; className?: string }) {
    return <span className={`material-symbols-outlined ${className}`}>{children}</span>;
}

function ScanCenterPage() {
    const [target, setTarget] = useState('api-core');
    const [profile, setProfile] = useState<Profile>('Quick OWASP');
    const [throttle, setThrottle] = useState(50);
    const [checks, setChecks] = useState<boolean[]>(owaspChecks.map(() => true));
    const [paused, setPaused] = useState(false);
    const [scanStatus, setScanStatus] = useState<'idle' | 'started' | 'paused' | 'stopped'>('idle');
    const [notice, setNotice] = useState('');

    const allChecked = checks.every(Boolean);

    const toggleAllChecks = () => {
        setChecks(owaspChecks.map(() => !allChecked));
    };

    const startDemoScan = () => {
        setScanStatus('started');
        setPaused(false);
        setNotice('Demo scan started. No network requests were sent.');
    };

    const togglePause = () => {
        const nextPaused = !paused;
        setPaused(nextPaused);
        setScanStatus(nextPaused ? 'paused' : 'started');
        setNotice(nextPaused ? 'Demo audit paused.' : 'Demo audit resumed.');
    };

    const stopDemoScan = () => {
        setPaused(false);
        setScanStatus('stopped');
        setNotice('Demo scan stopped. No network requests were sent.');
    };

    return (
        <>
            <Head title="Scan Center & Automation" />
            <div className="min-h-screen bg-[#09090b] font-['Geist'] text-[#fafafa] antialiased">
                <aside className="fixed left-0 top-0 z-50 hidden h-full w-64 flex-col justify-between bg-[#0f0f12] shadow-[0_1px_8px_rgba(0,0,0,0.25)] lg:flex">
                    <div>
                        <div className="flex h-16 items-center gap-3 px-6">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7c3aed] text-[#ede9fe]">
                                <Icon className="text-[20px]">security</Icon>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-base font-bold tracking-tight">PentestHub</span>
                                <span className="mt-1 text-[11px] uppercase tracking-wider text-[#34d399]">AegisSec v2.4</span>
                            </div>
                        </div>
                        <nav className="mt-4 flex flex-col gap-1 px-3">
                            {[
                                ['dashboard', 'Dashboard', 'dashboard'],
                                ['hub', 'Targets', 'targets'],
                                ['radar', 'Scan Center', 'scan-center'],
                                ['bug_report', 'Vulnerabilities', 'vulnerabilities'],
                                ['description', 'Reports', 'reports'],
                                ['settings', 'Settings', 'settings'],
                            ].map(([icon, label, key]) => (
                                <a
                                    key={key}
                                    href="#"
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                        key === 'scan-center'
                                            ? 'bg-[#1e1e22] font-semibold text-[#a78bfa]'
                                            : 'text-[#a1a1aa] hover:bg-[#121215] hover:text-white'
                                    }`}
                                >
                                    <Icon className="text-[20px]">{icon}</Icon>
                                    {label}
                                </a>
                            ))}
                        </nav>
                    </div>
                    <div className="m-3 rounded-lg bg-[#121215] p-4">
                        <div className="mb-2 flex items-center justify-between">
                            <span className="text-[11px] font-medium uppercase tracking-wider text-[#a1a1aa]">Target Scope</span>
                            <span className="text-[11px] font-medium text-[#34d399]">Active</span>
                        </div>
                        <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e22]">
                            <div className="h-full w-3/4 rounded-full bg-[#34d399]" />
                        </div>
                        <p className="text-[11px] text-[#a1a1aa]">18 of 24 assets validated</p>
                    </div>
                </aside>

                <div className="lg:pl-64">
                    <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#27272a] bg-[#0c0c0f]/90 px-4 backdrop-blur-xl lg:left-64 lg:px-8">
                        <div className="relative w-full max-w-md">
                            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#a1a1aa]">search</Icon>
                            <input
                                className="h-9 w-full rounded-lg bg-[#121215] pl-9 pr-4 text-xs text-white placeholder:text-[#71717a] focus:outline-none focus:ring-1 focus:ring-[#a78bfa]"
                                placeholder="Search target, vulnerability, or project..."
                            />
                        </div>
                        <div className="ml-4 flex shrink-0 items-center gap-4 xl:gap-6">
                            <div className="hidden items-center gap-2 rounded bg-[#0f0f12] px-3 py-1 font-mono text-xs xl:flex">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#34d399]" />
                                <span>10.150.0.1</span><span className="text-[#71717a]">•</span>
                                <span className="text-[#a1a1aa]">RFC-1918 Enforced</span>
                            </div>
                            <button type="button" aria-label="Notifications" className="relative rounded-lg p-1.5 text-[#a1a1aa] hover:bg-[#121215] hover:text-white">
                                <Icon className="text-[20px]">notifications</Icon>
                                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#ef4444]" />
                            </button>
                            <div className="flex items-center gap-3 border-l border-[#27272a] pl-3">
                                <div className="hidden text-right sm:block">
                                    <div className="text-xs font-medium">Jane Doe</div>
                                    <div className="text-[11px] text-[#71717a]">Security Lead</div>
                                </div>
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a78bfa] text-[#0a0012]">
                                    <Icon className="text-[18px]">person</Icon>
                                </div>
                            </div>
                        </div>
                    </header>

                    <main className="min-h-screen bg-[#09090b] px-4 pb-16 pt-20 sm:px-6 lg:px-8">
                        <div className="flex w-full flex-col pb-16">
                            <div className="mb-8 flex flex-col justify-between gap-6 pt-4 lg:flex-row lg:items-end">
                                <div className="flex max-w-2xl flex-col">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#34d399]">DAST ENGINE • ACTIVE</span>
                                        <span className="font-mono text-[11px] text-[#a1a1aa]/60">NODE: cluster-us-east-4a</span>
                                    </div>
                                    <h1 className="text-3xl font-bold leading-tight tracking-tight">Scan Center &amp; Automation</h1>
                                    <p className="mt-1 text-sm text-[#a1a1aa]">Automated OWASP Top 10 scanner configuration and profile manager for authorized internal assets.</p>
                                </div>
                                <div className="flex items-center gap-3 self-start lg:self-auto">
                                    <button type="button" onClick={() => setNotice('Global policy settings are a UI demo.')} className="flex items-center gap-2 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-all hover:bg-[#27272a]">
                                        <Icon className="text-[17px] text-[#a1a1aa]">policy</Icon>Global Policy
                                    </button>
                                    <button type="button" onClick={startDemoScan} className="flex items-center gap-2 rounded-lg bg-[#a78bfa] px-4 py-2 text-xs font-semibold tracking-wide text-[#0a0012] shadow-md transition-all hover:bg-[#8b5cf6]">
                                        <Icon className="text-[17px]">flash_on</Icon>Quick Scan All
                                    </button>
                                </div>
                            </div>

                            {notice && (
                                <div role="status" className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#121215] px-4 py-3 text-xs text-[#a1a1aa]">
                                    <span>{notice}</span>
                                    <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">
                                        <Icon className="text-[16px]">close</Icon>
                                    </button>
                                </div>
                            )}

                            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                                <div className="flex flex-col gap-6 lg:col-span-7">
                                    <section className="relative flex flex-col gap-7 overflow-hidden rounded-xl bg-[#121215] p-5 shadow-sm sm:p-6">
                                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#a78bfa]/5 blur-3xl" />
                                        <div className="relative flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#18181b] text-[#a78bfa]">
                                                    <Icon className="text-[18px]">tune</Icon>
                                                </div>
                                                <h2 className="text-base font-semibold tracking-tight">New Scan Configuration</h2>
                                            </div>
                                            <span className="font-mono text-[11px] uppercase text-[#a1a1aa]/80">Engine Rev. 2024.11</span>
                                        </div>

                                        <div className="relative flex flex-col gap-2.5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <label htmlFor="target-asset" className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">
                                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">1</span>
                                                    Target Internal Asset
                                                </label>
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e22] px-2 py-0.5 text-[11px] font-medium text-[#34d399]">
                                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d399]" />Safe Mode Active
                                                </span>
                                            </div>
                                            <div className="relative">
                                                <select id="target-asset" value={target} onChange={(event) => setTarget(event.target.value)} className="w-full cursor-pointer appearance-none rounded-lg bg-[#0f0f12] px-3.5 py-3 pr-10 font-mono text-xs text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-[#a78bfa]">
                                                    <option value="api-core">http://internal-api.local (Core Gateway • 10.14.2.18)</option>
                                                    <option value="auth-vault">https://vault.internal.corp (Identity Service • 10.14.5.12)</option>
                                                    <option value="billing-mesh">http://billing-mesh.local (Payment Pipeline • 10.14.8.99)</option>
                                                    <option value="k8s-ingress">https://ingress.internal-k8s.net (Edge Router • 10.14.0.1)</option>
                                                </select>
                                                <Icon className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-[#a1a1aa]">keyboard_arrow_down</Icon>
                                            </div>
                                            <p className="font-mono text-[11px] text-[#a1a1aa]/70">Demo configuration only. Use approved assets and verify scope before any real assessment.</p>
                                        </div>

                                        <div className="relative flex flex-col gap-3">
                                            <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">
                                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">2</span>
                                                Choose Scan Profile
                                            </label>
                                            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                                {profiles.map((item) => {
                                                    const selected = profile === item.name;
                                                    return (
                                                        <button
                                                            key={item.name}
                                                            type="button"
                                                            aria-pressed={selected}
                                                            onClick={() => setProfile(item.name)}
                                                            className={`relative flex flex-col justify-between gap-4 overflow-hidden rounded-lg p-4 text-left shadow-sm transition-all ${
                                                                selected
                                                                    ? 'bg-[#18181b] ring-1 ring-[#a78bfa]/60'
                                                                    : 'bg-[#0f0f12] hover:bg-[#18181b]'
                                                            }`}
                                                        >
                                                            <div className="flex items-start justify-between">
                                                                <div className="flex flex-col">
                                                                    <span className="text-sm font-semibold">{item.name}</span>
                                                                    <span className={`mt-0.5 font-mono text-[11px] ${selected ? 'text-[#34d399]' : 'text-[#a1a1aa]'}`}>{item.duration}</span>
                                                                </div>
                                                                <span className={`flex h-5 w-5 items-center justify-center rounded-full ${selected ? 'bg-[#a78bfa] text-[#0a0012]' : 'bg-[#27272a] text-transparent'}`}>
                                                                    <Icon className="text-[14px]">check</Icon>
                                                                </span>
                                                            </div>
                                                            <p className="text-xs leading-relaxed text-[#a1a1aa]">{item.description}</p>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="relative flex flex-col gap-3 rounded-lg bg-[#0f0f12] p-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <label htmlFor="throttle-slider" className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">
                                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#a78bfa]">3</span>
                                                    Network Throttle Protection
                                                </label>
                                                <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#34d399]">INTERNAL PROTECTED</span>
                                            </div>
                                            <div className="flex items-center gap-4 pt-1">
                                                <input id="throttle-slider" type="range" min={10} max={250} step={10} value={throttle} onChange={(event) => setThrottle(Number(event.target.value))} className="h-2 w-full cursor-pointer accent-[#a78bfa]" />
                                                <div className="min-w-[90px] text-right">
                                                    <span className="font-mono text-sm font-bold">{throttle}</span>
                                                    <span className="ml-1 font-mono text-xs text-[#a1a1aa]">req/sec</span>
                                                </div>
                                            </div>
                                            <div className="flex justify-between font-mono text-[11px] text-[#a1a1aa]/70">
                                                <span>Low impact (10/s)</span><span>Production Safe (50/s)</span><span>Aggressive (250/s)</span>
                                            </div>
                                        </div>

                                        <div className="relative flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                                            <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
                                                <Icon className="text-[16px] text-[#34d399]">verified_user</Icon>
                                                <span>Policy check passed. Demo mode is enabled.</span>
                                            </div>
                                            <button type="button" onClick={startDemoScan} className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#a78bfa] px-6 py-3 text-xs font-semibold tracking-wide text-[#0a0012] shadow-md transition-all hover:bg-[#8b5cf6] sm:w-auto">
                                                <Icon className="text-[18px]">rocket_launch</Icon>Start Security Scan
                                            </button>
                                        </div>
                                    </section>

                                    <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-5 shadow-sm sm:p-6">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <Icon className="text-[18px] text-[#a78bfa]">checklist</Icon>
                                                <h3 className="text-sm font-semibold">OWASP Top 10 Check Scope</h3>
                                            </div>
                                            <button type="button" onClick={toggleAllChecks} className="font-mono text-[11px] text-[#a78bfa] hover:underline">
                                                {allChecked ? 'Deselect All' : 'Select All'}
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-2">
                                            {owaspChecks.map(([title, description], index) => (
                                                <label key={title} className="flex cursor-pointer select-none items-center gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]">
                                                    <input
                                                        type="checkbox"
                                                        checked={checks[index]}
                                                        onChange={(event) => setChecks((previous) => previous.map((value, i) => i === index ? event.target.checked : value))}
                                                        className="h-4 w-4 cursor-pointer rounded accent-[#a78bfa]"
                                                    />
                                                    <span className="flex min-w-0 flex-col">
                                                        <span className="truncate text-xs font-medium">{title}</span>
                                                        <span className="truncate text-[11px] text-[#a1a1aa]">{description}</span>
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        <p className="text-[11px] text-[#71717a]">{checks.filter(Boolean).length} of {checks.length} checks selected.</p>
                                    </section>
                                </div>

                                <div className="flex flex-col gap-6 lg:col-span-5">
                                    <section className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-[#121215] p-5 shadow-sm sm:p-6">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <span className="relative flex h-2.5 w-2.5">
                                                    <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${scanStatus === 'paused' || scanStatus === 'stopped' ? 'bg-[#71717a]' : 'animate-ping bg-[#34d399]'}`} />
                                                    <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${scanStatus === 'paused' || scanStatus === 'stopped' ? 'bg-[#71717a]' : 'bg-[#34d399]'}`} />
                                                </span>
                                                <h2 className="text-base font-semibold">Running Active Audit</h2>
                                            </div>
                                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-xs text-[#a1a1aa]">PID #9482</span>
                                        </div>

                                        <div className="flex flex-col gap-1 rounded-lg bg-[#0f0f12] p-3.5 font-mono">
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="truncate font-semibold">http://internal-api.local/v1</span>
                                                <span className="shrink-0 text-[11px] text-[#34d399]">200 OK • Demo</span>
                                            </div>
                                            <div className="truncate text-[11px] text-[#a1a1aa]">Target Gateway • Profile: API Security Fuzzing</div>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-baseline justify-between">
                                                <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">Audit Execution</span>
                                                <span className="text-2xl font-bold">68<span className="text-xs font-normal text-[#a78bfa]">%</span></span>
                                            </div>
                                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#09090b] p-0.5">
                                                <div className="h-full w-[68%] rounded-full bg-[#a78bfa] shadow-sm transition-all duration-500" />
                                            </div>
                                            <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#a1a1aa]">
                                                <div className="flex items-center gap-1.5"><Icon className="text-[15px]">schedule</Icon>Elapsed: 18m 24s</div>
                                                <span>Checks: <strong className="font-semibold text-white">816</strong> / 1200</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 pt-1">
                                            <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">Realtime Discovered Findings</span>
                                            <div className="grid grid-cols-3 gap-2">
                                                {[
                                                    ['High', '1', 'BOLA', 'text-[#ef4444]'],
                                                    ['Medium', '2', 'CORS', 'text-[#a78bfa]'],
                                                    ['Low', '0', 'Clear', 'text-[#71717a]'],
                                                ].map(([label, count, detail, color]) => (
                                                    <div key={label} className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                                        <span className={`font-mono text-[11px] uppercase tracking-wider ${color}`}>{label}</span>
                                                        <div className="mt-1 flex items-baseline gap-1.5">
                                                            <span className="text-xl font-bold">{count}</span>
                                                            <span className={`font-mono text-[11px] ${color}`}>{detail}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5 rounded-lg bg-[#09090b] p-3 font-mono text-[11px] text-[#a1a1aa]/80">
                                            <div className="flex items-center justify-between pb-1 text-[#71717a]">
                                                <span>LIVE AUDIT TAIL</span><span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                            </div>
                                            <div className="truncate text-white">&gt; Authorization boundary check <span className="text-[#ef4444]">[403 expected]</span></div>
                                            <div className="truncate">&gt; Authentication session check <span className="text-[#34d399]">[validated]</span></div>
                                            <div className="truncate">&gt; Input validation review <span className="text-[#a78bfa]">[demo running]</span></div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pt-2">
                                            <button type="button" onClick={togglePause} disabled={scanStatus === 'stopped'} className="flex items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2.5 text-xs font-semibold shadow-sm transition-all hover:bg-[#27272a] disabled:cursor-not-allowed disabled:opacity-50">
                                                <Icon className="text-[16px]">{paused ? 'play_arrow' : 'pause'}</Icon>{paused ? 'Resume Audit' : 'Pause Audit'}
                                            </button>
                                            <button type="button" onClick={stopDemoScan} disabled={scanStatus === 'stopped'} className="flex items-center justify-center gap-1.5 rounded-lg bg-[#3b1111] px-3 py-2.5 text-xs font-semibold text-[#fca5a5] shadow-sm transition-all hover:bg-[#4b1515] disabled:cursor-not-allowed disabled:opacity-50">
                                                <Icon className="text-[16px]">stop_circle</Icon>Stop Scan
                                            </button>
                                        </div>
                                        {scanStatus !== 'idle' && (
                                            <p className="text-[11px] text-[#a1a1aa]">
                                                Demo state: <span className="font-semibold text-white">{scanStatus}</span>
                                            </p>
                                        )}
                                    </section>

                                    <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-5 shadow-sm sm:p-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Icon className="text-[18px] text-[#a1a1aa]">history</Icon>
                                                <h3 className="text-sm font-semibold">Recent Completed Scans</h3>
                                            </div>
                                            <a className="font-mono text-[11px] text-[#a78bfa] hover:underline" href="#">View History</a>
                                        </div>
                                        <div className="flex flex-col gap-2.5">
                                            {[
                                                ['check_circle', 'text-[#34d399]', 'staging-auth.corp', '2h ago • 0 Vulnerabilities', 'View Findings'],
                                                ['warning', 'text-[#ef4444]', 'mesh.k8s.internal', '5h ago • 3 High, 1 Med', 'View Findings'],
                                                ['info', 'text-[#a78bfa]', 'billing-adapter.corp', 'Yesterday • 2 Medium', 'View Findings'],
                                            ].map(([icon, color, host, detail, action]) => (
                                                <div key={host} className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                                            <Icon className={`text-[18px] ${color}`}>{icon}</Icon>
                                                        </div>
                                                        <div className="flex min-w-0 flex-col">
                                                            <span className="truncate font-mono text-xs font-semibold">{host}</span>
                                                            <span className="text-[11px] text-[#a1a1aa]">{detail}</span>
                                                        </div>
                                                    </div>
                                                    <a className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]" href="#">{action}</a>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </div>
                            </div>
                            <p className="mt-6 text-center text-[11px] text-[#71717a]">Interface preview only — scan controls do not send network traffic or perform security testing.</p>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}

ScanCenterPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;

export default ScanCenterPage;
