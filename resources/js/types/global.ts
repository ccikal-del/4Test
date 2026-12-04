export interface AuditRow {
    id: number | string;
    name: string;
    scope: string;
    targetUrl?: string;
    icon: string;
    high: number;
    med: number;
    low: number;
    status: string;
    statusStyle: 'green' | 'amber' | 'red';
    score: number;
    remediation: number;
}

export interface RiskMetric {
    count: number;
    changePercent: number;
    sparkline: number[];
}

export interface TrendPoint {
    label: string;
    critical: number;
    high: number;
    medium: number;
    low: number;
}

export interface GlobalPageProps {
    lastSyncedText?: string | null;
    selectedRange?: string;
    metrics: {
        high: RiskMetric;
        medium: RiskMetric;
        low: RiskMetric;
    };
    trendSeries: TrendPoint[];
    audits: AuditRow[];
    summary: {
        totalRepositories: number;
        averageRiskScore: number;
        remediationVelocityPercent: number;
    };
}

export interface LiveSeverityCounts {
    high: number;
    medium: number;
    low: number;
    informational: number;
}