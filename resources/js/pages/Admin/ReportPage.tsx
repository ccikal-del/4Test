import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

const REPORT_PROJECTS = [
    'Core Banking API Gateway (v2.8-prod)',
    'Identity & OAuth SSO Cluster (v3.1)',
    'Payments Settlement Bus (prod-iso)',
];

const CYCLES = [
    'Sprint Release (Sep 15 - Oct 15, 2024)',
    'Q3 Full Audit Cycle (Jul 01 - Sep 30, 2024)',
];

export default function ReportPage() {
    const [selectedProject, setSelectedProject] = useState(REPORT_PROJECTS[0]);
    const [projectMenuOpen, setProjectMenuOpen] = useState(false);
    const [selectedCycle, setSelectedCycle] = useState(CYCLES[0]);
    const [cycleMenuOpen, setCycleMenuOpen] = useState(false);
    const [pdfState, setPdfState] = useState<'idle' | 'generating' | 'done'>(
        'idle',
    );
    const [htmlExported, setHtmlExported] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);
    const [pmSignedOff, setPmSignedOff] = useState(false);

    const handleExportPdf = () => {
        if (pdfState !== 'idle') {
            return;
        }
        setPdfState('generating');
        setTimeout(() => {
            setPdfState('done');
            setTimeout(() => setPdfState('idle'), 2500);
        }, 1200);
    };

    const handleShareLink = () => {
        if (typeof window !== 'undefined') {
            void navigator.clipboard?.writeText(window.location.href);
        }
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
    };

    return (
        <div className="flex w-full flex-col">
            <Head title="Executive Reports" />
            <div className="flex flex-col gap-4 p-4 lg:p-6">
                {/* Action & Filter Bar */}
                <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#09090b] p-3 shadow-sm lg:p-4 xl:flex-row xl:items-center">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        {/* Project Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setProjectMenuOpen((v) => !v);
                                    setCycleMenuOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#0f0f12] px-3 py-1.5 text-left shadow-sm transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                    account_tree
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[11px] leading-none font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Target Project
                                    </span>
                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                        {selectedProject}
                                    </span>
                                </div>
                                <span className="material-symbols-outlined ml-1 text-[16px] text-[#a1a1aa]">
                                    expand_more
                                </span>
                            </button>

                            {projectMenuOpen && (
                                <div className="absolute top-full left-0 z-20 mt-1 w-80 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                    {REPORT_PROJECTS.map((proj) => (
                                        <button
                                            key={proj}
                                            type="button"
                                            onClick={() => {
                                                setSelectedProject(proj);
                                                setProjectMenuOpen(false);
                                            }}
                                            className={`block w-full rounded-lg px-3 py-2 text-left text-[12px] transition-colors ${
                                                selectedProject === proj
                                                    ? 'bg-[#7c3aed]/20 font-semibold text-[#a78bfa]'
                                                    : 'text-[#fafafa] hover:bg-[#18181b]'
                                            }`}
                                        >
                                            {proj}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Date Range Filter */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setCycleMenuOpen((v) => !v);
                                    setProjectMenuOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#0f0f12] px-3 py-1.5 text-left shadow-sm transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                                    date_range
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[11px] leading-none font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Assessment Cycle
                                    </span>
                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                        {selectedCycle}
                                    </span>
                                </div>
                            </button>

                            {cycleMenuOpen && (
                                <div className="absolute top-full left-0 z-20 mt-1 w-72 rounded-xl border border-[#27272a] bg-[#0f0f12] p-1.5 shadow-xl">
                                    {CYCLES.map((cycle) => (
                                        <button
                                            key={cycle}
                                            type="button"
                                            onClick={() => {
                                                setSelectedCycle(cycle);
                                                setCycleMenuOpen(false);
                                            }}
                                            className={`block w-full rounded-lg px-3 py-2 text-left text-[12px] transition-colors ${
                                                selectedCycle === cycle
                                                    ? 'bg-[#7c3aed]/20 font-semibold text-[#a78bfa]'
                                                    : 'text-[#fafafa] hover:bg-[#18181b]'
                                            }`}
                                        >
                                            {cycle}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Audit Standard Badge */}
                        <div className="flex items-center gap-1.5 rounded-lg bg-[#121215] px-3 py-2 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#34d399]">
                            <span className="material-symbols-outlined text-[16px]">
                                verified_user
                            </span>
                            <span>OWASP Top 10 &amp; SOC2 Type II Scope</span>
                        </div>
                    </div>

                    {/* Export Actions */}
                    <div className="flex items-center gap-2 self-end xl:self-auto">
                        <button
                            type="button"
                            onClick={handleExportPdf}
                            className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#7c3aed] px-4 py-2 text-[13px] leading-[18px] font-semibold text-[#0a0012] shadow-sm transition-opacity hover:opacity-95"
                        >
                            {pdfState === 'idle' && (
                                <>
                                    <span className="material-symbols-outlined text-[18px]">
                                        picture_as_pdf
                                    </span>
                                    <span>Export PDF (Exec Summary)</span>
                                </>
                            )}
                            {pdfState === 'generating' && (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-[18px]">
                                        refresh
                                    </span>
                                    <span>Generating PDF...</span>
                                </>
                            )}
                            {pdfState === 'done' && (
                                <>
                                    <span className="material-symbols-outlined text-[18px]">
                                        done
                                    </span>
                                    <span>Downloaded PDF</span>
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setHtmlExported(true);
                                setTimeout(() => setHtmlExported(false), 2000);
                            }}
                            className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0f0f12] px-3.5 py-2 text-[13px] leading-[18px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                        >
                            <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                                {htmlExported ? 'done' : 'code'}
                            </span>
                            <span>
                                {htmlExported ? 'HTML Saved' : 'Export HTML'}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={handleShareLink}
                            className="cursor-pointer rounded-lg bg-[#0f0f12] p-2 text-[#a1a1aa] transition-colors hover:bg-[#121215]"
                            title="Share Live Link"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                {linkCopied ? 'check' : 'share'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Title & Executive Context Banner */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-widest text-[#a78bfa] uppercase">
                                Security Lead &amp; PM Release Audit
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#27272a]" />
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                Document ID: SEC-REP-2024-1015-PROD
                            </span>
                        </div>
                        <h1 className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold text-[#fafafa]">
                            Executive Penetration Testing &amp; Compliance
                            Report
                        </h1>
                        <p className="max-w-4xl text-[15px] leading-[22px] text-[#a1a1aa]">
                            Tailored executive summary, release sign-off audit,
                            and risk posture for Project Managers and Security
                            Leadership
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-[#09090b] px-4 py-2.5 shadow-sm">
                        <div className="flex flex-col text-right">
                            <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                Release Gate Status
                            </span>
                            <span className="flex items-center justify-end gap-1 font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold text-[#ef4444]">
                                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#ef4444]" />
                                2 High Blockers
                            </span>
                        </div>
                    </div>
                </div>

                {/* Document Sheet Canvas */}
                <div className="relative flex flex-col gap-8 rounded-xl bg-[#09090b] p-6 shadow-md sm:p-10 lg:p-12">
                    {/* Watermark Background Accent */}
                    <div className="pointer-events-none absolute top-12 right-8 opacity-[0.03] select-none">
                        <span className="material-symbols-outlined text-[260px] text-[#fafafa]">
                            shield
                        </span>
                    </div>

                    {/* Report Sheet Header */}
                    <div className="flex flex-col justify-between gap-6 rounded-xl bg-[#0f0f12]/40 p-6 md:flex-row md:items-start">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#7c3aed] text-[#0a0012] shadow-sm">
                                <span className="material-symbols-outlined text-[28px]">
                                    verified
                                </span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                                    Official AegisSec Certification
                                </span>
                                <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold tracking-tight text-[#fafafa]">
                                    INTERNAL PENETRATION TEST &amp;
                                    VULNERABILITY ASSESSMENT REPORT
                                </h2>
                                <p className="text-[12px] leading-[16px] text-[#a1a1aa]">
                                    Authorized Offensive Security Engineering
                                    Audit • {selectedProject}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center self-start rounded-lg bg-[#121215] px-3 py-1.5 text-[#fafafa]">
                            <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold uppercase">
                                Classification: RESTRICTED // INTERNAL
                            </span>
                        </div>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#0f0f12] p-4 md:grid-cols-5">
                        <div className="flex flex-col">
                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                Target Scope
                            </span>
                            <span className="truncate text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                Banking Core Cluster
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                Surface Audited
                            </span>
                            <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                48 Micro-Endpoints
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                Assessment Date
                            </span>
                            <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                Oct 15, 2024
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                Lead Auditor
                            </span>
                            <span className="truncate text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                Marcus Vance (Principal)
                            </span>
                        </div>
                        <div className="col-span-2 flex flex-col md:col-span-1">
                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                PM Release Owner
                            </span>
                            <span className="truncate text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                Sarah Chen
                            </span>
                        </div>
                    </div>

                    {/* SECTION A: Executive Summary Card */}
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                SEC. A
                            </span>
                            <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                Executive Assessment Verdict &amp; Posture
                                Summary
                            </h3>
                        </div>

                        <div className="flex flex-col gap-6 rounded-xl bg-[#0f0f12] p-6">
                            <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#a1a1aa] text-[#18181b]">
                                        <span className="material-symbols-outlined text-[24px]">
                                            gavel
                                        </span>
                                    </span>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="rounded-full bg-[#27272a] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#a1a1aa]">
                                                CONDITIONAL PASS
                                            </span>
                                            <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                                Sprint Sign-off Status
                                            </span>
                                        </div>
                                        <p className="mt-1 text-[13px] leading-[18px] font-medium text-[#fafafa]">
                                            Requires resolution of 2 remaining
                                            High severity authorization findings
                                            before v2.8-prod public rollout.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 self-stretch rounded-lg bg-[#09090b] px-4 py-2 shadow-sm lg:justify-start lg:self-auto">
                                    <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                        Sprint-over-Sprint Delta
                                    </span>
                                    <span className="flex items-center font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#065f46]">
                                        <span className="material-symbols-outlined text-[16px]">
                                            arrow_upward
                                        </span>
                                        +18% Security Posture (vs v2.7)
                                    </span>
                                </div>
                            </div>

                            {/* Key Metrics Quad */}
                            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                                <div className="flex flex-col gap-1 rounded-xl bg-[#09090b] p-4 shadow-sm">
                                    <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Overall Risk Score
                                    </span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold text-[#fafafa]">
                                            78
                                        </span>
                                        <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                            / 100 Posture Index
                                        </span>
                                    </div>
                                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#121215]">
                                        <div
                                            className="h-full rounded-full bg-[#065f46]"
                                            style={{ width: '78%' }}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1 rounded-xl bg-[#09090b] p-4 shadow-sm">
                                    <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Total Endpoints Tested
                                    </span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold text-[#fafafa]">
                                            48
                                        </span>
                                        <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                            100% Coverage
                                        </span>
                                    </div>
                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#34d399]">
                                        No blind spots identified
                                    </span>
                                </div>

                                <div className="flex flex-col gap-1 rounded-xl bg-[#09090b] p-4 shadow-sm">
                                    <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Defect Remediation Rate
                                    </span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold text-[#a78bfa]">
                                            84%
                                        </span>
                                        <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                            42 of 50 resolved
                                        </span>
                                    </div>
                                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#121215]">
                                        <div
                                            className="h-full rounded-full bg-[#a78bfa]"
                                            style={{ width: '84%' }}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1 rounded-xl bg-[#09090b] p-4 shadow-sm">
                                    <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                        Perimeter Isolation
                                    </span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-['Hanken_Grotesk',sans-serif] text-[30px] leading-[36px] font-bold text-[#34d399]">
                                            0
                                        </span>
                                        <span className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                            External Leaks
                                        </span>
                                    </div>
                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-medium text-[#34d399]">
                                        Strict VPC Boundary Enforced
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION B: 3-Level Risk Distribution & Reduction Trend */}
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                SEC. B
                            </span>
                            <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                Triage Distribution &amp; Sprint Burndown
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            {/* Left: 3-Level Strict Risk Breakdown */}
                            <div className="flex flex-col justify-between gap-6 rounded-xl bg-[#0f0f12] p-6 lg:col-span-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                        Current Finding Status by Risk Tier
                                    </span>
                                    <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#a1a1aa]">
                                        20 Pending Triage
                                    </span>
                                </div>

                                <div className="flex flex-col gap-3">
                                    {/* High Risk */}
                                    <div className="flex flex-col gap-2 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444] uppercase">
                                                    High Risk
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    (CVSS 7.0 - 10.0)
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                                    2 Unresolved
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    • 8 Resolved
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#121215]">
                                                <div
                                                    className="h-full rounded-full bg-[#ef4444]"
                                                    style={{ width: '80%' }}
                                                />
                                            </div>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#a1a1aa]">
                                                80% fix rate
                                            </span>
                                        </div>
                                    </div>

                                    {/* Medium Risk */}
                                    <div className="flex flex-col gap-2 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#34d399] uppercase">
                                                    Medium Risk
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    (CVSS 4.0 - 6.9)
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#34d399]">
                                                    7 Unresolved
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    • 18 Resolved
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#121215]">
                                                <div
                                                    className="h-full rounded-full bg-[#34d399]"
                                                    style={{ width: '72%' }}
                                                />
                                            </div>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#a1a1aa]">
                                                72% fix rate
                                            </span>
                                        </div>
                                    </div>

                                    {/* Low Risk */}
                                    <div className="flex flex-col gap-2 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="h-2.5 w-2.5 rounded-full bg-[#71717a]" />
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#71717a] uppercase">
                                                    Low Risk
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    (CVSS 0.1 - 3.9)
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#71717a]">
                                                    11 Unresolved
                                                </span>
                                                <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                    • 24 Resolved
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#121215]">
                                                <div
                                                    className="h-full rounded-full bg-[#71717a]"
                                                    style={{ width: '68%' }}
                                                />
                                            </div>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#a1a1aa]">
                                                68% fix rate
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Sprint Vulnerability Burndown */}
                            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#0f0f12] p-6 lg:col-span-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                            Vulnerability Burndown Trajectory
                                        </h4>
                                        <p className="text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                            Active findings count across sprint
                                            milestones
                                        </p>
                                    </div>
                                    <span className="rounded bg-[#121215] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                        45 ➔ 20 (-55%)
                                    </span>
                                </div>

                                <div className="flex w-full flex-col gap-2 rounded-xl bg-[#09090b] p-4 shadow-sm">
                                    <svg
                                        aria-label="Sprint burndown chart"
                                        className="h-36 w-full"
                                        viewBox="0 0 460 140"
                                    >
                                        <defs>
                                            <linearGradient
                                                id="burnGrad"
                                                x1="0%"
                                                x2="0%"
                                                y1="0%"
                                                y2="100%"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#004ac6"
                                                    stopOpacity="0.25"
                                                />
                                                <stop
                                                    offset="100%"
                                                    stopColor="#004ac6"
                                                    stopOpacity="0"
                                                />
                                            </linearGradient>
                                        </defs>
                                        <line
                                            stroke="#dce9ff"
                                            strokeDasharray="3 3"
                                            x1="30"
                                            x2="440"
                                            y1="20"
                                            y2="20"
                                        />
                                        <line
                                            stroke="#dce9ff"
                                            strokeDasharray="3 3"
                                            x1="30"
                                            x2="440"
                                            y1="60"
                                            y2="60"
                                        />
                                        <line
                                            stroke="#dce9ff"
                                            strokeDasharray="3 3"
                                            x1="30"
                                            x2="440"
                                            y1="100"
                                            y2="100"
                                        />
                                        <text
                                            className="font-mono text-[9px]"
                                            fill="#737686"
                                            x="5"
                                            y="24"
                                        >
                                            45
                                        </text>
                                        <text
                                            className="font-mono text-[9px]"
                                            fill="#737686"
                                            x="5"
                                            y="64"
                                        >
                                            30
                                        </text>
                                        <text
                                            className="font-mono text-[9px]"
                                            fill="#737686"
                                            x="5"
                                            y="104"
                                        >
                                            15
                                        </text>
                                        <polygon
                                            fill="url(#burnGrad)"
                                            points="30,20 110,35 190,52 270,70 350,88 430,94 430,120 30,120"
                                        />
                                        <line
                                            stroke="#bec6e0"
                                            strokeDasharray="4 4"
                                            strokeWidth="1.5"
                                            x1="30"
                                            x2="430"
                                            y1="20"
                                            y2="110"
                                        />
                                        <polyline
                                            fill="none"
                                            points="30,20 110,35 190,52 270,70 350,88 430,94"
                                            stroke="#004ac6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                        />
                                        <circle
                                            cx="30"
                                            cy="20"
                                            fill="#004ac6"
                                            r="3.5"
                                        />
                                        <circle
                                            cx="110"
                                            cy="35"
                                            fill="#004ac6"
                                            r="3.5"
                                        />
                                        <circle
                                            cx="190"
                                            cy="52"
                                            fill="#004ac6"
                                            r="3.5"
                                        />
                                        <circle
                                            cx="270"
                                            cy="70"
                                            fill="#004ac6"
                                            r="3.5"
                                        />
                                        <circle
                                            cx="350"
                                            cy="88"
                                            fill="#004ac6"
                                            r="3.5"
                                        />
                                        <circle
                                            cx="430"
                                            cy="94"
                                            fill="#ba1a1a"
                                            r="5"
                                        />
                                    </svg>
                                    <div className="flex justify-between px-3 font-['JetBrains_Mono',monospace] text-[10px] text-[#a1a1aa]">
                                        <span>Sprint Day 1 (45)</span>
                                        <span>Day 5 (38)</span>
                                        <span>Day 10 (30)</span>
                                        <span>Day 15 (24)</span>
                                        <span>Code Freeze (20)</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-[11px] leading-[14px] font-medium text-[#a1a1aa]">
                                    <span className="flex items-center gap-1.5">
                                        <span className="h-0.5 w-3 bg-[#a78bfa]" />{' '}
                                        Actual Remediations
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <span className="h-0.5 w-3 bg-[#71717a]" />{' '}
                                        Ideal Velocity Path
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full bg-[#ef4444]" />{' '}
                                        2 Blockers at Cutoff
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION C: Unresolved High Severity Blockers Table */}
                    <section className="flex flex-col gap-4">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-2">
                                <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                    SEC. C
                                </span>
                                <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                    Unresolved High Severity Release Blockers
                                </h3>
                            </div>
                            <div className="flex items-center gap-1.5 rounded bg-[#3b1111] px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#ef4444] shadow-sm">
                                <span className="material-symbols-outlined text-[16px]">
                                    timer
                                </span>
                                <span>
                                    18h remaining before release freeze deadline
                                </span>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl bg-[#0f0f12] shadow-sm">
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left">
                                    <thead>
                                        <tr className="bg-[#121215] font-['JetBrains_Mono',monospace] text-[11px] tracking-wider text-[#a1a1aa] uppercase">
                                            <th className="px-4 py-3">
                                                Vulnerability ID
                                            </th>
                                            <th className="px-4 py-3">
                                                Title &amp; Classification
                                            </th>
                                            <th className="px-4 py-3">
                                                Affected Resource
                                            </th>
                                            <th className="px-4 py-3">
                                                Remediation Status
                                            </th>
                                            <th className="px-4 py-3">
                                                Engineer Assigned
                                            </th>
                                            <th className="px-4 py-3 text-right">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#121215]">
                                        <tr className="bg-[#09090b] transition-colors hover:bg-[#0f0f12]/70">
                                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                                                    <span>VULN-2024-8841</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex flex-col">
                                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                        Broken Object Level
                                                        Authorization (BOLA)
                                                    </span>
                                                    <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                        OWASP API1:2023 • IDOR
                                                        Cross-Tenant Access
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#fafafa]">
                                                <code className="rounded bg-[#0f0f12] px-2 py-1 font-semibold text-[#a78bfa]">
                                                    GET
                                                    /v2/accounts/&#123;id&#125;/balance
                                                </code>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <span className="inline-flex items-center gap-1.5 rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                                    Pending Approval
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18181b] text-[11px] font-bold text-[#fafafa]">
                                                        DC
                                                    </div>
                                                    <span className="text-[13px] leading-[18px] text-[#fafafa]">
                                                        Devin Cole
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-right">
                                                <Link
                                                    href="/vulnerability"
                                                    prefetch
                                                    className="inline-block rounded bg-[#121215] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] transition-colors hover:bg-[#18181b]"
                                                >
                                                    Review PR #412
                                                </Link>
                                            </td>
                                        </tr>

                                        <tr className="bg-[#09090b] transition-colors hover:bg-[#0f0f12]/70">
                                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-bold text-[#ef4444]">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                                                    <span>VULN-2024-8839</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex flex-col">
                                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                        Blind SQL Injection in
                                                        Transaction Filter
                                                    </span>
                                                    <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                                        OWASP A03:2021 •
                                                        Unescaped order clause
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] text-[#fafafa]">
                                                <code className="rounded bg-[#0f0f12] px-2 py-1 font-semibold text-[#a78bfa]">
                                                    POST /v2/transfers/search
                                                </code>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <span className="inline-flex items-center gap-1.5 rounded bg-[#3b1111] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#ef4444]">
                                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ef4444]" />
                                                    In Progress (Hotfix)
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18181b] text-[11px] font-bold text-[#fafafa]">
                                                        AR
                                                    </div>
                                                    <span className="text-[13px] leading-[18px] text-[#fafafa]">
                                                        Alex Rivera
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-right">
                                                <Link
                                                    href="/vulnerability"
                                                    prefetch
                                                    className="inline-block rounded bg-[#121215] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa] transition-colors hover:bg-[#18181b]"
                                                >
                                                    Track Branch
                                                </Link>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* SECTION D: Release Sign-Off & Approval Status Panel */}
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] leading-[14px] font-semibold text-[#fafafa]">
                                SEC. D
                            </span>
                            <h3 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-semibold text-[#fafafa]">
                                Tri-Party Governance &amp; Release Sign-Off
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {/* Stakeholder 1 */}
                            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#0f0f12] p-5">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e1e22] font-bold text-[#fafafa]">
                                            MV
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                                Lead Security Auditor
                                            </span>
                                            <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                Marcus Vance
                                            </span>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                Principal SecOps
                                            </span>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-[#121215] p-1 text-[#34d399]">
                                        <span className="material-symbols-outlined text-[20px]">
                                            pending
                                        </span>
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                    <div className="flex items-center justify-between text-[11px] leading-[14px] text-[#a1a1aa]">
                                        <span>Sign-off State:</span>
                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#34d399]">
                                            CONDITIONALLY HELD
                                        </span>
                                    </div>
                                    <p className="text-[11px] leading-tight text-[#a1a1aa]">
                                        Awaiting fix verification on VULN-8841
                                        and VULN-8839.
                                    </p>
                                </div>
                            </div>

                            {/* Stakeholder 2 */}
                            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#0f0f12] p-5">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e1e22] font-bold text-[#fafafa]">
                                            DK
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                                Engineering Lead
                                            </span>
                                            <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                David Kim
                                            </span>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                VP Core Systems
                                            </span>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-[#18181b] p-1 text-[#a78bfa]">
                                        <span className="material-symbols-outlined text-[20px]">
                                            check_circle
                                        </span>
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                    <div className="flex items-center justify-between text-[11px] leading-[14px] text-[#a1a1aa]">
                                        <span>Sign-off State:</span>
                                        <span className="font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                            SIGNED OFF
                                        </span>
                                    </div>
                                    <p className="text-[11px] leading-tight text-[#a1a1aa]">
                                        Approved Oct 14, 2024 • 17:42 UTC
                                        (Digital Hash: #e9fa72a)
                                    </p>
                                </div>
                            </div>

                            {/* Stakeholder 3: PM Owner */}
                            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#0f0f12] p-5">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7c3aed] font-bold text-[#0a0012]">
                                            SC
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] leading-[14px] font-medium tracking-wider text-[#a1a1aa] uppercase">
                                                Release Project Manager
                                            </span>
                                            <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                                Sarah Chen
                                            </span>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa]">
                                                Principal PM (Banking)
                                            </span>
                                        </div>
                                    </div>
                                    <span
                                        className={`rounded-full p-1 ${
                                            pmSignedOff
                                                ? 'bg-[#065f46] text-[#bbf7d0]'
                                                : 'bg-[#121215] text-[#a1a1aa]'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined text-[20px]">
                                            {pmSignedOff
                                                ? 'check_circle'
                                                : 'hourglass_top'}
                                        </span>
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1 rounded-lg bg-[#09090b] p-3 shadow-sm">
                                    <div className="flex items-center justify-between text-[11px] leading-[14px] text-[#a1a1aa]">
                                        <span>Sign-off State:</span>
                                        <span
                                            className={`font-['JetBrains_Mono',monospace] text-[11px] font-semibold ${
                                                pmSignedOff
                                                    ? 'text-[#34d399]'
                                                    : 'text-[#a1a1aa]'
                                            }`}
                                        >
                                            {pmSignedOff
                                                ? 'PROVISIONAL SIGNED'
                                                : 'AWAITING SECURITY'}
                                        </span>
                                    </div>
                                    <p className="text-[11px] leading-tight text-[#a1a1aa]">
                                        {pmSignedOff
                                            ? 'Provisional PM executive sign-off logged to SOC2 Type II audit trail.'
                                            : 'PM approval queue ready. Can register provisional sign-off.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* PM Sign-off Action Bar */}
                        <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-[#0f0f12] p-4 sm:flex-row">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[22px] text-[#a78bfa]">
                                    verified_user
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[13px] leading-[18px] font-semibold text-[#fafafa]">
                                        Execute PM Gate Sign-off
                                    </span>
                                    <span className="text-[11px] leading-[14px] text-[#a1a1aa]">
                                        Recording an executive signature logs
                                        your corporate credentials to SOC2 Type
                                        II audit trail
                                    </span>
                                </div>
                            </div>
                            <div className="flex w-full items-center gap-2 sm:w-auto">
                                <button
                                    type="button"
                                    disabled={pmSignedOff}
                                    onClick={() => setPmSignedOff(true)}
                                    className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[13px] leading-[18px] font-semibold shadow-sm transition-opacity sm:w-auto ${
                                        pmSignedOff
                                            ? 'cursor-default bg-[#065f46] text-[#bbf7d0]'
                                            : 'cursor-pointer bg-[#a78bfa] text-[#0a0012] hover:opacity-95'
                                    }`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        {pmSignedOff ? 'check_circle' : 'draw'}
                                    </span>
                                    <span>
                                        {pmSignedOff
                                            ? 'PM Sign-off Recorded'
                                            : 'Record PM Executive Sign-off'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Document Footer Authenticity Block */}
                    <div className="flex flex-col items-center justify-between gap-2 rounded-xl bg-[#0f0f12]/40 p-4 pt-6 font-['JetBrains_Mono',monospace] text-[11px] text-[#a1a1aa] sm:flex-row">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[16px] text-[#065f46]">
                                lock
                            </span>
                            <span>
                                SHA-256 Checksum:
                                c589a1f29881beea7b6492040b01c34a
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span>AegisSec Pentest Guard v3.4</span>
                            <span>SOC2 &amp; ISO 27001 Certified System</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

ReportPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
