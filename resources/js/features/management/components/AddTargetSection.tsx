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
        <div className="relative overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm lg:p-7">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#a78bfa]/5 blur-3xl" />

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
                            onChange={(e) => setTargetInput(e.target.value)}
                            placeholder="e.g., https://internal-api.local or 10.0.0.15"
                            className={`h-11 w-full rounded-lg bg-[#09090b] pr-4 pl-11 font-mono text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] ${
                                inputError ? 'ring-2 ring-[#ef4444]' : ''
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
                                            {profile.maxDurationMinutes} mins •{' '}
                                            {profile.zapScanPolicy})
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
                                {submitting ? 'Registering...' : 'Register Target'}
                            </span>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}