import type { Dispatch, SetStateAction } from 'react';
import type { ScanTargetOption, ScanProfileItem } from '@/features/scan/type/scan';

interface ScanConfigurationSectionProps {
    targets: ScanTargetOption[];
    scanProfiles: ScanProfileItem[];
    selectedTargetId: string;
    setSelectedTargetId: Dispatch<SetStateAction<string>>;
    selectedProfileId: string;
    setSelectedProfileId: Dispatch<SetStateAction<string>>;
    throttle: number;
    setThrottle: Dispatch<SetStateAction<number>>;
    submitting: boolean;
    scanStartedNotice: boolean;
    handleStartScan: () => void;
}

export default function ScanConfigurationSection({
    targets,
    scanProfiles,
    selectedTargetId,
    setSelectedTargetId,
    selectedProfileId,
    setSelectedProfileId,
    throttle,
    setThrottle,
    submitting,
    scanStartedNotice,
    handleStartScan,
}: ScanConfigurationSectionProps) {
    return (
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
    );
}
