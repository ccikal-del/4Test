export interface ScanTargetOption {
    id: number;
    name: string;
    targetUrl: string;
    targetType: string;
    environment: string;
    isVerified: boolean;
}

export interface ScanProfileItem {
    id: number;
    name: string;
    zapScanPolicy: string;
    spiderEnabled: boolean;
    activeScanEnabled: boolean;
    maxDurationMinutes: number;
}

export interface ActiveScanFinding {
    id: number;
    title: string;
    severity: string;
    url: string;
    status: string;
}

export interface ActiveScanData {
    id: number;
    zapScanId: string;
    status: string;
    progress: number;
    elapsedText: string;
    targetId: number;
    targetName: string;
    targetUrl: string;
    profileName: string;
    summaryHigh: number;
    summaryMedium: number;
    summaryLow: number;
    findings: ActiveScanFinding[];
}

export interface RecentScanItem {
    id: number;
    zapScanId: string;
    status?: string;
    progress?: number;
    targetId: number;
    targetName: string;
    targetUrl: string;
    profileName: string;
    finishedAtHuman: string;
    summaryHigh: number;
    summaryMedium: number;
    summaryLow: number;
}

export interface ScanPageProps {
    targets: ScanTargetOption[];
    scanProfiles: ScanProfileItem[];
    activeScan: ActiveScanData | null;
    recentScans: RecentScanItem[];
}

export interface OwaspAlert {
    alert: string;
    risk: string;
    url: string;
    param?: string;
}

export interface OwaspResult {
    alerts?: OwaspAlert[];
}

export interface ScanConfigurationSectionProps {
    targets: ScanTargetOption[];
    scanProfiles: ScanProfileItem[];
    selectedTargetId: string;
    selectedProfileId: string;
    throttle: number;
    submitting: boolean;
    scanStartedNotice: boolean;
    onTargetChange: (targetId: string) => void;
    onProfileChange: (profileId: string) => void;
    onThrottleChange: (throttle: number) => void;
    onStartScan: () => void;
}

export interface ActiveScanSectionProps {
    activeScan: ActiveScanData | null;
    completedScan?: RecentScanItem | null;
    updatingStatus: boolean;
    onUpdateStatus: (status: string) => void;
    onDismissCompleted?: () => void;
}

export interface OwaspAlertsSectionProps {
    result: OwaspResult | null;
    error: string | null;
}

export interface RecentScansSectionProps {
    recentScans: RecentScanItem[];
}
