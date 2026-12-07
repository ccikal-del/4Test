
import type { OwaspAlert, OwaspResult } from '@/features/scan/type/scan';

interface OwaspAlertsSectionProps {
    owaspResult: OwaspResult | null;
    scanError: string | null;
    owaspAlerts: OwaspAlert[];
    owaspCounts: {
        high: number;
        medium: number;
        low: number;
        informational: number;
    };
}

export default function OwaspAlertsSection({
    owaspResult,
    scanError,
    owaspAlerts,
    owaspCounts,
}: OwaspAlertsSectionProps) {
    return (
        <>
            {(owaspResult !== null || scanError !== null) && (
                <section className="flex flex-col gap-4 rounded-xl bg-[#121215] p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                radar
                            </span>
                            <h3 className="text-sm font-semibold text-[#fafafa]">
                                Live OWASP ZAP Alerts
                            </h3>
                        </div>

                        <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]">
                            {owaspAlerts.length} ALERTS
                        </span>
                    </div>

                    {scanError !== null ? (
                        <div className="rounded-lg bg-[#3b1111]/60 p-4 font-mono text-xs text-[#fca5a5]">
                            {scanError}
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#ef4444] uppercase">
                                        High
                                    </span>
                                    <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                        {owaspCounts.high}
                                    </span>
                                </div>

                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#a78bfa] uppercase">
                                        Medium
                                    </span>
                                    <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                        {owaspCounts.medium}
                                    </span>
                                </div>

                                <div className="flex flex-col rounded-lg bg-[#0f0f12] p-3">
                                    <span className="font-mono text-[11px] tracking-wider text-[#71717a] uppercase">
                                        Low
                                    </span>
                                    <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                        {owaspCounts.low}
                                    </span>
                                </div>
                            </div>

                            <div className="flex max-h-64 flex-col gap-0 overflow-y-auto rounded-lg bg-[#09090b] p-3 font-mono text-[11px]">
                                {owaspAlerts.length === 0 ? (
                                    <div className="text-[#71717a]">
                                        &gt; No alerts returned for this target.
                                    </div>
                                ) : (
                                    owaspAlerts.map((alert, index) => (
                                        <div
                                            key={`${alert.url}-${alert.alert}-${index}`}
                                            className="truncate text-[#fafafa]"
                                        >
                                            &gt; [{alert.risk.toUpperCase()}]{' '}
                                            {alert.alert}
                                            {alert.param
                                                ? ` (${alert.param})`
                                                : ''}
                                        </div>
                                    ))
                                )}
                            </div>
                        </>
                    )}
                </section>
            )}
        </>
    );
}
