import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

type Project = {
    name: string;
    subtitle: string;
    icon: string;
    iconColor: string;
    owner: string;
    progress: number;
    progressColor: string;
    vulnerabilities: string[];
    due: string;
    status: string;
    statusClass: string;
};

const projects: Project[] = [
    {
        name: 'Internal App Security Review',
        subtitle: 'Core Banking API Gateway',
        icon: 'security_update',
        iconColor: 'text-primary',
        owner: 'Cikal',
        progress: 80,
        progressColor: 'bg-primary',
        vulnerabilities: ['2 Critical', '5 High'],
        due: 'Dec 15, 2026',
        status: 'On Track',
        statusClass: 'bg-tertiary-container text-on-tertiary-container',
    },
    {
        name: 'External Cloud Infrastructure',
        subtitle: 'AWS Production Clusters',
        icon: 'cloud',
        iconColor: 'text-secondary-fixed',
        owner: 'Sarah K.',
        progress: 45,
        progressColor: 'bg-error',
        vulnerabilities: ['8 High', '14 Medium'],
        due: 'Jan 10, 2027',
        status: 'Delayed',
        statusClass: 'bg-error-container text-on-error-container',
    },
    {
        name: 'Network Segregation Audit',
        subtitle: 'Zero Trust DMZ Perimeter',
        icon: 'lan',
        iconColor: 'text-tertiary',
        owner: 'Alex M.',
        progress: 90,
        progressColor: 'bg-primary',
        vulnerabilities: ['1 High', '3 Low'],
        due: 'Jan 10, 2027',
        status: 'In Progress',
        statusClass: 'bg-primary-container text-on-primary-container',
    },
    {
        name: 'Customer Data Portal',
        subtitle: 'RBAC & OAuth 2.0 Flow',
        icon: 'account_box',
        iconColor: 'text-amber-400',
        owner: 'Cikal K.',
        progress: 30,
        progressColor: 'bg-amber-400',
        vulnerabilities: ['4 High', '9 Medium'],
        due: 'Dec 15, 2026',
        status: 'Reviewing',
        statusClass: 'bg-amber-950/50 text-amber-300',
    },
    {
        name: 'API Endpoint Test',
        subtitle: 'REST Microservices v3',
        icon: 'api',
        iconColor: 'text-tertiary',
        owner: 'Cikal',
        progress: 100,
        progressColor: 'bg-tertiary',
        vulnerabilities: ['All Cleared'],
        due: 'Dec 15, 2026',
        status: 'Completed',
        statusClass: 'bg-tertiary-container text-on-tertiary-container',
    },
];

const ranges = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Year to Date'];

function MaterialIcon({
    children,
    className = '',
}: {
    children: string;
    className?: string;
}) {
    return (
        <span className={`material-symbols-outlined ${className}`}>
            {children}
        </span>
    );
}

