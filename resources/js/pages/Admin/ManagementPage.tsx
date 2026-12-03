import { Head, Link, router } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';

type TargetStatus = 'verified' | 'pending' | 'unverified';
type FilterTab = 'all' | 'verified' | 'action';

export interface TargetRow {
    id: number;
    name: string;
    address: string;
    subtitle: string;
    icon: string;
    targetType: string;
    environment: string;
    profile: string;
    profileId: number | null;
    status: TargetStatus;
    addedBy: string;
    initial: string;
    latestScanStatus?: string | null;
    latestScanId?: number | null;
}

export interface ScanProfileOption {
    id: number;
    name: string;
    zapScanPolicy: string;
    maxDurationMinutes: number;
    spiderEnabled: boolean;
    activeScanEnabled: boolean;
}

export interface ManagementPageProps {
    targets: TargetRow[];
    scanProfiles: ScanProfileOption[];
    latestJobMeta?: {
        id: number;
        status: string;
        targetName: string;
        updatedAt?: string | null;
    } | null;
}

export default function ManagementPage({
    targets,
    scanProfiles,
    latestJobMeta,
}: ManagementPageProps) {
    const [targetInput, setTargetInput] = useState('');
    const [inputError, setInputError] = useState(false);
    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );
    const [activeTab, setActiveTab] = useState<FilterTab>('all');
    const [busyId, setBusyId] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const { addTask } = useZap();

    const handleAddTarget = () => {
        const val = targetInput.trim();
        if (!val) {
            setInputError(true);
            setTimeout(() => setInputError(false), 1500);
            return;
        }

        setSubmitting(true);
        router.post(
            '/targets',
            {
                address: val,
                scan_profile_id: selectedProfileId
                    ? Number(selectedProfileId)
                    : null,
            },
            {
                preserveScroll: true,
                onSuccess: () => setTargetInput(''),
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const handleTriggerScan = async (row: TargetRow) => {
        const profileId = row.profileId ?? scanProfiles[0]?.id;
        if (!profileId) {
            return;
        }
        setBusyId(row.id);

        const response = await addTask(row.address);
        const zapScanId = response?.data?.scan;

        if (!response?.success || !zapScanId) {
            setBusyId(null);
            return;
        }

        router.post(
            '/scan-jobs',
            {
                target_id: row.id,
                scan_profile_id: profileId,
                zap_scan_id: String(zapScanId),
            },
            {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            },
        );
    };

    const handleTriggerVerify = (id: number) => {
        setBusyId(id);
        router.patch(
            `/targets/${id}/verify`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            },
        );
    };

    const handleRemove = (id: number) => {
        setBusyId(id);
        router.delete(`/targets/${id}`, {
            preserveScroll: true,
            onFinish: () => setBusyId(null),
        });
    };

    const verifiedCount = targets.filter((t) => t.status === 'verified').length;
    const actionCount = targets.filter((t) => t.status !== 'verified').length;

    const filteredTargets = targets.filter((t) => {
        if (activeTab === 'verified') {
            return t.status === 'verified';
        }
        if (activeTab === 'action') {
            return t.status !== 'verified';
        }
        return true;
    });

    const coveragePct =
        targets.length > 0
            ? Math.round((verifiedCount / targets.length) * 100)
            : 0;

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="Targets" />

            {/* Title & Context Meta */}
            <div className="flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                        <span className="rounded bg-[#18181b] px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#a78bfa] uppercase">
                            Scope Enforcer
                        </span>
                        <span className="font-mono text-xs text-[#71717a]">
                            {targets.length} TARGETS // SEC-INTERNAL
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                        Internal Penetration Testing Target Management
                    </h1>
                    <p className="max-w-3xl text-sm text-[#a1a1aa]">
                        Define and manage verified internal target boundaries.
                        External domain scanning is strictly blocked.
                    </p>
                </div>

                <div className="flex items-center gap-3 self-start rounded-lg bg-[#121215] px-3 py-2 shadow-sm md:self-auto">
                    <span className="material-symbols-outlined text-[20px] text-[#34d399]">
                        verified_user
                    </span>
                    <div className="flex flex-col text-right">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#34d399] uppercase">
                            Strict Boundary Active
                        </span>
                        <span className="font-mono text-[10px] text-[#a1a1aa]">
                            RFC-1918 Guard: STRICT
                        </span>
                    </div>
                </div>
            </div>

            {/* Top Configuration Split Layout */}
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* Left Card: Add New Target Form (8 cols) */}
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
                                                setSelectedProfileId(
                                                    e.target.value,
                                                )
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
                                                        value={String(
                                                            profile.id,
                                                        )}
                                                    >
                                                        {profile.name} (
                                                        {
                                                            profile.maxDurationMinutes
                                                        }{' '}
                                                        mins •{' '}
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

                {/* Right Card: Verification Help (4 cols) */}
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
                                        Internal assets validated. Immediate
                                        full scans and automated fuzzing
                                        allowed.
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
                                        Verification token or internal DNS
                                        challenge in progress. Scan execution
                                        deferred.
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
                                        Unregistered host. Tests blocked to
                                        avoid accidental operational disruption.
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

            {/* Bottom Section: Targets List & Domain Verification Card */}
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
                                <th className="px-6 py-3">
                                    Verification Status
                                </th>
                                <th className="px-6 py-3">Added By</th>
                                <th className="px-6 py-3 text-right">
                                    Actions
                                </th>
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
                                                {row.status ===
                                                    'unverified' && (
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
                                                    {row.status ===
                                                    'verified' ? (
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
                                                    ) : (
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
                        <span>
                            Profiles Loaded:{' '}
                            <span className="text-[#34d399]">
                                {scanProfiles.length}
                            </span>
                        </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-[#71717a]">
                        <Link
                            href="/scan-jobs"
                            prefetch
                            className="text-[11px] tracking-wider text-[#a78bfa] uppercase hover:underline"
                        >
                            Open Scan Center →
                        </Link>
                    </div>
                </div>
            </div>

            {/* Real-time Activity Drawer / Log Peek */}
            <div className="flex flex-col items-start justify-between gap-3 rounded-lg bg-[#121215] p-4 shadow-sm sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#34d399]" />
                    <span className="font-mono text-xs text-[#fafafa]">
                        {latestJobMeta ? (
                            <>
                                [JOB #{latestJobMeta.id} •{' '}
                                {latestJobMeta.status.toUpperCase()}] Target{' '}
                                <code className="text-[#a78bfa]">
                                    {latestJobMeta.targetName}
                                </code>{' '}
                                {latestJobMeta.updatedAt
                                    ? `(${latestJobMeta.updatedAt})`
                                    : ''}
                            </>
                        ) : (
                            'Internal scanner ready. No scan jobs recorded yet.'
                        )}
                    </span>
                </div>
                <div className="flex items-center gap-1.5 self-end font-mono text-[11px] text-[#71717a] sm:self-auto">
                    <span className="material-symbols-outlined text-[14px]">
                        tune
                    </span>
                    <span>Engine: OWASP-ZAP / Nuclei Core</span>
                </div>
            </div>
        </div>
    );
}

ManagementPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
