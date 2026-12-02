
import { Head } from '@inertiajs/react';
import { type FormEvent, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type TargetStatus = 'verified' | 'action';

type Target = {
    id: number;
    address: string;
    detail: string;
    profile: string;
    status: TargetStatus;
    addedBy: string;
    icon: string;
};

type FilterType = 'all' | 'verified' | 'action';

const initialTargets: Target[] = [
    {
        id: 1,
        address: 'http://internal-api.local',
        detail: '10.150.8.21 • LAN Endpoint',
        profile: 'Full OWASP Top 10',
        status: 'verified',
        addedBy: 'Cikal',
        icon: 'dns',
    },
    {
        id: 2,
        address: 'https://staging-auth.corp',
        detail: '172.16.4.12 • Keycloak SSO',
        profile: 'API Security',
        status: 'verified',
        addedBy: 'Cikal',
        icon: 'cloud',
    },
    {
        id: 3,
        address: '10.150.12.44',
        detail: 'VLAN 20 • Direct Node',
        profile: 'Lightweight',
        status: 'action',
        addedBy: 'Cikal',
        icon: 'hub',
    },
    {
        id: 4,
        address: 'http://internal-services.net',
        detail: '192.168.1.80 • Core Service',
        profile: 'Full OWASP Top 10',
        status: 'action',
        addedBy: 'Cikal',
        icon: 'domain_disabled',
    },
];

const profiles = [
    'Full OWASP Top 10 2021',
    'API Security',
    'Lightweight',
    'Compliance Baseline',
];

function MaterialIcon({
    name,
    className = '',
}: {
    name: string;
    className?: string;
}) {
    return (
        <span className={`material-symbols-outlined ${className}`}>
            {name}
        </span>
    );
}

export default function ManagementPage() {
    const [targets, setTargets] = useState<Target[]>(initialTargets);
    const [filter, setFilter] = useState<FilterType>('all');
    const [targetInput, setTargetInput] = useState('');
    const [profile, setProfile] = useState(profiles[0]);
    const [notice, setNotice] = useState('');
    const [scanningIds, setScanningIds] = useState<number[]>([]);
    const [verifyingIds, setVerifyingIds] = useState<number[]>([]);
    const [search, setSearch] = useState('');

    const visibleTargets = useMemo(() => {
        return targets.filter((target) => {
            const matchesFilter =
                filter === 'all' || target.status === filter;

            const matchesSearch =
                target.address.toLowerCase().includes(search.toLowerCase()) ||
                target.profile.toLowerCase().includes(search.toLowerCase()) ||
                target.addedBy.toLowerCase().includes(search.toLowerCase());

            return matchesFilter && matchesSearch;
        });
    }, [targets, filter, search]);

    const verifiedCount = targets.filter(
        (target) => target.status === 'verified',
    ).length;

    const actionCount = targets.filter(
        (target) => target.status === 'action',
    ).length;

    const coverage = targets.length
        ? Math.round((verifiedCount / targets.length) * 100)
        : 0;

    function addTarget(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const value = targetInput.trim();

        if (!value) {
            setNotice('Masukkan alamat target terlebih dahulu.');
            return;
        }

        const newTarget: Target = {
            id: Date.now(),
            address: value,
            detail: 'Custom Ingress Target',
            profile: profile.replace(' 2021', ''),
            status: 'action',
            addedBy: 'Jane Doe',
            icon: 'vpn_lock',
        };

        setTargets((current) => [newTarget, ...current]);
        setTargetInput('');
        setFilter('all');
        setNotice('Target berhasil ditambahkan dengan status Pending.');
    }

    function removeTarget(id: number) {
        setTargets((current) =>
            current.filter((target) => target.id !== id),
        );

        setNotice('Target berhasil dihapus dari daftar demo.');
    }

    function verifyTarget(id: number) {
        if (verifyingIds.includes(id)) return;

        setVerifyingIds((current) => [...current, id]);
        setNotice('Simulasi verifikasi dimulai.');

        window.setTimeout(() => {
            setTargets((current) =>
                current.map((target) =>
                    target.id === id
                        ? { ...target, status: 'verified' }
                        : target,
                ),
            );

            setVerifyingIds((current) =>
                current.filter((item) => item !== id),
            );

            setNotice('Simulasi selesai. Status target menjadi Verified.');
        }, 1100);
    }

    function startScan(id: number) {
        if (scanningIds.includes(id)) return;

        setScanningIds((current) => [...current, id]);
        setNotice('Simulasi scan dimulai. Tidak ada request jaringan.');

        window.setTimeout(() => {
            setScanningIds((current) =>
                current.filter((item) => item !== id),
            );

            setNotice('Simulasi scan selesai.');
        }, 1200);
    }

    return (
        <LayoutApp>
            <Head title="Management - Targets" />

            <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-['Geist']">
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700&display=swap"
                    rel="stylesheet"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap"
                    rel="stylesheet"
                />

                <main className="w-full px-4 pb-16 pt-6 sm:px-6 lg:px-8">
                    <div className="mx-auto flex w-full max-w-[1600px] flex-col space-y-8">

                        {/* Page Header */}
                        <div className="flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
                            <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded bg-[#27272a] px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#a78bfa]">
                                        Scope Enforcer
                                    </span>

                                    <span className="font-mono text-xs text-[#71717a]">
                                        PID-88219 // SEC-INTERNAL
                                    </span>
                                </div>

                                <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
                                    Internal Penetration Testing Target Management
                                </h1>

                                <p className="max-w-3xl text-sm text-[#a1a1aa]">
                                    Define and manage verified internal target
                                    boundaries. External domain scanning is
                                    strictly blocked.
                                </p>
                            </div>

                            <div className="flex items-center gap-3 self-start rounded-lg bg-[#121215] px-3 py-2 shadow-sm md:self-auto">
                                <MaterialIcon
                                    name="verified_user"
                                    className="text-[20px] text-[#34d399]"
                                />

                                <div className="flex flex-col text-right">
                                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#34d399]">
                                        Strict Boundary Active
                                    </span>
                                    <span className="font-mono text-[10px] text-[#a1a1aa]">
                                        RFC-1918 Guard: STRICT
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Notification */}
                        {notice && (
                            <div
                                role="status"
                                className="flex items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#121215] px-4 py-3 text-xs text-[#c4b5fd]"
                            >
                                <span>{notice}</span>

                                <button
                                    type="button"
                                    onClick={() => setNotice('')}
                                    className="text-[#a1a1aa] hover:text-white"
                                >
                                    Tutup
                                </button>
                            </div>
                        )}

                        {/* Top Configuration */}
                        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">

                            {/* Add Target */}
                            <section className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm lg:col-span-8 lg:p-7">
                                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#a78bfa]/5 blur-3xl" />

                                <div>
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                                        <div className="flex items-center gap-2.5">
                                            <MaterialIcon
                                                name="add_moderator"
                                                className="text-[22px] text-[#a78bfa]"
                                            />

                                            <h2 className="text-lg font-semibold">
                                                Add New Target
                                            </h2>
                                        </div>

                                        <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                                            Subnet restriction: 10.0.0.0/8,
                                            172.16.0.0/12, 192.168.0.0/16
                                        </span>
                                    </div>

                                    <form
                                        onSubmit={addTarget}
                                        className="space-y-4"
                                    >
                                        <div>
                                            <label
                                                htmlFor="target-input"
                                                className="mb-2 block text-xs font-medium"
                                            >
                                                Internal URL or API Address
                                            </label>

                                            <div className="relative">
                                                <MaterialIcon
                                                    name="dns"
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-[#a1a1aa]"
                                                />

                                                <input
                                                    id="target-input"
                                                    value={targetInput}
                                                    onChange={(event) =>
                                                        setTargetInput(event.target.value)
                                                    }
                                                    placeholder="e.g., https://internal-api.local or 10.0.0.15"
                                                    className="h-11 w-full rounded-lg bg-[#09090b] pl-11 pr-4 font-mono text-sm text-white outline-none transition-colors placeholder:text-[#71717a] focus:bg-[#1e1e22] focus:ring-1 focus:ring-[#a78bfa]"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-12">
                                            <div className="sm:col-span-8">
                                                <label
                                                    htmlFor="profile-select"
                                                    className="mb-2 block text-xs font-medium"
                                                >
                                                    OWASP Top 10 Scan Profile
                                                </label>

                                                <select
                                                    id="profile-select"
                                                    value={profile}
                                                    onChange={(event) =>
                                                        setProfile(event.target.value)
                                                    }
                                                    className="h-11 w-full cursor-pointer rounded-lg bg-[#09090b] px-3.5 text-sm text-white outline-none focus:bg-[#1e1e22]"
                                                >
                                                    <option value="Full OWASP Top 10 2021">
                                                        Full OWASP Top 10 2021
                                                        (Injection, Broken Auth, SSRF)
                                                    </option>

                                                    <option value="API Security">
                                                        OWASP API Security Top 10
                                                        (BOLA, Rate Limit, Auth Flaws)
                                                    </option>

                                                    <option value="Lightweight">
                                                        Lightweight Surface Discovery
                                                    </option>

                                                    <option value="Compliance Baseline">
                                                        Internal PCI-DSS / ISO27001 Baseline
                                                    </option>
                                                </select>
                                            </div>

                                            <div className="flex items-end sm:col-span-4">
                                                <button
                                                    type="submit"
                                                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#7c3aed] text-sm font-medium text-white shadow-sm transition hover:brightness-110 active:brightness-95"
                                                >
                                                    <MaterialIcon
                                                        name="play_arrow"
                                                        className="text-[18px]"
                                                    />
                                                    Start Scan
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>

                                {/* Security Notice */}
                                <div className="mt-6 flex flex-col justify-between gap-3 rounded-lg bg-[#09090b]/60 p-3 text-xs sm:flex-row sm:items-center">
                                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#a1a1aa]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                        <span>
                                            Automated rate limiter throttles test
                                            payloads to &lt; 50 req/sec
                                        </span>
                                        <span className="text-[#71717a]">•</span>
                                        <span className="font-semibold text-[#34d399]">
                                            CIDR Validated
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                                        <MaterialIcon
                                            name="lock_clock"
                                            className="text-[14px]"
                                        />
                                        Audit Logged
                                    </div>
                                </div>
                            </section>

                            {/* Verification Help */}
                            <section className="relative flex flex-col justify-between rounded-xl bg-[#121215] p-6 shadow-sm lg:col-span-4 lg:p-7">
                                <div>
                                    <div className="flex items-center gap-2 pb-4">
                                        <MaterialIcon
                                            name="help_outline"
                                            className="text-[20px] text-[#71717a]"
                                        />

                                        <h2 className="text-lg font-semibold">
                                            Verification Help
                                        </h2>
                                    </div>

                                    <p className="mb-5 text-xs leading-relaxed text-[#a1a1aa]">
                                        To prevent unintended interference with
                                        production microservices, internal hosts
                                        must be authenticated before running
                                        security workflows.
                                    </p>

                                    <div className="space-y-4">
                                        <HelpStatus
                                            icon="check_circle"
                                            title="Verified"
                                            tag="(Allowlisted)"
                                            color="green"
                                        >
                                            Internal assets validated. Scan
                                            execution can be reviewed.
                                        </HelpStatus>

                                        <HelpStatus
                                            icon="hourglass_top"
                                            title="Pending"
                                            tag="(Action Required)"
                                            color="purple"
                                        >
                                            Verification is pending. Scan
                                            execution is deferred.
                                        </HelpStatus>

                                        <HelpStatus
                                            icon="block"
                                            title="Unverified"
                                            tag="(Blocked)"
                                            color="red"
                                        >
                                            Unregistered host. Actions remain
                                            blocked pending review.
                                        </HelpStatus>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-[#27272a] pt-3 font-mono text-[11px] text-[#71717a]">
                                    <span>Aegis Policy #84-B</span>

                                    <a
                                        href="#verification-help"
                                        className="flex items-center gap-1 text-[#a78bfa] hover:underline"
                                    >
                                        Docs
                                        <MaterialIcon
                                            name="open_in_new"
                                            className="text-[12px]"
                                        />
                                    </a>
                                </div>
                            </section>
                        </div>

                        {/* Targets List */}
                        <section className="flex flex-col overflow-hidden rounded-xl bg-[#121215] shadow-sm">
                            <div className="flex flex-col items-start justify-between gap-4 p-6 pb-4 sm:flex-row sm:items-center">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <MaterialIcon
                                            name="shield_with_house"
                                            className="text-[20px] text-[#a78bfa]"
                                        />

                                        <h2 className="text-lg font-semibold">
                                            Targets List &amp; Domain Verification
                                        </h2>
                                    </div>

                                    <p className="mt-0.5 text-xs text-[#a1a1aa]">
                                        {targets.length} active targets registered
                                        in default cluster
                                    </p>
                                </div>

                                {/* Filters */}
                                <div className="flex self-stretch rounded-lg bg-[#09090b] p-1 text-xs sm:self-auto">
                                    {([
                                        ['all', `All (${targets.length})`],
                                        ['verified', `Verified (${verifiedCount})`],
                                        ['action', `Action Required (${actionCount})`],
                                    ] as const).map(([value, label]) => (
                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() => setFilter(value)}
                                            className={`rounded-md px-3.5 py-1.5 font-medium transition-all ${
                                                filter === value
                                                    ? 'bg-[#27272a] text-white'
                                                    : 'text-[#71717a] hover:text-white'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Search */}
                            <div className="px-6 pb-4">
                                <div className="relative max-w-sm">
                                    <MaterialIcon
                                        name="search"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#71717a]"
                                    />

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(event.target.value)
                                        }
                                        placeholder="Search target..."
                                        className="h-10 w-full rounded-lg bg-[#09090b] pl-10 pr-4 text-xs text-white outline-none placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa]"
                                    />
                                </div>
                            </div>

                            {/* Table */}
                            <div className="w-full overflow-x-auto">
                                <table className="w-full border-collapse text-left">
                                    <thead>
                                        <tr className="bg-[#0f0f12] text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
                                            <th className="px-6 py-3">Target Address</th>
                                            <th className="px-6 py-3">Scan Profile</th>
                                            <th className="px-6 py-3">Verification Status</th>
                                            <th className="px-6 py-3">Added By</th>
                                            <th className="px-6 py-3 text-right">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#27272a]/60 text-sm">
                                        {visibleTargets.map((target) => {
                                            const isScanning = scanningIds.includes(target.id);
                                            const isVerifying = verifyingIds.includes(target.id);

                                            return (
                                                <tr
                                                    key={target.id}
                                                    className="transition-colors hover:bg-[#1e1e22]/40"
                                                >
                                                    <td className="px-6 py-4">
                                                        <div className="flex min-w-0 items-center gap-3">
                                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1e1e22] text-[#a1a1aa]">
                                                                <MaterialIcon
                                                                    name={target.icon}
                                                                    className="text-[18px]"
                                                                />
                                                            </div>

                                                            <div className="flex min-w-0 flex-col">
                                                                <span className="truncate font-mono text-xs font-medium text-white sm:text-sm">
                                                                    {target.address}
                                                                </span>

                                                                <span className="font-mono text-[10px] text-[#71717a]">
                                                                    {target.detail}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4 text-xs text-[#a1a1aa]">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                                                            {target.profile}
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        {target.status === 'verified' ? (
                                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065f46]/30 px-2.5 py-1 text-xs font-medium text-[#34d399]">
                                                                <MaterialIcon
                                                                    name="check_circle"
                                                                    className="text-[14px]"
                                                                />
                                                                Verified
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1e22] px-2.5 py-1 text-xs font-medium text-[#a1a1aa]">
                                                                <MaterialIcon
                                                                    name="hourglass_bottom"
                                                                    className="text-[14px] text-[#a78bfa]"
                                                                />
                                                                Pending
                                                            </span>
                                                        )}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold">
                                                                {target.addedBy.charAt(0)}
                                                            </div>

                                                            <span className="text-xs font-medium">
                                                                {target.addedBy}
                                                            </span>
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4 text-right">
                                                        <div className="inline-flex items-center justify-end gap-2">
                                                            {target.status === 'verified' ? (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => startScan(target.id)}
                                                                    disabled={isScanning}
                                                                    className="flex items-center gap-1 rounded-md bg-[#7c3aed] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
                                                                >
                                                                    <MaterialIcon
                                                                        name={isScanning ? 'sync' : 'radar'}
                                                                        className={`text-[14px] ${isScanning ? 'animate-spin' : ''}`}
                                                                    />
                                                                    {isScanning ? 'Starting...' : 'Scan'}
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => verifyTarget(target.id)}
                                                                    disabled={isVerifying}
                                                                    className="flex items-center gap-1 rounded-md bg-[#7c3aed]/70 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
                                                                >
                                                                    <MaterialIcon
                                                                        name={isVerifying ? 'refresh' : 'task_alt'}
                                                                        className={`text-[14px] ${isVerifying ? 'animate-spin' : ''}`}
                                                                    />
                                                                    {isVerifying ? 'Checking...' : 'Verify'}
                                                                </button>
                                                            )}

                                                            <button
                                                                type="button"
                                                                onClick={() => removeTarget(target.id)}
                                                                className="rounded px-2 py-1.5 text-xs text-[#ef4444] transition-colors hover:bg-[#3b1111]/50 hover:text-red-200"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}

                                        {visibleTargets.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="px-6 py-10 text-center text-sm text-[#71717a]"
                                                >
                                                    Tidak ada target pada filter ini.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Table Footer */}
                            <div className="flex flex-col items-center justify-between gap-4 bg-[#0f0f12] px-6 py-4 text-xs md:flex-row">
                                <div className="flex flex-wrap items-center gap-4 font-mono text-[#a1a1aa]">
                                    <span>
                                        Verified Target Coverage:{' '}
                                        <strong className="text-[#34d399]">
                                            {coverage}%
                                        </strong>{' '}
                                        ({verifiedCount} of {targets.length})
                                    </span>

                                    <span className="text-[#71717a]">•</span>

                                    <span>
                                        Gateway Ping:{' '}
                                        <span className="text-[#34d399]">1.2ms</span>
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 font-mono text-xs text-[#71717a]">
                                    <span className="text-[11px] uppercase tracking-wider">
                                        Load History
                                    </span>

                                    <svg
                                        className="h-6 w-24 text-[#a78bfa]"
                                        fill="none"
                                        viewBox="0 0 100 24"
                                        aria-label="Load history sparkline"
                                    >
                                        <path
                                            d="M0 18 L15 16 L30 19 L45 8 L60 14 L75 5 L90 11 L100 7"
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                        />

                                        <path
                                            d="M0 18 L15 16 L30 19 L45 8 L60 14 L75 5 L90 11 L100 7 V24 H0 Z"
                                            fill="currentColor"
                                            fillOpacity="0.1"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </section>

                        {/* Activity Log */}
                        <div className="flex flex-col items-start justify-between gap-3 rounded-lg bg-[#121215] p-4 shadow-sm sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#34d399]" />

                                <span className="font-mono text-xs text-white">
                                    [DAEMON 10:44:02 UTC] Internal scanner listening
                                    on interface{' '}
                                    <code className="text-[#a78bfa]">
                                        eth0_sec (10.150.0.1)
                                    </code>
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 self-end font-mono text-[11px] text-[#71717a] sm:self-auto">
                                <MaterialIcon
                                    name="tune"
                                    className="text-[14px]"
                                />
                                Engine: OWASP-ZAP / Nuclei Core v3
                            </div>
                        </div>

                        <p className="text-center text-[11px] text-[#71717a]">
                            Demo interface only. Scan and verification actions
                            are simulated in the browser.
                        </p>
                    </div>
                </main>
            </div>
        </LayoutApp>
    );
}

function HelpStatus({
    icon,
    title,
    tag,
    color,
    children,
}: {
    icon: string;
    title: string;
    tag: string;
    color: 'green' | 'purple' | 'red';
    children: string;
}) {
    const colors = {
        green: 'bg-[#34d399]/10 text-[#34d399]',
        purple: 'bg-[#a78bfa]/10 text-[#a78bfa]',
        red: 'bg-[#ef4444]/10 text-[#ef4444]',
    };

    return (
        <div className="flex items-start gap-3 rounded-lg bg-[#0f0f12] p-3 transition-colors hover:bg-[#1e1e22]/50">
            <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${colors[color]}`}
            >
                <MaterialIcon name={icon} className="text-[15px]" />
            </span>

            <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                    <span>{title}</span>
                    <span className="font-mono text-[10px] text-[#71717a]">
                        {tag}
                    </span>
                </div>

                <p className="text-[11px] leading-normal text-[#a1a1aa]">
                    {children}
                </p>
            </div>
        </div>
    );
}
