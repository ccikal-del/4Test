
export interface ReportProjectRow {
    id: number;
    name: string;
    subtitle: string;
    icon: string;
    owner: string;
    progress: number;
    vulnerabilities: string[];
    due: string;
    status: string;
    statusTone: 'green' | 'amber' | 'red' | 'purple';
}

export interface ReportArchiveItem {
    id: number;
    title: string;
    scopeType: string;
    format: string;
    filePath: string;
    executiveSummary: string | null;
    targetId: number | null;
    targetName: string;
    generatedByName: string;
    createdAtFormatted: string;
}

export interface ProgressSeriesPoint {
    label: string;
    mitigated: number;
    open: number;
}

export interface ReportPageProps {
    selectedRange?: string;
    lastUpdatedText?: string | null;

    overview: {
        overallRemediationPercent: number;
        remediationChangePercent: number;
        totalMitigated: number;
        avgSpeedToPatchDays: number;
        openCriticalHigh: number;
        openMediumLow: number;
        totalUnresolved: number;
    };

    progressSeries: ProgressSeriesPoint[];
    projects: ReportProjectRow[];
    reports: ReportArchiveItem[];
}
