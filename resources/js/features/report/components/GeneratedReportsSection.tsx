
import type { ReportArchiveItem } from '@/features/report/type/report';

interface GeneratedReportsSectionProps {
    reports: ReportArchiveItem[];
}

export default function GeneratedReportsSection({
    reports,
}: GeneratedReportsSectionProps) {
    return (
        <section className="mb-8 flex flex-col gap-4 rounded-xl bg-[#121215] p-4 shadow-md md:p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-base font-bold tracking-tight text-[#fafafa]">
                        Generated Security Reports
                    </h2>
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">
                        Records stored in the reports table
                    </p>
                </div>
                <span className="font-mono text-xs text-[#71717a]">
                    {reports.length} Report(s)
                </span>
            </div>

            {reports.length === 0 ? (
                <div className="rounded-lg bg-[#0f0f12] p-6 text-center font-mono text-xs text-[#71717a]">
                    No generated reports found in database.
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {reports.map((rep) => (
                        <div
                            key={rep.id}
                            className="flex flex-col justify-between gap-3 rounded-lg bg-[#0f0f12] p-4 transition-colors hover:bg-[#18181b]"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded bg-[#7c3aed]/25 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#a78bfa]">
                                            {rep.format}
                                        </span>
                                        <span className="font-mono text-[11px] text-[#71717a]">
                                            {rep.scopeType}
                                        </span>
                                    </div>
                                    <h3 className="mt-1.5 text-sm font-semibold text-[#fafafa]">
                                        {rep.title}
                                    </h3>
                                </div>
                                <span className="shrink-0 font-mono text-[11px] text-[#71717a]">
                                    {rep.createdAtFormatted}
                                </span>
                            </div>

                            {rep.executiveSummary && (
                                <p className="text-xs leading-relaxed text-[#a1a1aa]">
                                    {rep.executiveSummary}
                                </p>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1e1e22] pt-2 font-mono text-[11px] text-[#71717a]">
                                <span>
                                    Target:{' '}
                                    <strong className="text-[#fafafa]">
                                        {rep.targetName}
                                    </strong>{' '}
                                    • By {rep.generatedByName}
                                </span>
                                <span className="text-[#a78bfa]">
                                    {rep.filePath}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
