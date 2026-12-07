import { Head, router } from '@inertiajs/react';
import { type ReactNode, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';

import ScanConfigurationSection from '@/features/scan/components/ScanConfigurationSection';
import ActiveScanSection from '@/features/scan/components/ActiveScanSection';
import OwaspAlertsSection from '@/features/scan/components/OwaspAlertsSection';
import RecentScansSection from '@/features/scan/components/RecentScansSection';

import type { OwaspResult, ScanPageProps } from '@/features/scan/type/scan';

export default function ScanPage({
    targets,
    scanProfiles,
    activeScan,
    recentScans,
}: ScanPageProps) {
    const [selectedTargetId, setSelectedTargetId] = useState<string>(
        targets[0] ? String(targets[0].id) : '',
    );
    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );
    const [throttle, setThrottle] = useState(50);
    const [submitting, setSubmitting] = useState(false);
    const [scanStartedNotice, setScanStartedNotice] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [owaspResult, setOwaspResult] = useState<OwaspResult | null>(null);
    const [scanError, setScanError] = useState<string | null>(null);
    const { scanOWASP } = useZap();

    const owaspAlerts = useMemo(() => owaspResult?.alerts ?? [], [owaspResult]);

    const owaspCounts = useMemo(
        () =>
            owaspAlerts.reduce(
                (counts, alert) => {
                    const risk = alert.risk.toLowerCase();
                    if (risk === 'high') counts.high += 1;
                    else if (risk === 'medium') counts.medium += 1;
                    else if (risk === 'low') counts.low += 1;
                    else counts.informational += 1;

                    return counts;
                },
                { high: 0, medium: 0, low: 0, informational: 0 },
            ),
        [owaspAlerts],
    );

    const handleStartScan = async () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        if (!target || !selectedProfileId || submitting) {
            return;
        }

        setSubmitting(true);
        setScanError(null);

        const response = await scanOWASP(target.targetUrl);

        if (!response?.success) {
            setScanError(response?.message ?? 'Unable to fetch ZAP alerts.');
            setSubmitting(false);
            return;
        }

        setOwaspResult((response.data ?? null) as OwaspResult | null);
        setScanStartedNotice(true);
        setTimeout(() => setScanStartedNotice(false), 2000);
        setSubmitting(false);
    };

    const handleUpdateStatus = (nextStatus: string) => {
        if (!activeScan || updatingStatus) {
            return;
        }
        setUpdatingStatus(true);
        router.patch(
            `/scan-jobs/${activeScan.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onFinish: () => setUpdatingStatus(false),
            },
        );
    };

    const isPaused = activeScan?.status === 'paused';
    const isStopped = activeScan?.status === 'stopped';

    return (
        <div className="flex w-full flex-col pb-16">
            <Head title="Scan Center" />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-7">
                    <ScanConfigurationSection
                        targets={targets}
                        scanProfiles={scanProfiles}
                        selectedTargetId={selectedTargetId}
                        setSelectedTargetId={setSelectedTargetId}
                        selectedProfileId={selectedProfileId}
                        setSelectedProfileId={setSelectedProfileId}
                        throttle={throttle}
                        setThrottle={setThrottle}
                        submitting={submitting}
                        scanStartedNotice={scanStartedNotice}
                        handleStartScan={handleStartScan}
                    />
                </div>

                <div className="flex flex-col gap-6 lg:col-span-5">
                    <ActiveScanSection
                        activeScan={activeScan}
                        updatingStatus={updatingStatus}
                        isPaused={Boolean(isPaused)}
                        isStopped={Boolean(isStopped)}
                        handleUpdateStatus={handleUpdateStatus}
                    />

                    {(owaspResult !== null || scanError !== null) && (
                        <OwaspAlertsSection
                            owaspResult={owaspResult}
                            scanError={scanError}
                            owaspAlerts={owaspAlerts}
                            owaspCounts={owaspCounts}
                        />
                    )}

                    <RecentScansSection recentScans={recentScans} />
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
