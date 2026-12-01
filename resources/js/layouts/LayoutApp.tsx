import { Head, Link, usePage } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';

interface LayoutAppProps {
    children: ReactNode;
    title?: string;
}

interface NavItem {
    label: string;
    href: string;
    component: string;
    icon: string;
    badge?: string;
    badgeVariant?: 'version' | 'pulse' | 'error';
}

interface NotificationItem {
    id: string;
    title: string;
    detail: string;
    time: string;
    unread: boolean;
    severity: 'high' | 'info' | 'success';
}

const NAV_ITEMS: NavItem[] = [
    {
        label: 'Dashboard',
        href: '/',
        component: 'Admin/GlobalPage',
        icon: 'dashboard',
        badge: 'v3',
        badgeVariant: 'version',
    },
    {
        label: 'Targets',
        href: '/management',
        component: 'Admin/ManagementPage',
        icon: 'crisis_alert',
    },
    {
        label: 'Scan Center',
        href: '/scan',
        component: 'Admin/ScanPage',
        icon: 'radar',
        badgeVariant: 'pulse',
    },
    {
        label: 'Vulnerabilities',
        href: '/vulnerability',
        component: 'Admin/VulnerabilityPage',
        icon: 'pest_control',
        badge: '24',
        badgeVariant: 'error',
    },
    {
        label: 'Reports',
        href: '/report',
        component: 'Admin/ReportPage',
        icon: 'assessment',
    },
];

const PROJECTS = [
    'Core Banking API Gateway (v2.8-prod)',
    'Identity & OAuth SSO Cluster (v3.1)',
    'Customer KYC Documents Vault (staging)',
    'Payments Settlement Bus (prod-iso)',
];

const ROLES = ['Security Lead', 'AppSec Principal', 'PM Reviewer'];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
    {
        id: 'n1',
        title: 'BOLA Finding Ready for Approval',
        detail: 'VULN-2024-8841 marked ready for SecOps verification.',
        time: '12m ago',
        unread: true,
        severity: 'high',
    },
    {
        id: 'n2',
        title: 'Scan #SC-9042 Passed 68%',
        detail: 'Parameter Injection & BOLA checks active on 10.240.4.18.',
        time: '22m ago',
        unread: true,
        severity: 'info',
    },
    {
        id: 'n3',
        title: 'RFC-1918 Allowlist Verified',
        detail: 'Zero external egress attempts detected in last 24h.',
        time: '1h ago',
        unread: true,
        severity: 'success',
    },
];

