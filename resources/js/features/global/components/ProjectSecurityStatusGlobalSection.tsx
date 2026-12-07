import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { ProjectSecurityStatusGlobalProps } from '../type/global';

function getScoreColor(score: number): string {
    if (score >= 75) return 'text-[#ef4444]';
    if (score >= 45) return 'text-amber-400';
    return 'text-[#34d399]';
}

function ProjectSecurityStatusGlobalSection({
    audits,
    liveSummaries,
    summary,
}: ProjectSecurityStatusGlobalProps) {
    const [filterText, setFilterText] = useState('');

    const filteredRows = useMemo(() => {
        const q = filterText.toLowerCase().trim();
        return audits.filter(
            (row) =>
                !q ||
                row.name.toLowerCase().includes(q) ||
                row.scope.toLowerCase().includes(q),
        );
    }, [audits, filterText]);

    const velocitySign = summary.remediationVelocityPercent > 0 ? '+' : '';

    return (
        <div className="flex flex-col rounded-xl bg-[#121215] p-5 shadow-md">
            <div className="mb-4 flex flex-col justify-between gap-3 pb-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold text-[#fafafa]">
                        Project Security Status
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-2.5 py-0.5 font-mono text-[11px] text-[#34d399]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                        {filteredRows.length} Audits Tracked
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="relative">
                        <span className="material-symbols-outlined absolute top-1/2 left-2.5 -translate-y-1/2 text-[16px] text-[#71717a]">
                            filter_list
                        </span>
                        <input
                            type="text"
                            value={filterText}
                            onChange={(e) => setFilterText(e.target.value)}
                            placeholder="Filter audit name..."
                            className="h-8 w-44 rounded-lg bg-[#18181b] pr-3 pl-8 text-xs text-[#fafafa] placeholder:text-[#71717a] focus:ring-1 focus:ring-[#a78bfa] focus:outline-none sm:w-56"
                        />
                    </div>
                    <Link
                        href="/vulnerabilities"
                        prefetch
                        className="flex h-8 items-center rounded-lg bg-[#18181b] px-2.5 text-[#71717a] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                        title="View vulnerabilities"
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            more_vert
                        </span>
                    </Link>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                            <th className="px-3 py-2.5 font-medium">
                                Project Name
                            </th>
                            <th className="px-3 py-2.5 font-medium">
                                Vulnerabilities
                            </th>
                            <th className="px-3 py-2.5 font-medium">Status</th>
                            <th className="px-3 py-2.5 text-center font-medium">
                                Risk Score
                            </th>
                            <th className="min-w-[140px] px-3 py-2.5 font-medium">
                                Remediation
                            </th>
                            <th className="w-10 px-3 py-2.5 text-right font-medium" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-transparent text-xs">
                        {filteredRows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-3 py-8 text-center font-mono text-xs text-[#71717a]"
                                >
                                    No security audits found in database.
                                </td>
                            </tr>
                        ) : (
                            filteredRows.map((row) => {
                                const live = liveSummaries[String(row.id)];
                                const high = live?.high ?? row.high;
                                const med = live?.medium ?? row.med;
                                const low = live?.low ?? row.low;

                                return (
                                    <tr
                                        key={row.id}
                                        className="group rounded-lg transition-colors hover:bg-[#18181b]/60"
                                    >
                                        <td className="px-3 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181b] text-[#a78bfa] transition-transform group-hover:scale-105">
                                                    <span className="material-symbols-outlined text-[18px]">
                                                        {row.icon || 'security'}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="leading-tight font-medium text-[#fafafa]">
                                                        {row.name}
                                                    </span>
                                                    <span className="font-mono text-[10px] text-[#71717a]">
                                                        {row.scope}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <div className="flex items-center gap-1.5 font-mono text-[11px]">
                                                <span className="inline-flex items-center gap-1 rounded bg-[#3b1111]/60 px-1.5 py-0.5 text-[#ef4444]">
                                                    <span className="material-symbols-outlined text-[12px]">
                                                        local_fire_department
                                                    </span>
                                                    {high}
                                                </span>
                                                <span className="inline-flex items-center gap-1 rounded bg-[#2e1f08]/80 px-1.5 py-0.5 text-amber-400">
                                                    <span className="material-symbols-outlined text-[12px]">
                                                        shield
                                                    </span>
                                                    {med}
                                                </span>
                                                <span className="inline-flex items-center gap-1 rounded bg-[#065f46]/60 px-1.5 py-0.5 text-[#34d399]">
                                                    <span className="material-symbols-outlined text-[12px]">
                                                        lock_open
                                                    </span>
                                                    {low}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            {row.statusStyle === 'green' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#065f46]/60 px-2 py-0.5 text-[11px] font-medium text-[#34d399]">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                                    {row.status}
                                                </span>
                                            )}
                                            {row.statusStyle === 'amber' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2e1f08]/80 px-2 py-0.5 text-[11px] font-medium text-amber-400">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                                    {row.status}
                                                </span>
                                            )}
                                            {row.statusStyle === 'red' && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3b1111]/60 px-2 py-0.5 text-[11px] font-medium text-[#ef4444]">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                                                    {row.status}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-3 py-3 text-center">
                                            <span
                                                className={`inline-block rounded bg-[#1e1e22] px-2.5 py-0.5 font-mono font-bold ${getScoreColor(row.score)}`}
                                            >
                                                {row.score}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3">
                                            <div className="flex items-center gap-3">
                                                <span className="w-8 font-mono text-[11px] text-[#71717a]">
                                                    {row.remediation}%
                                                </span>
                                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e22]">
                                                    <div
                                                        className="h-full rounded-full bg-[#a78bfa]"
                                                        style={{
                                                            width: `${Math.min(100, Math.max(0, row.remediation))}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3 text-right">
                                            <Link
                                                href={`/vulnerabilities?target_id=${row.id}`}
                                                prefetch
                                                className="inline-flex rounded p-1 text-[#71717a] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">
                                                    more_horiz
                                                </span>
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* <div className="mt-4 flex flex-col items-center justify-between gap-3 pt-3 font-mono text-[11px] text-[#71717a] sm:flex-row">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                    <span>
                        Continuous Threat Exposure (CTEM) active across{' '}
                        {summary.totalRepositories} targets
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span>
                        Average Risk Score:{' '}
                        <strong className="text-[#fafafa]">
                            {summary.averageRiskScore.toFixed(1)} / 100
                        </strong>
                    </span>
                    <span>
                        Remediation Velocity:{' '}
                        <strong className="text-[#34d399]">
                            {velocitySign}
                            {summary.remediationVelocityPercent}% wk/wk
                        </strong>
                    </span>
                </div>
            </div> */}
        </div>
    );
}

export default ProjectSecurityStatusGlobalSection;
