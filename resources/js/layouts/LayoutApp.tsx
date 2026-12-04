import { Head, Link, usePage, router } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';

interface LayoutAppProps {
    children: ReactNode;
    title?: string;
}

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface NavItem {
    label: string;
    href: string;
    component: string;
    icon: string;
}

const NAV_ITEMS: NavItem[] = [
    {
        label: 'Dashboard',
        href: '/',
        component: 'Admin/GlobalPage',
        icon: 'dashboard',
    },
    {
        label: 'Targets',
        href: '/management',
        component: 'Admin/ManagementPage',
        icon: 'hub',
    },
    {
        label: 'Scan Center',
        href: '/scan',
        component: 'Admin/ScanPage',
        icon: 'radar',
    },
    {
        label: 'Vulnerabilities',
        href: '/vulnerability',
        component: 'Admin/VulnerabilityPage',
        icon: 'bug_report',
    },
    {
        label: 'Reports',
        href: '/report',
        component: 'Admin/ReportPage',
        icon: 'description',
    },
];

export default function LayoutApp({ children, title }: LayoutAppProps) {
    const { url, component, props } = usePage();

    // Mengambil data pengguna yang sedang login
    const authUser = (
        props as typeof props & {
            auth?: {
                user: AuthUser | null;
            };
        }
    ).auth?.user ?? null;

    const userName = authUser?.name ?? 'User';
    const userEmail = authUser?.email ?? '';

    // Membuat inisial dari nama pengguna
    const userInitial =
        userName
            .trim()
            .split(/\s+/)
            .map((word) => word[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'U';

    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [headerSearch, setHeaderSearch] = useState('');
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [hasUnread, setHasUnread] = useState(true);
    const [settingsOpen, setSettingsOpen] = useState(false);

    // Mengecek menu yang sedang aktif
    const isNavActive = (item: NavItem): boolean => {
        if (component === item.component) {
            return true;
        }

        const cleanUrl = url.split('?')[0];

        if (item.href === '/') {
            return cleanUrl === '/';
        }

        return cleanUrl.startsWith(item.href);
    };

    return (
        <div className="dark min-h-screen bg-[#09090b] font-['Geist',sans-serif] text-[#fafafa] antialiased">
            <Head title={title}>
                <link
                    head-key="font-material-symbols"
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
                />

                <link
                    head-key="font-geist"
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap"
                />

                <style head-key="pentesthub-base">{`
                    html, body {
                        margin: 0;
                        padding: 0;
                        background-color: #09090b;
                        color: #fafafa;
                        overscroll-behavior: none;
                    }

                    ::-webkit-scrollbar {
                        display: none;
                    }

                    .material-symbols-outlined {
                        font-family: 'Material Symbols Outlined';
                        font-weight: normal;
                        font-style: normal;
                        line-height: 1;
                        letter-spacing: normal;
                        text-transform: none;
                        display: inline-block;
                        white-space: nowrap;
                        word-wrap: normal;
                        direction: ltr;
                        -webkit-font-feature-settings: 'liga';
                        -webkit-font-smoothing: antialiased;
                    }
                `}</style>
            </Head>

            {/* Mobile Sidebar Overlay */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col justify-between bg-[#0f0f12] shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-200 ${
                    mobileSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                }`}
            >
                <div className="flex flex-col">
                    {/* Logo */}
                    <div className="flex h-16 items-center justify-between px-6">
                        <Link
                            href="/"
                            prefetch
                            className="flex items-center gap-3"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7c3aed] text-[#ede9fe]">
                                <span className="material-symbols-outlined text-[20px]">
                                    security
                                </span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-base leading-none font-bold tracking-tight text-[#fafafa]">
                                    4test
                                </span>

                                <span className="mt-1 text-[11px] tracking-wider text-[#34d399] uppercase">
                                    4test v1.0
                                </span>
                            </div>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(false)}
                            className="rounded-lg p-1 text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa] lg:hidden"
                            aria-label="Close sidebar"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                close
                            </span>
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="mt-4 flex flex-col gap-1 px-3">
                        {NAV_ITEMS.map((item) => {
                            const active = isNavActive(item);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    prefetch
                                    onClick={() =>
                                        setMobileSidebarOpen(false)
                                    }
                                    aria-current={
                                        active ? 'page' : undefined
                                    }
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                        active
                                            ? 'bg-[#18181b] font-semibold text-[#a78bfa]'
                                            : 'text-[#a1a1aa] hover:bg-[#121215] hover:text-[#fafafa]'
                                    }`}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {item.icon}
                                    </span>

                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}

                        {/* Settings Button */}
                        <button
                            type="button"
                            onClick={() => {
                                setSettingsOpen((v) => !v);
                                setMobileSidebarOpen(false);
                            }}
                            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                settings
                            </span>

                            <span>Settings</span>
                        </button>
                    </nav>
                </div>

                {/* Target Scope */}
                <div className="m-3 rounded-lg bg-[#121215] p-4">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                            Target Scope
                        </span>

                        <span className="text-[11px] font-medium text-[#34d399]">
                            Active
                        </span>
                    </div>

                    <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e22]">
                        <div className="h-full w-3/4 rounded-full bg-[#34d399]" />
                    </div>

                    <p className="text-[11px] text-[#a1a1aa]">
                        18 of 24 assets validated
                    </p>
                </div>
            </aside>

            {/* Main Area */}
            <div className="lg:pl-64">
                {/* Header */}
                <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between bg-[#0c0c0f]/80 px-4 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:left-64 lg:px-8">
                    {/* Search */}
                    <div className="flex max-w-md flex-1 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            className="rounded-lg p-1.5 text-[#a1a1aa] hover:bg-[#121215] hover:text-[#fafafa] lg:hidden"
                            aria-label="Open sidebar"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                menu
                            </span>
                        </button>

                        <div className="relative w-full">
                            <span className="material-symbols-outlined absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-[#a1a1aa]">
                                search
                            </span>

                            <input
                                type="text"
                                value={headerSearch}
                                onChange={(e) =>
                                    setHeaderSearch(e.target.value)
                                }
                                placeholder="Search target, vulnerability, or project..."
                                className="h-9 w-full rounded-lg bg-[#121215] pr-4 pl-9 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Header Right */}
                    <div className="flex items-center gap-6">
                        {/* Network Status */}
                        <div className="hidden items-center gap-2 rounded bg-[#0f0f12] px-3 py-1 font-mono text-xs xl:flex">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#34d399]" />

                            <span className="text-[#fafafa]">
                                10.150.0.1
                            </span>

                            <span className="text-[#71717a]">•</span>

                            <span className="text-[#a1a1aa]">
                                RFC-1918 Enforced
                            </span>
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setNotificationsOpen((v) => !v);
                                    setHasUnread(false);
                                }}
                                className="relative cursor-pointer rounded-lg p-1.5 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                aria-label="Notifications"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    notifications
                                </span>

                                {hasUnread && (
                                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ef4444]" />
                                )}
                            </button>

                            {notificationsOpen && (
                                <div className="absolute top-full right-0 z-50 mt-2 w-72 rounded-xl border border-[#27272a] bg-[#121215] p-3 shadow-xl">
                                    <div className="mb-2 text-xs font-semibold text-[#fafafa]">
                                        Security Alerts
                                    </div>

                                    <div className="space-y-2 text-[11px] text-[#a1a1aa]">
                                        <div className="rounded-lg bg-[#0f0f12] p-2">
                                            <div className="font-medium text-[#fafafa]">
                                                SEC-2024-8902 Ready for Review
                                            </div>

                                            <div>
                                                BOLA remediation PR #1084
                                                awaiting sign-off.
                                            </div>
                                        </div>

                                        <div className="rounded-lg bg-[#0f0f12] p-2">
                                            <div className="font-medium text-[#fafafa]">
                                                Scan PID #9482 at 68%
                                            </div>

                                            <div>
                                                internal-api.local/v1 active.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Profile */}
                        <div className="flex items-center gap-3 border-l border-[#27272a] pl-4">
                            {/* User Information */}
                            <div className="hidden text-right sm:block">
                                <div className="text-xs leading-tight font-semibold text-[#fafafa]">
                                    {userName}
                                </div>

                                <div className="mt-1 text-[11px] leading-tight text-[#a1a1aa]">
                                    {userEmail}
                                </div>
                            </div>

                            {/* User Avatar */}
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed]">
                                <span className="text-xs font-bold text-white">
                                    {userInitial}
                                </span>
                            </div>

                            {/* Logout */}
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="rounded-lg p-2 text-[#a1a1aa] transition hover:bg-red-500/10 hover:text-red-400"
                                title="Logout"
                                aria-label="Logout"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    logout
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Settings Modal */}
                {settingsOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
                        <div className="w-full max-w-md rounded-xl border border-[#27272a] bg-[#121215] p-5 shadow-2xl">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-[#fafafa]">
                                    AegisSec Engine Settings
                                </h3>

                                <button
                                    type="button"
                                    onClick={() => setSettingsOpen(false)}
                                    className="cursor-pointer text-[#a1a1aa] hover:text-[#fafafa]"
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        close
                                    </span>
                                </button>
                            </div>

                            <div className="space-y-2 text-xs text-[#a1a1aa]">
                                <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3">
                                    <span>RFC-1918 Boundary Guard</span>

                                    <span className="font-mono font-semibold text-[#34d399]">
                                        STRICT
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3">
                                    <span>Gateway Interface</span>

                                    <span className="font-mono text-[#fafafa]">
                                        eth0_sec (10.150.0.1)
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg bg-[#0f0f12] p-3">
                                    <span>Core Engine</span>

                                    <span className="font-mono text-[#a78bfa]">
                                        OWASP-ZAP / Nuclei v3
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Page Content */}
                <main className="min-h-screen w-full bg-[#09090b] px-4 pt-16 lg:px-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
