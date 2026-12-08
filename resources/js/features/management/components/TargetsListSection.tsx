import { Link } from '@inertiajs/react';
import type {
    FilterTab,
    ScanProfileOption,
    TargetRow,
} from '@/features/management/type/management';

interface TargetsListSectionProps {
    targets: TargetRow[];
    scanProfiles: ScanProfileOption[];
    activeTab: FilterTab;
    setActiveTab: (tab: FilterTab) => void;
    verifiedCount: number;
    actionCount: number;
    filteredTargets: TargetRow[];
    coveragePct: number;
    busyId: number | null;
    canApproveTarget: boolean;
    handleTriggerScan: (row: TargetRow) => void;
    handleTriggerVerify: (id: number) => void;
    handleRemove: (id: number) => void;
}

export default function TargetsListSection({
    targets,
    scanProfiles,
    activeTab,
    setActiveTab,
    verifiedCount,
    actionCount,
    filteredTargets,
    coveragePct,
    busyId,
    canApproveTarget,
    handleTriggerScan,
    handleTriggerVerify,
    handleRemove,
}: TargetsListSectionProps) {
    return (
        <div className="flex flex-col overflow-hidden rounded-xl bg-[#121215] shadow-sm">
            <div className="flex flex-col items-start justify-between gap-4 p-6 pb-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                            shield_with_house
                        </span>
                        <h2 className="text-lg font-semibold text-[#fafafa]">
                            Targets List &amp; Domain Verification
                        </h2>
                    </div>
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">
                        {targets.length} targets registered in database
                    </p>
                </div>

                <div className="flex items-center self-stretch rounded-lg bg-[#09090b] p-1 text-xs sm:self-auto">
                    <button
                        type="button"
                        onClick={() => setActiveTab('all')}
                        className={`cursor-pointer rounded-md px-3.5 py-1.5 font-medium transition-all ${
                            activeTab === 'all'
                                ? 'bg-[#121215] text-[#fafafa]'
                                : 'text-[#71717a] hover:text-[#fafafa]'
                        }`}
                    >
                        All ({targets.length})
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('verified')}
                        className={`cursor-pointer rounded-md px-3.5 py-1.5 font-medium transition-all ${
                            activeTab === 'verified'
                                ? 'bg-[#121215] text-[#fafafa]'
                                : 'text-[#71717a] hover:text-[#fafafa]'
                        }`}
                    >
                        Verified ({verifiedCount})
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('action')}
                        className={`cursor-pointer rounded-md px-3.5 py-1.5 font-medium transition-all ${
                            activeTab === 'action'
                                ? 'bg-[#121215] text-[#fafafa]'
                                : 'text-[#71717a] hover:text-[#fafafa]'
                        }`}
                    >
                        Action Required ({actionCount})
                    </button>
                </div>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="bg-[#0f0f12] text-[11px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                            <th className="px-6 py-3">Target Address</th>
                            <th className="px-6 py-3">Scan Profile</th>
                            <th className="px-6 py-3">Verification Status</th>
                            <th className="px-6 py-3">Added By</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y-0 text-sm">
                        {filteredTargets.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-6 py-8 text-center font-mono text-xs text-[#71717a]"
                                >
                                    No targets found in database.
                                </td>
                            </tr>
                        ) : (
                            filteredTargets.map((row) => {
                                const isScanning =
                                    row.latestScanStatus === 'running' ||
                                    row.latestScanStatus === 'queued';
                                const isBusy = busyId === row.id;

                                return (
                                    <tr
                                        key={row.id}
                                        className="group transition-colors hover:bg-[#18181b]/40"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22] text-[#a1a1aa]">
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        {row.icon}
                                                    </span>
                                                </div>

                                                <div className="flex min-w-0 flex-col">
                                                    <span className="truncate font-mono text-xs font-medium text-[#fafafa] sm:text-sm">
                                                        {row.name} —{' '}
                                                        {row.address}
                                                    </span>
                                                    <span className="truncate font-mono text-[10px] text-[#71717a]">
                                                        {row.subtitle}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-xs text-[#a1a1aa]">
                                            <div className="flex items-center gap-1.5">
                                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                                                <span className="truncate">
                                                    {row.profile}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            {row.status === 'verified' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065f46]/30 px-2.5 py-1 text-xs font-medium text-[#34d399]">
                                                    <span className="material-symbols-outlined text-[14px]">
                                                        check_circle
                                                    </span>
                                                    <span>Verified</span>
                                                </span>
                                            )}

                                            {row.status === 'pending' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e22] px-2.5 py-1 text-xs font-medium text-[#a1a1aa]">
                                                    <span className="material-symbols-outlined text-[14px] text-[#a78bfa]">
                                                        hourglass_bottom
                                                    </span>
                                                    <span>Pending</span>
                                                </span>
                                            )}

                                            {row.status === 'unverified' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3b1111] px-2.5 py-1 text-xs font-medium text-[#fca5a5]">
                                                    <span className="material-symbols-outlined text-[14px]">
                                                        error_outline
                                                    </span>
                                                    <span>Unverified</span>
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#fafafa]">
                                                    {row.initial}
                                                </div>
                                                <span className="text-xs font-medium text-[#fafafa]">
                                                    {row.addedBy}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex items-center justify-end gap-2">
                                                {row.status === 'verified' ? (
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            isBusy ||
                                                            isScanning ||
                                                            scanProfiles.length ===
                                                                0
                                                        }
                                                        onClick={() =>
                                                            handleTriggerScan(
                                                                row,
                                                            )
                                                        }
                                                        className={`flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold shadow-sm transition-all disabled:opacity-70 ${
                                                            isScanning
                                                                ? 'bg-[#34d399] text-[#001a12]'
                                                                : 'bg-[#a78bfa] text-[#0a0012] hover:brightness-110 active:brightness-95'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`material-symbols-outlined text-[14px] ${
                                                                isBusy
                                                                    ? 'animate-spin'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {isBusy
                                                                ? 'sync'
                                                                : isScanning
                                                                  ? 'check'
                                                                  : 'radar'}
                                                        </span>
                                                        <span>
                                                            {isBusy
                                                                ? 'Starting...'
                                                                : isScanning
                                                                  ? row.latestScanStatus ===
                                                                    'queued'
                                                                      ? 'Queued'
                                                                      : 'Running'
                                                                  : 'Scan'}
                                                        </span>
                                                    </button>
                                                ) : canApproveTarget ? (
                                                    <button
                                                        type="button"
                                                        disabled={isBusy}
                                                        onClick={() =>
                                                            handleTriggerVerify(
                                                                row.id,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 rounded-md bg-[#7c3aed] px-3 py-1.5 text-xs font-semibold text-[#ede9fe] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:opacity-60"
                                                    >
                                                        <span
                                                            className={`material-symbols-outlined text-[14px] ${
                                                                isBusy
                                                                    ? 'animate-spin'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {isBusy
                                                                ? 'refresh'
                                                                : 'task_alt'}
                                                        </span>
                                                        <span>
                                                            {isBusy
                                                                ? 'Verifying...'
                                                                : 'Verify'}
                                                        </span>
                                                    </button>
                                                ) : (
                                                    <span className="font-mono text-[11px] text-[#71717a]">
                                                        Awaiting approval
                                                    </span>
                                                )}

                                                <button
                                                    type="button"
                                                    disabled={isBusy}
                                                    onClick={() =>
                                                        handleRemove(row.id)
                                                    }
                                                    className="cursor-pointer rounded px-2 py-1.5 text-xs text-[#ef4444] transition-colors hover:bg-[#3b1111]/40 hover:text-[#fca5a5] disabled:opacity-50"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* Card Table Footer */}
            <div className="flex flex-col items-center justify-between gap-4 bg-[#0f0f12] px-6 py-4 md:flex-row">
                <div className="flex items-center gap-4 font-mono text-xs text-[#a1a1aa]">
                    <span>
                        Verified Target Coverage:{' '}
                        <strong className="text-[#34d399]">
                            {coveragePct}%
                        </strong>{' '}
                        ({verifiedCount} of {targets.length})
                    </span>
                    <span className="text-[#71717a]">•</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-[#71717a]">
                    <Link
                        href="/scan-jobs"
                        className="text-[11px] tracking-wider text-[#a78bfa] uppercase hover:underline"
                    >
                        Open Scan Center →
                    </Link>
                </div>
            </div>
        </div>
    );
}
