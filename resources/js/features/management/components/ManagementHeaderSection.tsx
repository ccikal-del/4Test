interface ManagementHeaderSectionProps {
    targetCount: number;
}

export default function ManagementHeaderSection({
    targetCount,
}: ManagementHeaderSectionProps) {
    return (
        <div className="space-y-1.5 pt-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                Internal Penetration Testing Target Management
            </h1>

            <p className="max-w-3xl text-sm text-[#a1a1aa]">
                {targetCount} targets registered. External domain scanning is
                strictly blocked.
            </p>
        </div>
    );
}