export default function LayoutApp({ children, title }: LayoutAppProps) {
    const { url, component } = usePage();
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(PROJECTS[0]);
    const [projectMenuOpen, setProjectMenuOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState(ROLES[0]);
    const [roleMenuOpen, setRoleMenuOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState<NotificationItem[]>(
        INITIAL_NOTIFICATIONS,
    );
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);

    const unreadCount = notifications.filter((item) => item.unread).length;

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

    const markAllAsRead = () => {
        setNotifications((prev) =>
            prev.map((item) => ({ ...item, unread: false })),
        );
    };

    return (
        <div className="dark min-h-screen bg-[#0c0c0f] font-['Inter',sans-serif] text-[13px] leading-[18px] text-[#fafafa] antialiased">
            <Head title={title}>
                <link
                    head-key="fonts-preconnect-1"
                    rel="preconnect"
                    href="https://fonts.googleapis.com"
                />
                <link
                    head-key="fonts-preconnect-2"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    head-key="font-geist"
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&display=swap"
                />
                <link
                    head-key="font-secops"
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
                />
                <link
                    head-key="font-material-symbols"
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
                />
                <style head-key="aegissec-base">{`
                    html, body {
                        margin: 0;
                        padding: 0;
                        background-color: #0c0c0f;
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

            {/* Mobile Sidebar Backdrop */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 bottom-0 left-0 z-50 flex w-[260px] flex-col justify-between border-r border-[#27272a]/30 bg-[#09090b] shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-200 select-none ${
                    mobileSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                }`}
            >
                <div className="flex flex-col">
                    {/* Brand Mark */}
                    <div className="flex h-16 items-center justify-between border-b border-[#27272a]/20 px-4">
                        <Link
                            href="/"
                            prefetch
                            className="flex items-center gap-2"
                        >
                            <img
                                alt="AegisSec Brand Mark"
                                className="h-8 w-auto object-contain"
                                src="https://lh3.googleusercontent.com/aida/ALJJyrCvvXXcWs6CKbFwLT1QnTRs6vBKNcZJHvbvVmIJYLKn2kjQWyEaD9Et2JNEnF5K7p6K0Pj98gf_hSR3Scu_an-Av7PslwnrjmS_XSk_bOjO7KYIA0JIWlSkI7NWug1SBbNvEcEBTXkipcPFkSCyMaXHutRV6XoXv2-VwpEiqkxHC4SX1K3Uo1gwexy3wrepBd8HikOfg5zHWbUxjACG7aAKq0Eg_uMhJezIFjY1e25u"
                            />
                            <div className="flex min-w-0 flex-col">
                                <span className="truncate font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#fafafa]">
                                    AegisSec
                                </span>
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                    Pentest Guard
                                </span>
                            </div>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(false)}
                            className="rounded-lg p-1 text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa] lg:hidden"
                            aria-label="Close navigation"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                close
                            </span>
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <div className="px-3 py-2">
                        <div className="mb-1 px-2 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-wider text-[#52525b] uppercase">
                            SecOps Matrix
                        </div>
                        <nav className="flex flex-col gap-1">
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
                                        className={`group flex items-center justify-between rounded-lg px-3 py-2.5 transition-all ${
                                            active
                                                ? 'bg-[#7c3aed] font-semibold text-[#0a0012] shadow-sm'
                                                : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[20px]">
                                                {item.icon}
                                            </span>
                                            <span className="text-[13px] leading-[18px]">
                                                {item.label}
                                            </span>
                                        </div>

                                        {item.badgeVariant === 'version' && (
                                            <span
                                                className={`rounded px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium ${
                                                    active
                                                        ? 'bg-[#09090b]/25 text-[#fafafa]'
                                                        : 'bg-[#121215] text-[#a1a1aa]'
                                                }`}
                                            >
                                                {item.badge}
                                            </span>
                                        )}

                                        {item.badgeVariant === 'pulse' && (
                                            <span
                                                className={`h-2 w-2 animate-pulse rounded-full ${
                                                    active
                                                        ? 'bg-[#fafafa]'
                                                        : 'bg-[#a78bfa]'
                                                }`}
                                            />
                                        )}

                                        {item.badgeVariant === 'error' && (
                                            <span className="rounded-full border border-[#ef4444]/20 bg-[#3b1111] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#ef4444]">
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Bottom Security & Engine Status */}
                <div className="flex flex-col gap-2 border-t border-[#27272a]/20 bg-[#0f0f12]/40 p-3">
                    <div className="flex flex-col gap-1.5 rounded-lg border border-[#27272a]/30 bg-[#09090b] p-2.5">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                <span className="material-symbols-outlined text-[16px] text-[#065f46]">
                                    lock
                                </span>
                                Allowlist CIDR
                            </span>
                            <span className="rounded bg-[#18181b] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#fafafa]">
                                ENFORCED
                            </span>
                        </div>
                        <span className="font-['JetBrains_Mono',monospace] text-[10px] text-[#a1a1aa]">
                            Strict VPC boundary locked
                        </span>
                    </div>

                    <div className="flex items-center justify-between px-1 text-[#a1a1aa]">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
                            </span>
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#fafafa]">
                                Engine v4.12 Online
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#27272a]/20 px-1 pt-1">
                        <Link
                            href="/report"
                            prefetch
                            className="flex items-center gap-1 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa] transition-colors hover:text-[#a78bfa]"
                        >
                            <span className="material-symbols-outlined text-[14px]">
                                menu_book
                            </span>
                            API Docs
                        </Link>
                        <Link
                            href="/management"
                            prefetch
                            className="flex items-center gap-1 text-[11px] leading-[14px] font-medium tracking-[0.02em] text-[#a1a1aa] transition-colors hover:text-[#a78bfa]"
                        >
                            <span className="material-symbols-outlined text-[14px]">
                                help
                            </span>
                            Support
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Container */}
            <div className="lg:pl-[260px]">
                {/* Top Header */}
                <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-[#27272a]/30 bg-[#09090b]/90 px-4 shadow-[0_1px_6px_rgba(0,0,0,0.03)] backdrop-blur-md lg:left-[260px]">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            className="rounded-lg p-1.5 text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa] lg:hidden"
                            aria-label="Open navigation"
                        >
                            <span className="material-symbols-outlined text-[22px]">
                                menu
                            </span>
                        </button>
                        <div className="flex items-center gap-2">
                            <span className="truncate font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold tracking-[-0.01em] text-[#fafafa]">
                                AegisSec Pentest Guard
                            </span>
                            <span className="hidden rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] sm:inline-block">
                                v3.4-Enterprise
                            </span>
                        </div>
                        <div className="hidden items-center gap-1.5 rounded border border-[#27272a]/40 bg-[#0f0f12] px-2.5 py-1 xl:flex">
                            <span className="h-2 w-2 rounded-full bg-[#065f46]" />
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                Internal Network Boundary Active - 0 External
                                Leaks
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Project Switcher */}
                        <div className="relative hidden items-center md:flex">
                            <button
                                type="button"
                                onClick={() => {
                                    setProjectMenuOpen((v) => !v);
                                    setRoleMenuOpen(false);
                                    setNotificationsOpen(false);
                                    setProfileMenuOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#27272a]/40 bg-[#09090b] px-3 py-1.5 shadow-sm transition-colors hover:bg-[#0f0f12]"
                            >
                                <span className="material-symbols-outlined text-[18px] text-[#34d399]">
                                    account_tree
                                </span>
                                <div className="flex flex-col text-left">
                                    <span className="text-[10px] leading-none font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Active Project
                                    </span>
                                    <span className="max-w-[210px] truncate text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                        {selectedProject}
                                    </span>
                                </div>
                                <span className="material-symbols-outlined ml-1 text-[18px] text-[#a1a1aa]">
                                    expand_more
                                </span>
                            </button>

                            {projectMenuOpen && (
                                <div className="absolute top-full right-0 z-50 mt-2 w-80 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                    <div className="px-2.5 py-1.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                                        Switch Scoped Project
                                    </div>
                                    {PROJECTS.map((proj) => (
                                        <button
                                            key={proj}
                                            type="button"
                                            onClick={() => {
                                                setSelectedProject(proj);
                                                setProjectMenuOpen(false);
                                            }}
                                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12px] transition-colors ${
                                                selectedProject === proj
                                                    ? 'bg-[#7c3aed]/20 font-semibold text-[#a78bfa]'
                                                    : 'text-[#fafafa] hover:bg-[#18181b]'
                                            }`}
                                        >
                                            <span className="truncate">
                                                {proj}
                                            </span>
                                            {selectedProject === proj && (
                                                <span className="material-symbols-outlined text-[16px] text-[#a78bfa]">
                                                    check
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Role Switcher */}
                        <div className="relative hidden lg:flex">
                            <button
                                type="button"
                                onClick={() => {
                                    setRoleMenuOpen((v) => !v);
                                    setProjectMenuOpen(false);
                                    setNotificationsOpen(false);
                                    setProfileMenuOpen(false);
                                }}
                                className="flex items-center gap-2 rounded-full border border-[#27272a]/40 bg-[#121215] px-2.5 py-1 transition-colors hover:bg-[#18181b]"
                            >
                                <span className="material-symbols-outlined text-[16px] text-[#a1a1aa]">
                                    shield_person
                                </span>
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                    Role: {selectedRole}
                                </span>
                                <span className="material-symbols-outlined text-[14px] text-[#a1a1aa]">
                                    arrow_drop_down
                                </span>
                            </button>

                            {roleMenuOpen && (
                                <div className="absolute top-full right-0 z-50 mt-2 w-52 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                    {ROLES.map((role) => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => {
                                                setSelectedRole(role);
                                                setRoleMenuOpen(false);
                                            }}
                                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                                                selectedRole === role
                                                    ? 'bg-[#7c3aed]/20 font-semibold text-[#a78bfa]'
                                                    : 'text-[#fafafa] hover:bg-[#18181b]'
                                            }`}
                                        >
                                            <span>{role}</span>
                                            {selectedRole === role && (
                                                <span className="material-symbols-outlined text-[15px] text-[#a78bfa]">
                                                    check
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Internal VPC Badge */}
                        <div className="hidden items-center gap-1.5 rounded border border-[#27272a]/30 bg-[#0f0f12] px-2.5 py-1 2xl:flex">
                            <span className="material-symbols-outlined text-[16px] text-[#52525b]">
                                router
                            </span>
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                Internal VPC: 10.240.0.0/16
                            </span>
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setNotificationsOpen((v) => !v);
                                    setProjectMenuOpen(false);
                                    setRoleMenuOpen(false);
                                    setProfileMenuOpen(false);
                                }}
                                className="relative flex cursor-pointer items-center justify-center rounded-lg p-2 text-[#a1a1aa] transition-colors hover:bg-[#18181b]"
                                aria-label="Notifications"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    notifications
                                </span>
                                {unreadCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ef4444] font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#1a0000] ring-2 ring-[#09090b]">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {notificationsOpen && (
                                <div className="absolute top-full right-0 z-50 mt-2 w-80 rounded-xl border border-[#27272a] bg-[#0f0f12] p-3 shadow-xl">
                                    <div className="mb-2 flex items-center justify-between border-b border-[#27272a]/40 pb-2">
                                        <span className="text-[13px] font-semibold text-[#fafafa]">
                                            Security Telemetry Alerts
                                        </span>
                                        {unreadCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={markAllAsRead}
                                                className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a78bfa] hover:underline"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        {notifications.map((note) => (
                                            <div
                                                key={note.id}
                                                className={`rounded-lg p-2.5 text-[12px] ${
                                                    note.unread
                                                        ? 'bg-[#18181b]'
                                                        : 'bg-[#09090b]/60 opacity-75'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="font-semibold text-[#fafafa]">
                                                        {note.title}
                                                    </span>
                                                    <span className="font-['JetBrains_Mono',monospace] text-[10px] text-[#a1a1aa]">
                                                        {note.time}
                                                    </span>
                                                </div>
                                                <p className="mt-1 text-[11px] text-[#a1a1aa]">
                                                    {note.detail}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="h-6 w-px bg-[#27272a]/40" />

                        {/* User Profile */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setProfileMenuOpen((v) => !v);
                                    setProjectMenuOpen(false);
                                    setRoleMenuOpen(false);
                                    setNotificationsOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2.5 pl-1"
                            >
                                <div className="hidden flex-col text-right sm:flex">
                                    <span className="text-[13px] leading-tight font-semibold text-[#fafafa]">
                                        Marcus Vance
                                    </span>
                                    <span className="text-[11px] leading-none font-medium tracking-[0.02em] text-[#a1a1aa]">
                                        SecOps Principal
                                    </span>
                                </div>
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a78bfa] shadow-sm ring-1 ring-[#a78bfa]/20">
                                    <span className="material-symbols-outlined text-[18px] text-[#0a0012]">
                                        person
                                    </span>
                                </div>
                            </button>

                            {profileMenuOpen && (
                                <div className="absolute top-full right-0 z-50 mt-2 w-56 rounded-xl border border-[#27272a] bg-[#0f0f12] p-2 shadow-xl">
                                    <div className="border-b border-[#27272a]/40 px-2.5 py-2">
                                        <p className="text-[13px] font-semibold text-[#fafafa]">
                                            Marcus Vance
                                        </p>
                                        <p className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                            Key ID: #SEC-LEAD-04
                                        </p>
                                    </div>
                                    <div className="mt-1 flex flex-col gap-0.5">
                                        <Link
                                            href="/vulnerability"
                                            onClick={() =>
                                                setProfileMenuOpen(false)
                                            }
                                            className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-[#fafafa] hover:bg-[#18181b]"
                                        >
                                            <span className="material-symbols-outlined text-[16px] text-[#a78bfa]">
                                                approval
                                            </span>
                                            Pending Approvals (7)
                                        </Link>
                                        <Link
                                            href="/report"
                                            onClick={() =>
                                                setProfileMenuOpen(false)
                                            }
                                            className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-[#fafafa] hover:bg-[#18181b]"
                                        >
                                            <span className="material-symbols-outlined text-[16px] text-[#34d399]">
                                                verified_user
                                            </span>
                                            Executive Sign-Offs
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="min-h-screen w-full bg-[#0c0c0f] pt-16">
                    {children}
                </main>
            </div>
        </div>
    );
}
