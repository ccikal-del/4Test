
interface ActivityLogSectionProps {
    latestJobMeta: {
        id: number;
        status: string;
        targetName: string;
        updatedAt?: string | null;
    } | null;
}

export default function ActivityLogSection({
    latestJobMeta,
}: ActivityLogSectionProps) {
    return (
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
    );
}