export default function ReportsPage() {
    const [dateRange, setDateRange] = useState('Last 30 Days');
    const [rangeOpen, setRangeOpen] = useState(false);
    const [filter, setFilter] = useState('');
    const [page, setPage] = useState(1);

    const filteredProjects = useMemo(
        () =>
            projects.filter((project) =>
                `${project.name} ${project.subtitle} ${project.owner} ${project.status} ${project.vulnerabilities.join(' ')}`
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
            ),
        [filter],
    );

    return (
        <LayoutApp>
            <Head title="Executive Reporting & PM Summary" />
            <div className="bg-background text-on-surface min-h-screen">
                <main className="w-full px-4 pt-6 pb-12 md:px-8">
                    <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    Executive Reporting &amp; PM Summary
                                </h1>
                                <span className="bg-surface-container-highest text-tertiary rounded px-2 py-0.5 text-[11px] font-medium">
                                    Live Q2
                                </span>
                            </div>
                            <p className="text-on-surface-variant mt-1 text-sm">
                                Cross-platform vulnerability burndown and
                                remediation health metrics.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="bg-surface-container-high hover:bg-surface-container-highest inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium shadow-sm transition-colors"
                            >
                                <MaterialIcon className="text-primary text-[16px]">
                                    picture_as_pdf
                                </MaterialIcon>
                                Export PDF
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const blob = new Blob(
                                        [document.documentElement.outerHTML],
                                        { type: 'text/html' },
                                    );
                                    const url = URL.createObjectURL(blob);
                                    const link = document.createElement('a');
                                    link.href = url;
                                    link.download = 'pentesthub-report.html';
                                    link.click();
                                    URL.revokeObjectURL(url);
                                }}
                                className="bg-surface-container-high hover:bg-surface-container-highest inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium shadow-sm transition-colors"
                            >
                                <MaterialIcon className="text-tertiary text-[16px]">
                                    code
                                </MaterialIcon>
                                Export HTML
                            </button>
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setRangeOpen((open) => !open)
                                    }
                                    className="bg-surface-container hover:bg-surface-container-high inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium shadow-sm transition-colors"
                                >
                                    <MaterialIcon className="text-on-surface-variant text-[16px]">
                                        calendar_today
                                    </MaterialIcon>
                                    {dateRange}
                                    <MaterialIcon className="text-on-surface-variant text-[16px]">
                                        expand_more
                                    </MaterialIcon>
                                </button>
                                {rangeOpen && (
                                    <div className="bg-surface-container-highest absolute right-0 z-30 mt-2 w-44 rounded-lg py-1 text-xs shadow-xl">
                                        {ranges.map((range) => (
                                            <button
                                                key={range}
                                                type="button"
                                                onClick={() => {
                                                    setDateRange(range);
                                                    setRangeOpen(false);
                                                }}
                                                className={`hover:bg-surface-container w-full px-3 py-1.5 text-left ${dateRange === range ? 'text-primary font-medium' : 'text-on-surface'}`}
                                            >
                                                {range}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-12">
                        <section className="flex flex-col gap-3 xl:col-span-7">
                            <div className="flex items-center justify-between px-1">
                                <span className="text-on-surface-variant text-xs font-bold tracking-wider uppercase">
                                    Risk &amp; Remediation Overview
                                </span>
                                <span className="text-on-surface-variant text-xs">
                                    Updated 14m ago
                                </span>
                            </div>
                            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                                <div className="bg-surface-container relative flex flex-col justify-between overflow-hidden rounded-xl p-5 shadow-md">
                                    <span className="text-on-surface-variant block text-[11px] font-bold tracking-widest uppercase">
                                        Overall Remediation
                                    </span>
                                    <div className="relative my-4 flex items-center justify-center">
                                        <svg
                                            className="-rotate-90"
                                            width="112"
                                            height="112"
                                            viewBox="0 0 100 100"
                                            aria-label="68 percent remediation"
                                        >
                                            <circle
                                                cx="50"
                                                cy="50"
                                                r="40"
                                                fill="transparent"
                                                stroke="currentColor"
                                                className="text-surface-container-highest"
                                                strokeWidth="8"
                                            />
                                            <circle
                                                cx="50"
                                                cy="50"
                                                r="40"
                                                fill="transparent"
                                                stroke="currentColor"
                                                className="text-tertiary"
                                                strokeWidth="8"
                                                strokeDasharray="251.2"
                                                strokeDashoffset="80.38"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-2xl font-extrabold tracking-tight">
                                                68%
                                            </span>
                                            <span className="text-on-surface-variant text-[10px] font-bold uppercase">
                                                Closed
                                            </span>
                                        </div>
                                    </div>
                                    <div className="bg-surface-container-high/40 flex items-center justify-center gap-1.5 rounded-lg py-1.5">
                                        <MaterialIcon className="text-tertiary text-[16px]">
                                            trending_up
                                        </MaterialIcon>
                                        <span className="text-tertiary text-xs font-semibold">
                                            +12%
                                        </span>
                                        <span className="text-on-surface-variant text-[11px]">
                                            vs last month
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-surface-container flex flex-col justify-between rounded-xl p-5 shadow-md">
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-on-surface-variant text-[11px] font-bold tracking-widest uppercase">
                                                Total Mitigated
                                            </span>
                                            <MaterialIcon className="text-tertiary text-[18px]">
                                                verified
                                            </MaterialIcon>
                                        </div>
                                        <div className="mt-3">
                                            <span className="text-4xl font-extrabold tracking-tight">
                                                245
                                            </span>
                                            <p className="text-on-surface-variant mt-1 text-xs">
                                                Resolved vulnerabilities
                                            </p>
                                        </div>
                                    </div>
                                    <svg
                                        className="my-2 h-14 w-full"
                                        viewBox="0 0 140 45"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient
                                                id="greenGlow"
                                                x1="0"
                                                x2="0"
                                                y1="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#34d399"
                                                    stopOpacity=".3"
                                                />
                                                <stop
                                                    offset="100%"
                                                    stopColor="#34d399"
                                                    stopOpacity="0"
                                                />
                                            </linearGradient>
                                        </defs>
                                        <path
                                            d="M0,38 Q18,35 32,28 T65,30 T95,14 T120,18 T140,4 L140,45 L0,45 Z"
                                            fill="url(#greenGlow)"
                                        />
                                        <path
                                            d="M0,38 Q18,35 32,28 T65,30 T95,14 T120,18 T140,4"
                                            fill="none"
                                            stroke="#34d399"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                        <circle
                                            cx="140"
                                            cy="4"
                                            r="3"
                                            className="fill-tertiary"
                                        />
                                    </svg>
                                    <div className="text-tertiary flex items-center gap-1 text-[11px] font-medium">
                                        <span className="bg-tertiary h-1.5 w-1.5 rounded-full" />
                                        Speed to patch: 3.4 days avg
                                    </div>
                                </div>

                                <div className="bg-surface-container flex flex-col justify-between rounded-xl p-5 shadow-md">
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-on-surface-variant text-[11px] font-bold tracking-widest uppercase">
                                                Open Vulnerabilities
                                            </span>
                                            <span className="bg-error h-2 w-2 animate-ping rounded-full" />
                                        </div>
                                        <div className="mt-4 grid grid-cols-2 gap-2">
                                            <div className="bg-surface-container-high/60 rounded-lg p-2.5">
                                                <span className="text-error block text-2xl font-bold tracking-tight">
                                                    85
                                                </span>
                                                <span className="text-on-surface-variant text-[10px] font-bold tracking-wide uppercase">
                                                    Crit / High
                                                </span>
                                            </div>
                                            <div className="bg-surface-container-high/60 rounded-lg p-2.5">
                                                <span className="block text-2xl font-bold tracking-tight text-amber-400">
                                                    150
                                                </span>
                                                <span className="text-on-surface-variant text-[10px] font-bold tracking-wide uppercase">
                                                    Med / Low
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-surface-container-high/30 mt-4 rounded-lg px-2.5 py-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-medium">
                                                235 Total Unresolved
                                            </span>
                                            <span className="bg-error/10 text-error rounded px-1.5 py-0.5 text-[10px] font-bold uppercase">
                                                Action Req
                                            </span>
                                        </div>
                                        <div className="bg-surface-container-highest mt-2 flex h-1.5 w-full overflow-hidden rounded-full">
                                            <div
                                                className="bg-error h-full"
                                                style={{ width: '36%' }}
                                            />
                                            <div
                                                className="h-full bg-amber-400"
                                                style={{ width: '64%' }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="flex flex-col gap-3 xl:col-span-5">
                            <div className="flex items-center justify-between px-1">
                                <span className="text-on-surface-variant text-xs font-bold tracking-wider uppercase">
                                    Remediation Progress
                                </span>
                                <div className="flex items-center gap-3 text-xs">
                                    <span className="flex items-center gap-1.5">
                                        <span className="bg-primary h-2.5 w-2.5 rounded-full" />{' '}
                                        <span className="text-on-surface-variant text-[11px]">
                                            Mitigated
                                        </span>
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <span className="bg-error h-2.5 w-2.5 rounded-full" />{' '}
                                        <span className="text-on-surface-variant text-[11px]">
                                            Open Risks
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <div className="bg-surface-container flex flex-1 flex-col justify-between rounded-xl p-5 shadow-md">
                                <div className="relative my-auto h-44 w-full">
                                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-20">
                                        {[1, 2, 3, 4].map((item) => (
                                            <div
                                                key={item}
                                                className="bg-outline h-px w-full"
                                            />
                                        ))}
                                    </div>
                                    <svg
                                        className="h-full w-full overflow-visible"
                                        viewBox="0 0 320 140"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient
                                                id="purpleGradient"
                                                x1="0"
                                                x2="0"
                                                y1="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#a78bfa"
                                                    stopOpacity=".25"
                                                />
                                                <stop
                                                    offset="100%"
                                                    stopColor="#a78bfa"
                                                    stopOpacity="0"
                                                />
                                            </linearGradient>
                                        </defs>
                                        <path
                                            d="M0,105 C35,115 65,30 110,32 C150,35 180,95 220,90 C260,85 285,15 320,80 L320,140 L0,140 Z"
                                            fill="url(#purpleGradient)"
                                        />
                                        <path
                                            d="M0,105 C35,115 65,30 110,32 C150,35 180,95 220,90 C260,85 285,15 320,80"
                                            fill="none"
                                            stroke="#a78bfa"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M0,60 C40,40 70,85 110,95 C160,110 190,45 230,42 C265,40 290,105 320,100"
                                            fill="none"
                                            stroke="#ef4444"
                                            strokeDasharray="3 3"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                        />
                                        {[
                                            [110, 32],
                                            [220, 90],
                                            [320, 80],
                                        ].map(([x, y]) => (
                                            <circle
                                                key={`${x}-${y}`}
                                                cx={x}
                                                cy={y}
                                                r="3.5"
                                                className="fill-primary"
                                            />
                                        ))}
                                        <circle
                                            cx="230"
                                            cy="42"
                                            r="3.5"
                                            className="fill-error"
                                        />
                                    </svg>
                                </div>
                                <div className="border-surface-container-highest text-on-surface-variant flex items-center justify-between border-t pt-3 font-mono text-[11px]">
                                    {[
                                        'JAN',
                                        'FEB',
                                        'MAR',
                                        'APR',
                                        'MAY',
                                        'JUN',
                                    ].map((month) => (
                                        <span key={month}>{month}</span>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </div>

                    <section className="bg-surface-container flex flex-col gap-4 rounded-xl p-4 shadow-md md:p-6">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <h2 className="text-base font-bold tracking-tight">
                                    Project Summary &amp; Remediation Status
                                </h2>
                                <p className="text-on-surface-variant mt-0.5 text-xs">
                                    Continuous tracking across allocated
                                    security engineering sprints
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="relative w-full md:w-64">
                                    <MaterialIcon className="text-on-surface-variant absolute top-1/2 left-3 -translate-y-1/2 text-[18px]">
                                        search
                                    </MaterialIcon>
                                    <input
                                        value={filter}
                                        onChange={(event) => {
                                            setFilter(event.target.value);
                                            setPage(1);
                                        }}
                                        className="bg-surface-container-high text-on-surface placeholder:text-secondary focus:ring-primary h-8 w-full rounded-lg pr-3 pl-9 text-xs focus:ring-1 focus:outline-none"
                                        placeholder="Filter projects..."
                                    />
                                </div>
                                <button
                                    type="button"
                                    aria-label="Filter options"
                                    className="bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface rounded-lg p-1.5 transition-colors"
                                >
                                    <MaterialIcon className="text-[18px]">
                                        tune
                                    </MaterialIcon>
                                </button>
                            </div>
                        </div>

                        <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6">
                            <table className="w-full min-w-[760px] border-collapse text-left">
                                <thead>
                                    <tr className="bg-surface-container-low/60 text-on-surface-variant rounded-lg text-[11px] font-bold tracking-wider uppercase">
                                        <th className="rounded-l-lg px-4 py-3">
                                            Project Name
                                        </th>
                                        <th className="px-3 py-3">PM Owner</th>
                                        <th className="w-48 px-3 py-3">
                                            Remediation Progress
                                        </th>
                                        <th className="px-3 py-3">
                                            Vulnerability Status
                                        </th>
                                        <th className="px-3 py-3">
                                            Target Completion
                                        </th>
                                        <th className="px-3 py-3">Status</th>
                                        <th className="rounded-r-lg px-4 py-3 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-surface-container-highest/40 divide-y text-xs">
                                    {filteredProjects.map((project) => (
                                        <tr
                                            key={project.name}
                                            className="hover:bg-surface-container-high/50 transition-colors"
                                        >
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-2.5">
                                                    <MaterialIcon
                                                        className={`bg-surface-container-high rounded-md p-1.5 text-[20px] ${project.iconColor}`}
                                                    >
                                                        {project.icon}
                                                    </MaterialIcon>
                                                    <div>
                                                        <div className="text-on-surface text-sm font-medium">
                                                            {project.name}
                                                        </div>
                                                        <div className="text-on-surface-variant text-[11px]">
                                                            {project.subtitle}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3.5">
                                                <span className="bg-surface-container-high inline-flex items-center gap-2 rounded-full px-2.5 py-1">
                                                    <span className="bg-primary/20 text-primary flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold">
                                                        {project.owner.charAt(
                                                            0,
                                                        )}
                                                    </span>
                                                    <span className="text-xs">
                                                        {project.owner}
                                                    </span>
                                                </span>
                                            </td>
                                            <td className="px-3 py-3.5">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="bg-surface-container-highest h-1.5 flex-1 overflow-hidden rounded-full">
                                                        <div
                                                            className={`h-full rounded-full ${project.progressColor}`}
                                                            style={{
                                                                width: `${project.progress}%`,
                                                            }}
                                                        />
                                                    </div>
                                                    <span
                                                        className={`font-mono text-xs font-medium ${project.progress === 100 ? 'text-tertiary' : 'text-on-surface'}`}
                                                    >
                                                        {project.progress}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3.5">
                                                <div className="flex flex-wrap items-center gap-1.5">
                                                    {project.vulnerabilities.map(
                                                        (item) => (
                                                            <span
                                                                key={item}
                                                                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ${item.includes('Critical') || item.includes('High') ? 'bg-error-container text-on-error-container' : item === 'All Cleared' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-surface-container-highest text-on-surface-variant'}`}
                                                            >
                                                                <span
                                                                    className={`h-1.5 w-1.5 rounded-full ${item.includes('Critical') || item.includes('High') ? 'bg-error' : item === 'All Cleared' ? 'bg-tertiary' : 'bg-secondary'}`}
                                                                />
                                                                {item}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            </td>
                                            <td className="text-on-surface px-3 py-3.5 font-mono text-[11px]">
                                                {project.due}
                                            </td>
                                            <td className="px-3 py-3.5">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${project.statusClass}`}
                                                >
                                                    {project.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right">
                                                <button
                                                    type="button"
                                                    aria-label={`More actions for ${project.name}`}
                                                    className="text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface rounded p-1 transition-colors"
                                                >
                                                    <MaterialIcon className="text-[18px]">
                                                        more_horiz
                                                    </MaterialIcon>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredProjects.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="text-on-surface-variant px-4 py-8 text-center text-sm"
                                            >
                                                Tidak ada proyek yang cocok
                                                dengan pencarian.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="border-surface-container-highest text-on-surface-variant flex flex-col items-center justify-between gap-3 border-t pt-3 text-xs sm:flex-row">
                            <div>
                                Showing{' '}
                                <span className="text-on-surface font-semibold">
                                    {filteredProjects.length}
                                </span>{' '}
                                of{' '}
                                <span className="text-on-surface font-semibold">
                                    18
                                </span>{' '}
                                Active Security Projects
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPage((current) =>
                                            Math.max(1, current - 1),
                                        )
                                    }
                                    disabled={page === 1}
                                    className="bg-surface-container-high hover:bg-surface-container-highest rounded px-2.5 py-1 transition-colors disabled:opacity-40"
                                >
                                    Previous
                                </button>
                                {[1, 2, 3, 4].map((number) => (
                                    <button
                                        key={number}
                                        type="button"
                                        onClick={() => setPage(number)}
                                        className={`rounded px-2.5 py-1 text-xs ${page === number ? 'bg-primary text-on-primary font-semibold' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'}`}
                                    >
                                        {number}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPage((current) =>
                                            Math.min(4, current + 1),
                                        )
                                    }
                                    disabled={page === 4}
                                    className="bg-surface-container-high hover:bg-surface-container-highest rounded px-2.5 py-1 transition-colors disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </LayoutApp>
    );
}
