
import { Link } from '@inertiajs/react';
import type { Dispatch, SetStateAction } from 'react';
import type { ScanProfileOption } from '@/features/management/type/management';

interface AddTargetSectionProps {
    scanProfiles: ScanProfileOption[];
    targetInput: string;
    setTargetInput: Dispatch<SetStateAction<string>>;
    inputError: boolean;
    selectedProfileId: string;
    setSelectedProfileId: Dispatch<SetStateAction<string>>;
    submitting: boolean;
    handleAddTarget: () => void;
}

export default function AddTargetSection({
    scanProfiles,
    targetInput,
    setTargetInput,
    inputError,
    selectedProfileId,
    setSelectedProfileId,
    submitting,
    handleAddTarget,
}: AddTargetSectionProps) {
    return (
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Card: Add New Target Form */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm lg:col-span-8 lg:p-7">
                <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#a78bfa]/5 blur-3xl" />

                <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                        <div className="flex items-center gap-2.5">
                            <span className="material-symbols-outlined text-[22px] text-[#a78bfa]">
                                add_moderator
                            </span>
                            <h2 className="text-lg font-semibold text-[#fafafa]">
                                Add New Target
                            </h2>
                        </div>
                        <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                            Subnet restriction: 10.0.0.0/8, 172.16.0.0/12,
                            192.168.0.0/16
                        </span>
                    </div>

                    <form
                        className="space-y-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleAddTarget();
                        }}
                    >
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Internal URL or API Address
                            </label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute top-1/2 left-3.5 -translate-y-1/2 text-[18px] text-[#a1a1aa]">
                                    dns
                                </span>
                                <input
                                    type="text"
                                    value={targetInput}
                                    onChange={(e) =>
                                        setTargetInput(e.target.value)
                                    }
                                    placeholder="e.g., https://internal-api.local or 10.0.0.15"
                                    className={`h-11 w-full rounded-lg bg-[#09090b] pr-4 pl-11 font-mono text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] ${
                                        inputError
                                            ? 'ring-2 ring-[#ef4444]'
                                            : ''
                                    }`}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-12">
                            <div className="sm:col-span-8">
                                <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                    OWASP Top 10 Scan Profile
                                </label>
                                <div className="relative">
                                    <select
                                        value={selectedProfileId}
                                        onChange={(e) =>
                                            setSelectedProfileId(e.target.value)
                                        }
                                        className="h-11 w-full cursor-pointer appearance-none rounded-lg bg-[#09090b] px-3.5 pr-10 text-sm text-[#fafafa] transition-colors outline-none focus:bg-[#18181b]"
                                    >
                                        {scanProfiles.length === 0 ? (
                                            <option value="">
                                                No scan profiles available
                                            </option>
                                        ) : (
                                            scanProfiles.map((profile) => (
                                                <option
                                                    key={profile.id}
                                                    value={String(profile.id)}
                                                >
                                                    {profile.name} (
                                                    {profile.maxDurationMinutes}{' '}
                                                    mins • {profile.zapScanPolicy})
                                                </option>
                                            ))
                                        )}
                                    </select>
                                    <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[20px] text-[#a1a1aa]">
                                        unfold_more
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-end sm:col-span-4">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#a78bfa] text-sm font-medium text-[#0a0012] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:opacity-60"
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        add_circle
                                    </span>
                                    <span>
                                        {submitting
                                            ? 'Registering...'
                                            : 'Register Target'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>

                <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg bg-[#09090b]/60 p-3 pt-4 text-xs sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#a1a1aa]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                        <span>
                            Automated rate limiter throttles test payloads
                            to &lt; 50 req/sec
                        </span>
                        <span className="text-[#71717a]">•</span>
                        <span className="font-semibold text-[#34d399]">
                            CIDR Validated
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                        <span className="material-symbols-outlined text-[14px]">
                            lock_clock
                        </span>
                        <span>Audit Logged</span>
                    </div>
                </div>
            </div>

            {/* Right Card: Verification Help */}
            <div className="relative flex flex-col justify-between rounded-xl bg-[#121215] p-6 shadow-sm lg:col-span-4 lg:p-7">
                <div>
                    <div className="flex items-center gap-2 pb-4">
                        <span className="material-symbols-outlined text-[20px] text-[#71717a]">
                            help_outline
                        </span>
                        <h2 className="text-lg font-semibold text-[#fafafa]">
                            Verification Help
                        </h2>
                    </div>

                    <p className="mb-5 text-xs leading-relaxed text-[#a1a1aa]">
                        To prevent unintended interference with production
                        microservices, internal hosts must be authenticated
                        before running offensive security workflows.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]/50">
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#34d399]/10 text-[#34d399]">
                                <span className="material-symbols-outlined text-[15px]">
                                    check_circle
                                </span>
                            </span>
                            <div className="space-y-0.5">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#fafafa]">
                                    <span>Verified</span>
                                    <span className="font-mono text-[10px] text-[#34d399]">
                                        (Allowlisted)
                                    </span>
                                </div>
                                <p className="text-[11px] leading-normal text-[#a1a1aa]">
                                    Internal assets validated. Immediate full
                                    scans and automated fuzzing allowed.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]/50">
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#a78bfa]/10 text-[#a78bfa]">
                                <span className="material-symbols-outlined text-[15px]">
                                    hourglass_top
                                </span>
                            </span>
                            <div className="space-y-0.5">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#fafafa]">
                                    <span>Pending</span>
                                    <span className="font-mono text-[10px] text-[#71717a]">
                                        (Action Required)
                                    </span>
                                </div>
                                <p className="text-[11px] leading-normal text-[#a1a1aa]">
                                    Verification token or internal DNS challenge
                                    in progress. Scan execution deferred.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#18181b]/50">
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ef4444]/10 text-[#ef4444]">
                                <span className="material-symbols-outlined text-[15px]">
                                    block
                                </span>
                            </span>
                            <div className="space-y-0.5">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#fafafa]">
                                    <span>Unverified</span>
                                    <span className="font-mono text-[10px] text-[#ef4444]">
                                        (Blocked)
                                    </span>
                                </div>
                                <p className="text-[11px] leading-normal text-[#a1a1aa]">
                                    Unregistered host. Tests blocked to avoid
                                    accidental operational disruption.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-3 font-mono text-[11px] text-[#71717a]">
                    <span>Aegis Policy #84-B</span>
                    <Link
                        href="/reports"
                        prefetch
                        className="flex items-center gap-1 text-[#a78bfa] hover:underline"
                    >
                        Reports{' '}
                        <span className="material-symbols-outlined text-[12px]">
                            open_in_new
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
