import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

import HeaderReportSection from '@/features/report/components/HeaderReportSection';
import RemediationSection from '@/features/report/components/RemediationSection';
import GeneratedReportsSection from '@/features/report/components/GeneratedReportsSection';
import ProjectSummarySection from '@/features/report/components/ProjectSummarySection';

import type { ReportPageProps } from '@/features/report/type/report';

export default function ReportPage({
    selectedRange = '30d',
    lastUpdatedText = null,
    overview,
    progressSeries,
    projects,
    reports,
}: ReportPageProps) {
    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Executive Reporting & PM Summary" />

            <HeaderReportSection
                selectedRange={selectedRange}
                reportsCount={reports.length}
            />

          <RemediationSection
    overview={overview}
    progressSeries={progressSeries}
    lastUpdatedText={lastUpdatedText}
/>

            <GeneratedReportsSection reports={reports} />

            <ProjectSummarySection projects={projects} />
        </div>
    );
}

ReportPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
