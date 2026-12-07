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

export interface GlobalSummary {
    totalRepositories: number;
    averageRiskScore: number;
    remediationVelocityPercent: number;
}

export interface GlobalPageProps {
    lastSyncedText?: string | null;
    selectedRange?: string;
    metrics: {
        high: RiskMetric;
        medium: RiskMetric;
        low: RiskMetric;
    };
    trendSeries?: TrendPoint[];
    audits?: AuditRow[];
    summary: GlobalSummary;
}

export interface LiveSeverityCounts {
    high: number;
    medium: number;
    low: number;
    informational: number;
}

export interface GlobalRange {
    value: string;
    label: string;
}

export interface MetricCard {
    key: 'high' | 'medium' | 'low';
    title: string;
    icon: string;
    accentText: string;
    iconBg: string;
    gradient: string;
    data: RiskMetric;
}

export interface MetricsGlobalProps {
    metricCards: readonly MetricCard[];
}

export interface VulnerabilityTrendGlobalProps {
    handleCycleRange: () => void;
    currentRangeIndex: number;
    RANGES: readonly GlobalRange[];
}

export interface VulnerabilityTrendOverTimeGlobalProps {
    trendSeries: TrendPoint[];
}

export interface ProjectSecurityStatusGlobalProps {
    audits: AuditRow[];
    liveSummaries: Record<string, LiveSeverityCounts>;
    summary: GlobalSummary;
}
