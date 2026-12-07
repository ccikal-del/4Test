import { OwaspAlert, OwaspAlertsSectionProps, OwaspResult } from '../type/scan';

function countAlertsBySeverity(alerts: OwaspAlert[]) {
    const counts = { high: 0, medium: 0, low: 0, informational: 0 };

    for (const alert of alerts) {
        const risk = alert.risk.toLowerCase();

        if (risk === 'high') counts.high += 1;
        else if (risk === 'medium') counts.medium += 1;
        else if (risk === 'low') counts.low += 1;
        else counts.informational += 1;
    }

    return counts;
}

function getAlerts(result: OwaspResult | null) {
    return result?.alerts ?? [];
}

function OwaspAlertsSection({ result, error }: OwaspAlertsSectionProps) {
    if (result === null && error === null) {
        return null;
    }

    const alerts = getAlerts(result);
    const counts = countAlertsBySeverity(alerts);

    const summaryCards = [
        {
            label: 'High',
            value: counts.high,
            colorClass: 'text-[#ef4444]',
        },
        {
            label: 'Medium',
            value: counts.medium,
            colorClass: 'text-[#a78bfa]',
        },
        {
            label: 'Low',
            value: counts.low,
            colorClass: 'text-[#71717a]',
        },
    ];

    return (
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
                    {alerts.length} ALERTS
                </span>
            </div>

            {error !== null ? (
                <div className="rounded-lg bg-[#3b1111]/60 p-4 font-mono text-xs text-[#fca5a5]">
                    {error}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-3 gap-2">
                        {summaryCards.map((card) => (
                            <div
                                key={card.label}
                                className="flex flex-col rounded-lg bg-[#0f0f12] p-3"
                            >
                                <span
                                    className={`font-mono text-[11px] tracking-wider uppercase ${card.colorClass}`}
                                >
                                    {card.label}
                                </span>
                                <span className="mt-1 text-xl font-bold text-[#fafafa]">
                                    {card.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex max-h-64 flex-col gap-0 overflow-y-auto rounded-lg bg-[#09090b] p-3 font-mono text-[11px]">
                        {alerts.length === 0 ? (
                            <div className="text-[#71717a]">
                                &gt; No alerts returned for this target.
                            </div>
                        ) : (
                            alerts.map((alert, index) => (
                                <div
                                    key={`${alert.url}-${alert.alert}-${index}`}
                                    className="truncate text-[#fafafa]"
                                >
                                    &gt; [{alert.risk.toUpperCase()}]{' '}
                                    {alert.alert}
                                    {alert.param ? ` (${alert.param})` : ''}
                                </div>
                            ))
                        )}
                    </div>
                </>
            )}
        </section>
    );
}

export default OwaspAlertsSection;
