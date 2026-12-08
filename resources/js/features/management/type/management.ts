
export type TargetStatus = 'verified' | 'pending' | 'unverified';

export type FilterTab = 'all' | 'verified' | 'action';

export interface TargetRow {
    id: number;
    name: string;
    address: string;
    subtitle: string;
    icon: string;
    targetType: string;
    environment: string;
    profile: string;
    profileId: number | null;
    status: TargetStatus;
    addedBy: string;
    initial: string;
    latestScanStatus?: string | null;
    latestScanId?: number | null;
}

export interface ScanProfileOption {
    id: number;
    name: string;
    zapScanPolicy: string;
    maxDurationMinutes: number;
    spiderEnabled: boolean;
    activeScanEnabled: boolean;
}

export interface ManagementPermissions {
    canCreateTarget: boolean;
    canApproveTarget: boolean;
}

export interface ManagementPageProps {
    targets: TargetRow[];
    scanProfiles: ScanProfileOption[];
    permissions: ManagementPermissions;
    latestJobMeta?: {
        id: number;
        status: string;
        targetName: string;
        updatedAt?: string | null;
    } | null;
}
