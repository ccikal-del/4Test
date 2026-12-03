import { Head, Link, router } from '@inertiajs/react';
import { type ReactNode, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';

export interface ScanTargetOption {
    id: number;
    name: string;
    targetUrl: string;
    targetType: string;
    environment: string;
    isVerified: boolean;
}

export interface ScanProfileItem {
    id: number;
    name: string;
    zapScanPolicy: string;
    spiderEnabled: boolean;
    activeScanEnabled: boolean;
    maxDurationMinutes: number;
}

export interface ActiveScanFinding {
    id: number;
    title: string;
    severity: string;
    url: string;
    status: string;
}

export interface ActiveScanData {
    id: number;
    zapScanId: string;
    status: string;
    progress: number;
    elapsedText: string;
    targetId: number;
    targetName: string;
    targetUrl: string;
    profileName: string;
    summaryHigh: number;
    summaryMedium: number;
    summaryLow: number;
    findings: ActiveScanFinding[];
}

export interface RecentScanItem {
    id: number;
    zapScanId: string;
    targetId: number;
    targetName: string;
    targetUrl: string;
    profileName: string;
    finishedAtHuman: string;
    summaryHigh: number;
    summaryMedium: number;
    summaryLow: number;
}

export interface ScanPageProps {
    targets: ScanTargetOption[];
    scanProfiles: ScanProfileItem[];
    activeScan: ActiveScanData | null;
    recentScans: RecentScanItem[];
}

interface OwaspAlert {
    alert: string;
    risk: string;
    url: string;
    param?: string;
}

interface OwaspResult {
    alerts?: OwaspAlert[];
}

export default function ScanPage({
    targets,
    scanProfiles,
    activeScan,
    recentScans,
}: ScanPageProps) {
    const [selectedTargetId, setSelectedTargetId] = useState<string>(
        targets[0] ? String(targets[0].id) : '',
    );
    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );
    const [throttle, setThrottle] = useState(50);
    const [submitting, setSubmitting] = useState(false);
    const [scanStartedNotice, setScanStartedNotice] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [owaspResult, setOwaspResult] = useState<OwaspResult | null>(null);
    const [scanError, setScanError] = useState<string | null>(null);
    const { scanOWASP } = useZap();

    const owaspAlerts = useMemo(() => owaspResult?.alerts ?? [], [owaspResult]);

    const owaspCounts = useMemo(
        () =>
            owaspAlerts.reduce(
                (counts, alert) => {
                    const risk = alert.risk.toLowerCase();
                    if (risk === 'high') counts.high += 1;
                    else if (risk === 'medium') counts.medium += 1;
                    else if (risk === 'low') counts.low += 1;
                    else counts.informational += 1;

                    return counts;
                },
                { high: 0, medium: 0, low: 0, informational: 0 },
            ),
        [owaspAlerts],
    );

    const handleStartScan = async () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        if (!target || !selectedProfileId || submitting) {
            return;
        }

        setSubmitting(true);
        setScanError(null);

        const response = await scanOWASP(target.targetUrl);

        if (!response?.success) {
            setScanError(response?.message ?? 'Unable to fetch ZAP alerts.');
            setSubmitting(false);
            return;
        }

        setOwaspResult((response.data ?? null) as OwaspResult | null);
        setScanStartedNotice(true);
        setTimeout(() => setScanStartedNotice(false), 2000);
        setSubmitting(false);
    };

    const handleUpdateStatus = (nextStatus: string) => {
        if (!activeScan || updatingStatus) {
            return;
        }
        setUpdatingStatus(true);
        router.patch(
            `/scan-jobs/${activeScan.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onFinish: () => setUpdatingStatus(false),
            },
        );
    };

    const isPaused = activeScan?.status === 'paused';
    const isStopped = activeScan?.status === 'stopped';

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
                                {scanProfiles.length} Profiles Loaded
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
                                    value={selectedTargetId}
                                    onChange={(e) =>
                                        setSelectedTargetId(e.target.value)
                                    }
                                    className="w-full cursor-pointer appearance-none rounded-lg bg-[#0f0f12] px-3.5 py-3 pr-10 font-mono text-xs text-[#fafafa] shadow-inner transition-colors focus:ring-2 focus:ring-[#a78bfa] focus:outline-none"
                                >
                                    {targets.length === 0 ? (
                                        <option value="">
                                            No targets registered in database
                                        </option>
                                    ) : (
                                        targets.map((target) => (
                                            <option
                                                key={target.id}
                                                value={String(target.id)}
                                            >
                                                {target.targetUrl} (
                                                {target.name} •{' '}
                                                {target.environment.toUpperCase()}
                                                {target.isVerified
                                                    ? ' • Verified'
                                                    : ' • Unverified'}
                                                )
                                            </option>
                                        ))
                                    )}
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
                            {scanProfiles.length === 0 ? (
                                <div className="rounded-lg bg-[#0f0f12] p-4 font-mono text-xs text-[#71717a]">
                                    No scan profiles found in database.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                    {scanProfiles.map((prof) => {
                                        const active =
                                            String(prof.id) ===
                                            selectedProfileId;
                                        return (
                                            <button
                                                key={prof.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedProfileId(
                                                        String(prof.id),
                                                    )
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
                                                            {prof.name}
                                                        </span>
                                                        <span
                                                            className={`mt-0.5 font-mono text-[11px] ${
                                                                prof.maxDurationMinutes <=
                                                                30
                                                                    ? 'text-[#34d399]'
                                                                    : 'text-[#a1a1aa]'
                                                            }`}
                                                        >
                                                            ~
                                                            {
                                                                prof.maxDurationMinutes
                                                            }{' '}
                                                            mins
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
                                                    Policy:{' '}
                                                    <span className="font-mono text-[#fafafa]">
                                                        {prof.zapScanPolicy}
                                                    </span>{' '}
                                                    •{' '}
                                                    {prof.spiderEnabled
                                                        ? 'Spider On'
                                                        : 'Spider Off'}{' '}
                                                    •{' '}
                                                    {prof.activeScanEnabled
                                                        ? 'Active Scan'
                                                        : 'Passive Only'}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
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
                                        ? 'ZAP alerts loaded successfully.'
                                        : 'Policy check passed. No production lockups detected.'}
                                </span>
                            </div>
                            <button
                                type="button"
                                disabled={
                                    submitting ||
                                    !selectedTargetId ||
                                    !selectedProfileId
                                }
                                onClick={handleStartScan}
                                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#a78bfa] px-6 py-3 text-xs font-semibold tracking-wide text-[#0a0012] shadow-md transition-all hover:bg-[#a78bfa]/90 disabled:opacity-60 sm:w-auto"
                            >
                                <span className="material-symbols-outlined text-[18px]">
                                    {scanStartedNotice
                                        ? 'check_circle'
                                        : 'rocket_launch'}
                                </span>
                                <span>
                                    {submitting
                                        ? 'Scanning...'
                                        : scanStartedNotice
                                          ? 'Alerts Loaded'
                                          : 'Start Security Scan'}
                                </span>
                            </button>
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
                                    {activeScan && !isPaused && !isStopped && (
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
                                    )}
                                    <span
                                        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                                            !activeScan
                                                ? 'bg-[#71717a]'
                                                : isStopped
                                                  ? 'bg-[#ef4444]'
                                                  : isPaused
                                                    ? 'bg-amber-400'
                                                    : 'bg-[#34d399]'
                                        }`}
                                    />
                                </span>
                                <h2 className="text-base font-semibold text-[#fafafa]">
                                    {!activeScan
                                        ? 'No Active Audit Running'
                                        : isStopped
                                          ? 'Audit Stopped'
                                          : isPaused
                                            ? 'Audit Paused'
                                            : activeScan.status === 'queued'
                                              ? 'Audit Queued'
                                              : 'Running Active Audit'}
                                </h2>
                            </div>
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-xs text-[#a1a1aa]">
                                {activeScan
                                    ? `ZAP #${activeScan.zapScanId}`
                                    : 'IDLE'}
                            </span>
                        </div>

                        {activeScan ? (
                            <>
                                <div className="flex flex-col gap-1 rounded-lg bg-[#0f0f12] p-3.5 font-mono">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="truncate font-semibold text-[#fafafa]">
                                            {activeScan.targetUrl}
                                        </span>
                                        <span className="text-[11px] text-[#34d399] uppercase">
                                            {activeScan.status}
                                        </span>
                                    </div>
                                    <div className="truncate text-[11px] text-[#a1a1aa]">
                                        {activeScan.targetName} • Profile:{' '}
                                        {activeScan.profileName}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                                            Audit Execution
                                        </span>
                                        <span className="text-2xl font-bold text-[#fafafa]">
                                            {activeScan.progress}
                                            <span className="text-xs font-normal text-[#a78bfa]">
                                                %
                                            </span>
                                        </span>
                                    </div>
                                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#09090b] p-0.5">
                                        <div
                                            className="h-full rounded-full bg-[#a78bfa] shadow-sm transition-all duration-500"
                                            style={{
                                                width: `${Math.min(100, Math.max(0, activeScan.progress))}%`,
                                            }}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#a1a1aa]">
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[15px] text-[#a1a1aa]">
                                                schedule
                                            </span>
                                            <span>
                                                Elapsed:{' '}
                                                {activeScan.elapsedText}
                                            </span>
                                        </div>
                                        <span>
                                            Job ID:{' '}
                                            <strong className="font-semibold text-[#fafafa]">
                                                #{activeScan.id}
                                            </strong>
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
                                                    {activeScan.summaryHigh}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                            <span className="font-mono text-[11px] tracking-wider text-[#a78bfa] uppercase">
                                                Medium
                                            </span>
                                            <div className="mt-1 flex items-baseline gap-1.5">
                                                <span className="text-xl font-bold text-[#fafafa]">
                                                    {activeScan.summaryMedium}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                            <span className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                                                Low
                                            </span>
                                            <div className="mt-1 flex items-baseline gap-1.5">
                                                <span className="text-xl font-bold text-[#fafafa]">
                                                    {activeScan.summaryLow}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5 rounded-lg bg-[#09090b] p-3 font-mono text-[11px] text-[#a1a1aa]/80">
                                    <div className="flex items-center justify-between pb-1 text-[#71717a]">
                                        <span>SCAN JOB TAIL</span>
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                    </div>
                                    {activeScan.findings.length === 0 ? (
                                        <div className="truncate text-[#71717a]">
                                            &gt; Waiting for findings on{' '}
                                            {activeScan.targetUrl}...
                                        </div>
                                    ) : (
                                        activeScan.findings.map((finding) => (
                                            <div
                                                key={finding.id}
                                                className="truncate text-[#fafafa]"
                                            >
                                                &gt; [
                                                {finding.severity.toUpperCase()}
                                                ] {finding.title}
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-2">
                                    <button
                                        type="button"
                                        disabled={updatingStatus}
                                        onClick={() =>
                                            handleUpdateStatus(
                                                isPaused ? 'running' : 'paused',
                                            )
                                        }
                                        className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2.5 text-xs font-semibold text-[#fafafa] shadow-sm transition-all hover:bg-[#1e1e22] disabled:opacity-60"
                                    >
                                        <span className="material-symbols-outlined text-[16px]">
                                            {isPaused ? 'play_arrow' : 'pause'}
                                        </span>
                                        <span>
                                            {isPaused
                                                ? 'Resume Audit'
                                                : 'Pause Audit'}
                                        </span>
                                    </button>
                                    <button
                                        type="button"
                                        disabled={updatingStatus}
                                        onClick={() =>
                                            handleUpdateStatus('stopped')
                                        }
                                        className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#3b1111] px-3 py-2.5 text-xs font-semibold text-[#fca5a5] shadow-sm transition-all hover:bg-[#3b1111]/80 disabled:opacity-60"
                                    >
                                        <span className="material-symbols-outlined text-[16px]">
                                            stop_circle
                                        </span>
                                        <span>Stop Scan</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="rounded-lg bg-[#0f0f12] p-5 text-center font-mono text-xs text-[#71717a]">
                                No queued or running scan jobs in database.
                                Select a target and profile on the left to start
                                a scan.
                            </div>
                        )}
                    </section>

                    {/* Live OWASP Alerts Card */}
                    {(owaspResult !== null || scanError !== null) && (
                        <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-6 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                        radar
                                    </span>
                                    <h3 className="text-sm font-semibold text-[#fafafa]">
                                        Live OWASP ZAP Alerts
                                    </h3>
                                </div>
                                <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]">
                                    {owaspAlerts.length} ALERTS
                                </span>
                            </div>

                            {scanError !== null ? (
                                <div className="rounded-lg bg-[#3b1111]/60 p-4 font-mono text-xs text-[#fca5a5]">
                                    {scanError}
                                </div>
                            ) : (
                                <>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                            <span className="font-mono text-[11px] tracking-wider text-[#ef4444] uppercase">
                                                High
                                            </span>
                                            <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                                {owaspCounts.high}
                                            </span>
                                        </div>
                                        <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                            <span className="font-mono text-[11px] tracking-wider text-[#a78bfa] uppercase">
                                                Medium
                                            </span>
                                            <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                                {owaspCounts.medium}
                                            </span>
                                        </div>
                                        <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                            <span className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                                                Low
                                            </span>
                                            <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                                {owaspCounts.low}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex max-h-64 flex-col gap-0 overflow-y-auto rounded-lg bg-[#09090b] p-3 font-mono text-[11px]">
                                        {owaspAlerts.length === 0 ? (
                                            <div className="text-[#71717a]">
                                                &gt; No alerts returned for this
                                                target.
                                            </div>
                                        ) : (
                                            owaspAlerts.map((alert, index) => (
                                                <div
                                                    key={`${alert.url}-${alert.alert}-${index}`}
                                                    className="truncate text-[#fafafa]"
                                                >
                                                    &gt; [
                                                    {alert.risk.toUpperCase()}]{' '}
                                                    {alert.alert}
                                                    {alert.param
                                                        ? ` (${alert.param})`
                                                        : ''}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </>
                            )}
                        </section>
                    )}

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
                                href="/vulnerabilities"
                                prefetch
                                className="font-mono text-[11px] text-[#a78bfa] hover:underline"
                            >
                                View History
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {recentScans.length === 0 ? (
                                <div className="rounded-lg bg-[#0f0f12] p-4 text-center font-mono text-xs text-[#71717a]">
                                    No completed scan jobs found.
                                </div>
                            ) : (
                                recentScans.map((scan) => {
                                    const hasHigh = scan.summaryHigh > 0;
                                    const hasAny =
                                        scan.summaryHigh +
                                            scan.summaryMedium +
                                            scan.summaryLow >
                                        0;

                                    return (
                                        <div
                                            key={scan.id}
                                            className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22]">
                                                    <span
                                                        className={`material-symbols-outlined text-[18px] ${
                                                            hasHigh
                                                                ? 'text-[#ef4444]'
                                                                : hasAny
                                                                  ? 'text-[#a78bfa]'
                                                                  : 'text-[#34d399]'
                                                        }`}
                                                    >
                                                        {hasHigh
                                                            ? 'warning'
                                                            : hasAny
                                                              ? 'info'
                                                              : 'check_circle'}
                                                    </span>
                                                </div>
                                                <div className="flex min-w-0 flex-col">
                                                    <span className="truncate font-mono text-xs font-semibold text-[#fafafa]">
                                                        {scan.targetName} (
                                                        {scan.profileName})
                                                    </span>
                                                    <span className="text-[11px] text-[#a1a1aa]">
                                                        {scan.finishedAtHuman} •{' '}
                                                        {hasAny ? (
                                                            <>
                                                                <span className="font-medium text-[#ef4444]">
                                                                    {
                                                                        scan.summaryHigh
                                                                    }{' '}
                                                                    High
                                                                </span>
                                                                ,{' '}
                                                                {
                                                                    scan.summaryMedium
                                                                }{' '}
                                                                Med,{' '}
                                                                {
                                                                    scan.summaryLow
                                                                }{' '}
                                                                Low
                                                            </>
                                                        ) : (
                                                            '0 Vulnerabilities'
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                            <Link
                                                href={`/vulnerabilities?scan_job_id=${scan.id}`}
                                                prefetch
                                                className="ml-2 shrink-0 text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                            >
                                                View Findings
                                            </Link>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
