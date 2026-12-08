import { Head, router } from '@inertiajs/react';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';
import ActiveScanSection from '@/features/scan/components/ActiveScanSection';
import OwaspAlertsSection from '@/features/scan/components/OwaspAlertsSection';
import RecentScansSection from '@/features/scan/components/RecentScansSection';
import ScanConfigurationSection from '@/features/scan/components/ScanConfigurationSection';
import { ScanPageProps } from '@/features/scan/type/scan';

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
    const [scanError, setScanError] = useState<string | null>(null);
    const [completedScanId, setCompletedScanId] = useState<number | null>(null);
    const trackedScanIdRef = useRef<number | null>(activeScan?.id ?? null);
    const awaitingFastCompleteRef = useRef(false);
    const { addTask } = useZap();

    const activeScanId = activeScan?.id;
    const activeScanStatus = activeScan?.status;

    // Remember the active scan ID so we can show its 100% Completed card once finished.
    useEffect(() => {
        if (activeScanId !== undefined) {
            trackedScanIdRef.current = activeScanId;
            awaitingFastCompleteRef.current = false;
            setCompletedScanId(null);
            return;
        }

        if (trackedScanIdRef.current !== null) {
            const finishedId = trackedScanIdRef.current;
            trackedScanIdRef.current = null;
            if (recentScans.some((scan) => scan.id === finishedId)) {
                setCompletedScanId(finishedId);
            }
        } else if (awaitingFastCompleteRef.current && recentScans[0]) {
            awaitingFastCompleteRef.current = false;
            setCompletedScanId(recentScans[0].id);
        }
    }, [activeScanId, recentScans]);

    const completedScan = useMemo(() => {
        if (activeScan || completedScanId === null) {
            return null;
        }

        return recentScans.find((scan) => scan.id === completedScanId) ?? null;
    }, [activeScan, completedScanId, recentScans]);

    // Poll progress while a scan is active; the server syncs it from ZAP and stores in DB.
    useEffect(() => {
        if (activeScanId === undefined || activeScanStatus === 'paused') {
            return;
        }

        const timer = window.setInterval(() => {
            router.reload({ only: ['activeScan', 'recentScans'] });
        }, 2500);

        return () => window.clearInterval(timer);
    }, [activeScanId, activeScanStatus]);

    const handleStartScan = async () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        if (!target || !target.isVerified || !selectedProfileId || submitting) {
            return;
        }

        setSubmitting(true);
        setScanError(null);
        setCompletedScanId(null);

        const response = await addTask(target.targetUrl);
        const zapScanId = response?.data?.scan;
        const hasZapScanId =
            zapScanId !== undefined &&
            zapScanId !== null &&
            String(zapScanId).trim() !== '';

        if (!response?.success || !hasZapScanId) {
            setScanError(
                response?.message ??
                    'Unable to start ZAP spider scan. Make sure OWASP ZAP is running.',
            );
            setSubmitting(false);
            return;
        }

        awaitingFastCompleteRef.current = true;

        router.post(
            '/scan-jobs',
            {
                target_id: target.id,
                scan_profile_id: Number(selectedProfileId),
                zap_scan_id: String(zapScanId),
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setScanStartedNotice(true);
                    setTimeout(() => setScanStartedNotice(false), 2500);
                },
                onError: () => {
                    awaitingFastCompleteRef.current = false;
                    setScanError('Failed to save scan job to database.');
                },
                onFinish: () => setSubmitting(false),
            },
        );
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
                        completedScan={completedScan}
                        updatingStatus={updatingStatus}
                        onUpdateStatus={handleUpdateStatus}
                        onDismissCompleted={() => setCompletedScanId(null)}
                    />

                    <OwaspAlertsSection result={null} error={scanError} />

                    <RecentScansSection recentScans={recentScans} />
                </div>
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
