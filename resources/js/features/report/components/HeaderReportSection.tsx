
import { router } from '@inertiajs/react';
import { useState } from 'react';

const RANGES = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'ytd', label: 'Year to Date' },
] as const;

export function MaterialIcon({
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

interface HeaderReportSectionProps {
    selectedRange: string;
    reportsCount: number;
}

export default function HeaderReportSection({
    selectedRange,
    reportsCount,
}: HeaderReportSectionProps) {
    const [rangeOpen, setRangeOpen] = useState(false);

    const currentRangeLabel =
        RANGES.find((r) => r.value === selectedRange)?.label ?? 'Last 30 Days';

    const handleSelectRange = (rangeValue: string) => {
        setRangeOpen(false);
        router.get(
            window.location.pathname,
            { range: rangeValue },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <>
            <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">
                            Executive Reporting &amp; PM Summary
                        </h1>
                        <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[11px] font-medium text-[#34d399]">
                            {reportsCount} Reports Archived
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-[#a1a1aa]">
                        Cross-platform vulnerability burndown and remediation
                        health metrics.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <MaterialIcon className="text-[16px] text-[#a78bfa]">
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
                            link.download = '4test-report.html';
                            link.click();
                            URL.revokeObjectURL(url);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#18181b] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#1e1e22]"
                    >
                        <MaterialIcon className="text-[16px] text-[#34d399]">
                            code
                        </MaterialIcon>
                        Export HTML
                    </button>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setRangeOpen((open) => !open)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#121215] px-3.5 py-2 text-xs font-medium text-[#fafafa] shadow-sm transition-colors hover:bg-[#18181b]"
                        >
                            <MaterialIcon className="text-[16px] text-[#a1a1aa]">
                                calendar_today
                            </MaterialIcon>
                            {currentRangeLabel}
                            <MaterialIcon className="text-[16px] text-[#a1a1aa]">
                                expand_more
                            </MaterialIcon>
                        </button>

                        {rangeOpen && (
                            <div className="absolute right-0 z-30 mt-2 w-44 rounded-lg border border-[#27272a] bg-[#18181b] py-1 text-xs shadow-xl">
                                {RANGES.map((range) => (
                                    <button
                                        key={range.value}
                                        type="button"
                                        onClick={() =>
                                            handleSelectRange(range.value)
                                        }
                                        className={`w-full cursor-pointer px-3 py-1.5 text-left transition-colors hover:bg-[#1e1e22] ${
                                            selectedRange === range.value
                                                ? 'font-medium text-[#a78bfa]'
                                                : 'text-[#fafafa]'
                                        }`}
                                    >
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
