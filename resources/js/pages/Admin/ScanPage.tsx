import { Head, router } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';
import ActiveScanSection from '@/features/scan/components/ActiveScanSection';
import OwaspAlertsSection from '@/features/scan/components/OwaspAlertsSection';
import RecentScansSection from '@/features/scan/components/RecentScansSection';
import ScanConfigurationSection from '@/features/scan/components/ScanConfigurationSection';
import { OwaspResult, ScanPageProps } from '@/features/scan/type/scan';

export default function ScanPage({
    targets,
    scanProfiles,
    activeScan,
    recentScans,
}: ScanPageProps) {
    const [selectedTargetId, setSelectedTargetId] = useState<string>(() => {
        const firstTarget =
            targets.find((target) => target.isVerified) ?? targets[0];

        return firstTarget ? String(firstTarget.id) : '';
    });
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

    const activeScanId = activeScan?.id;

    // Poll progress while a scan is active; the server syncs it from ZAP first.
    useEffect(() => {
        if (activeScanId === undefined) {
            return;
        }

        const timer = window.setInterval(() => {
            router.reload({ only: ['activeScan', 'recentScans'] });
        }, 5000);

        return () => window.clearInterval(timer);
    }, [activeScanId]);

    const handleStartScan = async () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        if (!target || !target.isVerified || !selectedProfileId || submitting) {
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

    return (
        <div className="flex w-full flex-col pb-16">
            <Head title="Scan Center" />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-7">
                    <ScanConfigurationSection
                        targets={targets}
                        scanProfiles={scanProfiles}
                        selectedTargetId={selectedTargetId}
                        selectedProfileId={selectedProfileId}
                        throttle={throttle}
                        submitting={submitting}
                        scanStartedNotice={scanStartedNotice}
                        onTargetChange={setSelectedTargetId}
                        onProfileChange={setSelectedProfileId}
                        onThrottleChange={setThrottle}
                        onStartScan={handleStartScan}
                    />
                </div>

                <div className="flex flex-col gap-6 lg:col-span-5">
                    <ActiveScanSection
                        activeScan={activeScan}
                        updatingStatus={updatingStatus}
                        onUpdateStatus={handleUpdateStatus}
                    />

                    <OwaspAlertsSection
                        result={owaspResult}
                        error={scanError}
                    />

                    <RecentScansSection recentScans={recentScans} />
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
