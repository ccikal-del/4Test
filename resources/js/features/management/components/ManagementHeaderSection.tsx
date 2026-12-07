
interface ManagementHeaderSectionProps {
    targetCount: number;
}

export default function ManagementHeaderSection({
    targetCount,
}: ManagementHeaderSectionProps) {
    return (
        <div className="flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
            <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                    <span className="rounded bg-[#18181b] px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#a78bfa] uppercase">
                        Scope Enforcer
                    </span>
                    <span className="font-mono text-xs text-[#71717a]">
                        {targetCount} TARGETS // SEC-INTERNAL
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
    );
}
