
import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import type { ReportProjectRow } from '@/features/report/type/report';
import { MaterialIcon } from './HeaderReportSection';

interface ProjectSummarySectionProps {
    projects: ReportProjectRow[];
}

const PAGE_SIZE = 5;

export default function ProjectSummarySection({
    projects,
}: ProjectSummarySectionProps) {
    const [filter, setFilter] = useState('');
    const [page, setPage] = useState(1);

    const filteredProjects = useMemo(
        () =>
            projects.filter((project) =>
                `${project.name} ${project.subtitle} ${project.owner} ${project.status} ${project.vulnerabilities.join(' ')}`
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
            ),
        [projects, filter],
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProjects.length / PAGE_SIZE),
    );

    const safePage = Math.min(page, totalPages);

    const paginatedProjects = useMemo(() => {
        const start = (safePage - 1) * PAGE_SIZE;
        return filteredProjects.slice(start, start + PAGE_SIZE);
    }, [filteredProjects, safePage]);

    const getStatusBadgeClasses = (tone: ReportProjectRow['statusTone']) => {
        switch (tone) {
            case 'green':
                return 'bg-[#065f46]/50 text-[#34d399]';
            case 'red':
                return 'bg-[#3b1111]/70 text-[#fca5a5]';
            case 'amber':
                return 'bg-[#2e1f08]/80 text-amber-300';
            default:
                return 'bg-[#7c3aed]/25 text-[#a78bfa]';
        }
    };

    const getProgressBarColor = (tone: ReportProjectRow['statusTone']) => {
        switch (tone) {
            case 'red':
                return 'bg-[#ef4444]';
            case 'amber':
                return 'bg-amber-400';
            case 'green':
                return 'bg-[#34d399]';
            default:
                return 'bg-[#a78bfa]';
        }
    };

    return (
        <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-4 shadow-md md:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <h2 className="text-base font-bold tracking-tight text-[#fafafa]">
                        Project Summary &amp; Remediation Status
                    </h2>
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">
                        Continuous tracking across targets and scan findings
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative w-full md:w-64">
                        <MaterialIcon className="absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-[#a1a1aa]">
                            search
                        </MaterialIcon>
                        <input
                            value={filter}
                            onChange={(event) => {
                                setFilter(event.target.value);
                                setPage(1);
                            }}
                            className="h-8 w-full rounded-lg bg-[#18181b] pr-3 pl-9 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none"
                            placeholder="Filter projects..."
                        />
                    </div>
                </div>
            </div>

            <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6">
                <table className="w-full min-w-[760px] border-collapse text-left">
                    <thead>
                        <tr className="rounded-lg bg-[#0f0f12] text-[11px] font-bold tracking-wider text-[#a1a1aa] uppercase">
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
                            <th className="px-3 py-3">Last Activity</th>
                            <th className="px-3 py-3">Status</th>
                            <th className="rounded-r-lg px-4 py-3 text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#1e1e22] text-xs">
                        {paginatedProjects.map((project) => (
                            <tr
                                key={project.id}
                                className="transition-colors hover:bg-[#18181b]/50"
                            >
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-2.5">
                                        <MaterialIcon className="rounded-md bg-[#18181b] p-1.5 text-[20px] text-[#a78bfa]">
                                            {project.icon}
                                        </MaterialIcon>
                                        <div>
                                            <div className="text-sm font-medium text-[#fafafa]">
                                                {project.name}
                                            </div>
                                            <div className="font-mono text-[11px] text-[#71717a]">
                                                {project.subtitle}
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-3 py-3.5">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-[#18181b] px-2.5 py-1">
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7c3aed]/25 text-[10px] font-bold text-[#a78bfa]">
                                            {project.owner.charAt(0)}
                                        </span>
                                        <span className="text-xs text-[#fafafa]">
                                            {project.owner}
                                        </span>
                                    </span>
                                </td>

                                <td className="px-3 py-3.5">
                                    <div className="flex items-center gap-2.5">
                                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1e1e22]">
                                            <div
                                                className={`h-full rounded-full ${getProgressBarColor(project.statusTone)}`}
                                                style={{
                                                    width: `${project.progress}%`,
                                                }}
                                            />
                                        </div>
                                        <span
                                            className={`font-mono text-xs font-medium ${
                                                project.progress === 100
                                                    ? 'text-[#34d399]'
                                                    : 'text-[#fafafa]'
                                            }`}
                                        >
                                            {project.progress}%
                                        </span>
                                    </div>
                                </td>

                                <td className="px-3 py-3.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {project.vulnerabilities.map((item) => (
                                            <span
                                                key={item}
                                                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ${
                                                    item.includes('Critical') ||
                                                    item.includes('High')
                                                        ? 'bg-[#3b1111] text-[#fca5a5]'
                                                        : item === 'All Cleared'
                                                          ? 'bg-[#065f46]/50 text-[#34d399]'
                                                          : 'bg-[#18181b] text-[#a1a1aa]'
                                                }`}
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full ${
                                                        item.includes('Critical') ||
                                                        item.includes('High')
                                                            ? 'bg-[#ef4444]'
                                                            : item === 'All Cleared'
                                                              ? 'bg-[#34d399]'
                                                              : 'bg-amber-400'
                                                    }`}
                                                />
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </td>

                                <td className="px-3 py-3.5 font-mono text-[11px] text-[#a1a1aa]">
                                    {project.due}
                                </td>

                                <td className="px-3 py-3.5">
                                    <span
                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(project.statusTone)}`}
                                    >
                                        {project.status}
                                    </span>
                                </td>

                                <td className="px-4 py-3.5 text-right">
                                    <Link
                                        href={`/vulnerabilities?target_id=${project.id}`}
                                        prefetch
                                        aria-label={`View findings for ${project.name}`}
                                        className="inline-flex rounded p-1 text-[#a1a1aa] transition-colors hover:bg-[#18181b] hover:text-[#fafafa]"
                                    >
                                        <MaterialIcon className="text-[18px]">
                                            more_horiz
                                        </MaterialIcon>
                                    </Link>
                                </td>
                            </tr>
                        ))}

                        {paginatedProjects.length === 0 && (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="px-4 py-8 text-center text-sm text-[#71717a]"
                                >
                                    No security projects found in database.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#27272a] pt-3 text-xs text-[#a1a1aa] sm:flex-row">
                <div>
                    Showing{' '}
                    <span className="font-semibold text-[#fafafa]">
                        {paginatedProjects.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-semibold text-[#fafafa]">
                        {filteredProjects.length}
                    </span>{' '}
                    Active Security Targets
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() =>
                            setPage((current) => Math.max(1, current - 1))
                        }
                        disabled={safePage === 1}
                        className="cursor-pointer rounded bg-[#18181b] px-2.5 py-1 transition-colors hover:bg-[#1e1e22] disabled:opacity-40"
                    >
                        Previous
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, idx) => idx + 1,
                    ).map((number) => (
                        <button
                            key={number}
                            type="button"
                            onClick={() => setPage(number)}
                            className={`cursor-pointer rounded px-2.5 py-1 text-xs ${
                                safePage === number
                                    ? 'bg-[#a78bfa] font-semibold text-[#0a0012]'
                                    : 'bg-[#18181b] text-[#a1a1aa] hover:bg-[#1e1e22] hover:text-[#fafafa]'
                            }`}
                        >
                            {number}
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() =>
                            setPage((current) =>
                                Math.min(totalPages, current + 1),
                            )
                        }
                        disabled={safePage === totalPages}
                        className="cursor-pointer rounded bg-[#18181b] px-2.5 py-1 transition-colors hover:bg-[#1e1e22] disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </section>
    );
}
