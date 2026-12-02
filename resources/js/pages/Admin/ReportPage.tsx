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
            <div className="flex flex-col gap-6 px-4 py-6 lg:px-8">
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#a1a1aa]">
                            <span className="font-['JetBrains_Mono',monospace] font-semibold text-[#a78bfa]">
                                SEC-REP-2024-1015-PROD
                            </span>
                            <span>•</span>
                            <span>OWASP Top 10 &amp; SOC2 Type II Scope</span>
                        </div>
                        <h1 className="mt-1 font-['Hanken_Grotesk',sans-serif] text-[26px] leading-[32px] font-bold tracking-[-0.02em] text-[#fafafa]">
                            Executive Penetration Testing Report
                        </h1>
                        <p className="mt-1 font-['Inter',sans-serif] text-[14px] text-[#a1a1aa]">
                            Release sign-off summary and risk posture for
                            Project Managers and Security Leadership.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 self-start rounded-lg border border-[#3b1111] bg-[#3b1111]/40 px-3.5 py-2 md:self-auto">
                        <span className="h-2 w-2 animate-ping rounded-full bg-[#ef4444]" />
                        <span className="text-[13px] font-semibold text-[#ef4444]">
                            Release Gate: 2 High Blockers
                        </span>
                    </div>
                </div>

                {/* Filter & Export Toolbar */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#09090b] p-4 xl:flex-row xl:items-center">
                    <div className="flex flex-wrap items-center gap-2.5">
                        {/* Project Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setProjectMenuOpen((v) => !v);
                                    setCycleMenuOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 py-2 text-left transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[18px] text-[#a78bfa]">
                                    account_tree
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[11px] leading-none text-[#71717a]">
                                        Target Project
                                    </span>
                                    <span className="mt-0.5 text-[13px] font-medium text-[#fafafa]">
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
                                            className={`block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[12px] transition-colors ${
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

                        {/* Cycle Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setCycleMenuOpen((v) => !v);
                                    setProjectMenuOpen(false);
                                }}
                                className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#18181b] bg-[#0f0f12] px-3 py-2 text-left transition-colors hover:bg-[#121215]"
                            >
                                <span className="material-symbols-outlined text-[18px] text-[#a1a1aa]">
                                    date_range
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[11px] leading-none text-[#71717a]">
                                        Assessment Cycle
                                    </span>
                                    <span className="mt-0.5 text-[13px] font-medium text-[#fafafa]">
                                        {selectedCycle}
                                    </span>
                                </div>
                                <span className="material-symbols-outlined ml-1 text-[16px] text-[#a1a1aa]">
                                    expand_more
                                </span>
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
                                            className={`block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[12px] transition-colors ${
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
                    </div>

                    {/* Export Actions */}
                    <div className="flex flex-wrap items-center gap-2 self-start xl:self-auto">
                        <button
                            type="button"
                            onClick={handleExportPdf}
                            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#7c3aed] px-4 text-[13px] font-semibold text-[#0a0012] transition-colors hover:bg-[#a78bfa]"
                        >
                            {pdfState === 'idle' && (
                                <>
                                    <span className="material-symbols-outlined text-[17px]">
                                        picture_as_pdf
                                    </span>
                                    <span>Export PDF</span>
                                </>
                            )}
                            {pdfState === 'generating' && (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-[17px]">
                                        refresh
                                    </span>
                                    <span>Generating...</span>
                                </>
                            )}
                            {pdfState === 'done' && (
                                <>
                                    <span className="material-symbols-outlined text-[17px]">
                                        done
                                    </span>
                                    <span>PDF Downloaded</span>
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setHtmlExported(true);
                                setTimeout(() => setHtmlExported(false), 2000);
                            }}
                            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3.5 text-[13px] font-medium text-[#fafafa] transition-colors hover:bg-[#121215]"
                        >
                            <span className="material-symbols-outlined text-[17px] text-[#a1a1aa]">
                                {htmlExported ? 'done' : 'code'}
                            </span>
                            <span>
                                {htmlExported ? 'HTML Saved' : 'Export HTML'}
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={handleShareLink}
                            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#18181b] px-3 text-[13px] text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                            title="Share Live Link"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                {linkCopied ? 'check' : 'share'}
                            </span>
                            <span className="hidden sm:inline">
                                {linkCopied ? 'Copied' : 'Share'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Report Document Sheet */}
                <div className="flex flex-col gap-6 rounded-xl border border-[#18181b] bg-[#09090b] p-5 sm:p-8">
                    {/* Certification Header + Metadata */}
                    <div className="flex flex-col gap-5 border-b border-[#18181b] pb-6">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div className="flex items-center gap-3.5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#7c3aed] text-[#0a0012]">
                                    <span className="material-symbols-outlined text-[24px]">
                                        verified
                                    </span>
                                </div>
                                <div>
                                    <h2 className="font-['Hanken_Grotesk',sans-serif] text-[18px] leading-[24px] font-bold text-[#fafafa]">
                                        Internal Penetration Test &amp;
                                        Vulnerability Report
                                    </h2>
                                    <p className="text-[13px] text-[#a1a1aa]">
                                        AegisSec Security Audit •{' '}
                                        {selectedProject}
                                    </p>
                                </div>
                            </div>

                            <span className="self-start rounded-md bg-[#121215] px-3 py-1.5 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a1a1aa] md:self-auto">
                                RESTRICTED // INTERNAL
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 rounded-lg bg-[#0f0f12] p-4 md:grid-cols-5">
                            <div>
                                <div className="text-[11px] text-[#71717a]">
                                    Target Scope
                                </div>
                                <div className="mt-0.5 truncate text-[13px] font-semibold text-[#fafafa]">
                                    Banking Core Cluster
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] text-[#71717a]">
                                    Surface Audited
                                </div>
                                <div className="mt-0.5 text-[13px] font-semibold text-[#fafafa]">
                                    48 Micro-Endpoints
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] text-[#71717a]">
                                    Assessment Date
                                </div>
                                <div className="mt-0.5 text-[13px] font-semibold text-[#fafafa]">
                                    Oct 15, 2024
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] text-[#71717a]">
                                    Lead Auditor
                                </div>
                                <div className="mt-0.5 truncate text-[13px] font-semibold text-[#fafafa]">
                                    Marcus Vance
                                </div>
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <div className="text-[11px] text-[#71717a]">
                                    PM Release Owner
                                </div>
                                <div className="mt-0.5 truncate text-[13px] font-semibold text-[#fafafa]">
                                    Sarah Chen
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SEC. A: Executive Verdict & Key Metrics */}
                    <section className="flex flex-col gap-4">
                        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12]/60 p-4 lg:flex-row lg:items-center">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined mt-0.5 text-[22px] text-[#a1a1aa]">
                                    gavel
                                </span>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded bg-[#27272a] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[11px] font-bold text-[#fafafa]">
                                            CONDITIONAL PASS
                                        </span>
                                        <span className="text-[12px] text-[#a1a1aa]">
                                            Sprint Sign-off Verdict
                                        </span>
                                    </div>
                                    <p className="mt-1 text-[13px] text-[#fafafa]">
                                        Requires resolution of 2 remaining High
                                        severity authorization findings before
                                        v2.8-prod rollout.
                                    </p>
                                </div>
                            </div>

                            <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg bg-[#18181b] px-3 py-1.5 font-['JetBrains_Mono',monospace] text-[12px] font-semibold text-[#34d399] lg:self-auto">
                                <span className="material-symbols-outlined text-[16px]">
                                    arrow_upward
                                </span>
                                +18% vs v2.7
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                            <div className="flex flex-col gap-2 rounded-xl border border-[#18181b] p-4">
                                <span className="text-[12px] text-[#a1a1aa]">
                                    Overall Risk Score
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[28px] leading-[34px] font-bold text-[#fafafa] tabular-nums">
                                        78
                                    </span>
                                    <span className="text-[12px] text-[#71717a]">
                                        / 100
                                    </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#18181b]">
                                    <div
                                        className="h-full rounded-full bg-[#34d399]"
                                        style={{ width: '78%' }}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 rounded-xl border border-[#18181b] p-4">
                                <span className="text-[12px] text-[#a1a1aa]">
                                    Endpoints Tested
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[28px] leading-[34px] font-bold text-[#fafafa] tabular-nums">
                                        48
                                    </span>
                                    <span className="text-[12px] text-[#71717a]">
                                        100% cov
                                    </span>
                                </div>
                                <span className="text-[12px] text-[#34d399]">
                                    No blind spots identified
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 rounded-xl border border-[#18181b] p-4">
                                <span className="text-[12px] text-[#a1a1aa]">
                                    Remediation Rate
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[28px] leading-[34px] font-bold text-[#a78bfa] tabular-nums">
                                        84%
                                    </span>
                                    <span className="text-[12px] text-[#71717a]">
                                        42 of 50 fixed
                                    </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#18181b]">
                                    <div
                                        className="h-full rounded-full bg-[#a78bfa]"
                                        style={{ width: '84%' }}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 rounded-xl border border-[#18181b] p-4">
                                <span className="text-[12px] text-[#a1a1aa]">
                                    Perimeter Leaks
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-['Hanken_Grotesk',sans-serif] text-[28px] leading-[34px] font-bold text-[#34d399] tabular-nums">
                                        0
                                    </span>
                                    <span className="text-[12px] text-[#71717a]">
                                        External leaks
                                    </span>
                                </div>
                                <span className="text-[12px] text-[#34d399]">
                                    VPC boundary enforced
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* SEC. B: Triage Distribution & Burndown */}
                    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        {/* Risk Breakdown */}
                        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#18181b] p-5 lg:col-span-6">
                            <div className="flex items-center justify-between">
                                <h3 className="font-['Hanken_Grotesk',sans-serif] text-[16px] font-semibold text-[#fafafa]">
                                    Findings by Risk Tier
                                </h3>
                                <span className="text-[12px] text-[#a1a1aa]">
                                    20 Pending Triage
                                </span>
                            </div>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        label: 'High Risk',
                                        cvss: 'CVSS 7.0 - 10.0',
                                        unresolved: '2 Unresolved',
                                        resolved: '8 Resolved',
                                        rate: '80% fix rate',
                                        width: '80%',
                                        dot: 'bg-[#ef4444]',
                                        text: 'text-[#ef4444]',
                                        bar: 'bg-[#ef4444]',
                                    },
                                    {
                                        label: 'Medium Risk',
                                        cvss: 'CVSS 4.0 - 6.9',
                                        unresolved: '7 Unresolved',
                                        resolved: '18 Resolved',
                                        rate: '72% fix rate',
                                        width: '72%',
                                        dot: 'bg-[#34d399]',
                                        text: 'text-[#34d399]',
                                        bar: 'bg-[#34d399]',
                                    },
                                    {
                                        label: 'Low Risk',
                                        cvss: 'CVSS 0.1 - 3.9',
                                        unresolved: '11 Unresolved',
                                        resolved: '24 Resolved',
                                        rate: '68% fix rate',
                                        width: '68%',
                                        dot: 'bg-[#71717a]',
                                        text: 'text-[#a1a1aa]',
                                        bar: 'bg-[#71717a]',
                                    },
                                ].map((tier) => (
                                    <div
                                        key={tier.label}
                                        className="flex flex-col gap-1.5"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={`h-2 w-2 rounded-full ${tier.dot}`}
                                                />
                                                <span
                                                    className={`font-semibold ${tier.text}`}
                                                >
                                                    {tier.label}
                                                </span>
                                                <span className="text-[#71717a]">
                                                    ({tier.cvss})
                                                </span>
                                            </div>
                                            <div className="text-[#a1a1aa]">
                                                <span
                                                    className={`font-semibold ${tier.text}`}
                                                >
                                                    {tier.unresolved}
                                                </span>{' '}
                                                • {tier.resolved}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#18181b]">
                                                <div
                                                    className={`h-full rounded-full ${tier.bar}`}
                                                    style={{
                                                        width: tier.width,
                                                    }}
                                                />
                                            </div>
                                            <span className="font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a] tabular-nums">
                                                {tier.rate}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sprint Burndown */}
                        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#18181b] p-5 lg:col-span-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-['Hanken_Grotesk',sans-serif] text-[16px] font-semibold text-[#fafafa]">
                                        Vulnerability Burndown
                                    </h3>
                                    <p className="text-[12px] text-[#a1a1aa]">
                                        Active findings across sprint milestones
                                    </p>
                                </div>
                                <span className="rounded bg-[#18181b] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#a78bfa]">
                                    45 ➔ 20 (-55%)
                                </span>
                            </div>

                            <div className="flex flex-col gap-2">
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
                                                stopColor="#7c3aed"
                                                stopOpacity="0.25"
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#7c3aed"
                                                stopOpacity="0"
                                            />
                                        </linearGradient>
                                    </defs>
                                    {[20, 60, 100].map((y) => (
                                        <line
                                            key={y}
                                            stroke="#18181b"
                                            strokeDasharray="3 3"
                                            x1="30"
                                            x2="440"
                                            y1={y}
                                            y2={y}
                                        />
                                    ))}
                                    <text
                                        className="font-mono text-[9px]"
                                        fill="#71717a"
                                        x="5"
                                        y="24"
                                    >
                                        45
                                    </text>
                                    <text
                                        className="font-mono text-[9px]"
                                        fill="#71717a"
                                        x="5"
                                        y="64"
                                    >
                                        30
                                    </text>
                                    <text
                                        className="font-mono text-[9px]"
                                        fill="#71717a"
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
                                        stroke="#52525b"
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
                                        stroke="#a78bfa"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2.5"
                                    />
                                    {[
                                        [30, 20],
                                        [110, 35],
                                        [190, 52],
                                        [270, 70],
                                        [350, 88],
                                    ].map(([cx, cy]) => (
                                        <circle
                                            key={cx}
                                            cx={cx}
                                            cy={cy}
                                            fill="#a78bfa"
                                            r="3.5"
                                        />
                                    ))}
                                    <circle
                                        cx="430"
                                        cy="94"
                                        fill="#ef4444"
                                        r="5"
                                    />
                                </svg>
                                <div className="flex justify-between px-3 font-['JetBrains_Mono',monospace] text-[10px] text-[#71717a]">
                                    <span>Day 1 (45)</span>
                                    <span>Day 5 (38)</span>
                                    <span>Day 10 (30)</span>
                                    <span>Day 15 (24)</span>
                                    <span className="text-[#fafafa]">
                                        Freeze (20)
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#a1a1aa]">
                                <span className="flex items-center gap-1.5">
                                    <span className="h-0.5 w-3 bg-[#a78bfa]" />
                                    Actual Remediations
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="h-0.5 w-3 bg-[#71717a]" />
                                    Ideal Path
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                                    2 Blockers at Cutoff
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* SEC. C: Unresolved High Severity Release Blockers */}
                    <section className="flex flex-col overflow-hidden rounded-xl border border-[#18181b]">
                        <div className="flex flex-col justify-between gap-2 border-b border-[#18181b] px-5 py-4 sm:flex-row sm:items-center">
                            <h3 className="font-['Hanken_Grotesk',sans-serif] text-[16px] font-semibold text-[#fafafa]">
                                Unresolved High Severity Blockers
                            </h3>
                            <div className="flex items-center gap-1.5 self-start rounded bg-[#3b1111] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#ef4444] sm:self-auto">
                                <span className="material-symbols-outlined text-[15px]">
                                    timer
                                </span>
                                <span>18h before release freeze</span>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left">
                                <thead>
                                    <tr className="bg-[#0f0f12] text-[12px] font-medium text-[#a1a1aa]">
                                        <th className="px-5 py-3">ID</th>
                                        <th className="px-4 py-3">
                                            Vulnerability
                                        </th>
                                        <th className="px-4 py-3">Endpoint</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Assignee</th>
                                        <th className="px-5 py-3 text-right">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#121215] text-[13px]">
                                    <tr className="transition-colors hover:bg-[#0f0f12]/60">
                                        <td className="px-5 py-3.5 font-['JetBrains_Mono',monospace] text-[12px] font-semibold whitespace-nowrap text-[#ef4444]">
                                            VULN-2024-8841
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-medium text-[#fafafa]">
                                                Broken Object Level
                                                Authorization (BOLA)
                                            </div>
                                            <div className="text-[12px] text-[#71717a]">
                                                OWASP API1:2023 • IDOR
                                                Cross-Tenant Access
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <code className="rounded bg-[#0f0f12] px-2 py-1 font-['JetBrains_Mono',monospace] text-[11px] text-[#a78bfa]">
                                                GET
                                                /v2/accounts/&#123;id&#125;/balance
                                            </code>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-2.5 py-0.5 text-[11px] font-medium text-[#fafafa]">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                                                Pending Approval
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap text-[#fafafa]">
                                            <div className="flex items-center gap-2">
                                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18181b] text-[11px] font-bold">
                                                    DC
                                                </span>
                                                Devin Cole
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                            <Link
                                                href="/vulnerability"
                                                prefetch
                                                className="inline-block rounded-md bg-[#18181b] px-3 py-1 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#a78bfa] hover:text-[#0a0012]"
                                            >
                                                Review PR #412
                                            </Link>
                                        </td>
                                    </tr>

                                    <tr className="transition-colors hover:bg-[#0f0f12]/60">
                                        <td className="px-5 py-3.5 font-['JetBrains_Mono',monospace] text-[12px] font-semibold whitespace-nowrap text-[#ef4444]">
                                            VULN-2024-8839
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-medium text-[#fafafa]">
                                                Blind SQL Injection in
                                                Transaction Filter
                                            </div>
                                            <div className="text-[12px] text-[#71717a]">
                                                OWASP A03:2021 • Unescaped order
                                                clause
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <code className="rounded bg-[#0f0f12] px-2 py-1 font-['JetBrains_Mono',monospace] text-[11px] text-[#a78bfa]">
                                                POST /v2/transfers/search
                                            </code>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3b1111] px-2.5 py-0.5 text-[11px] font-medium text-[#ef4444]">
                                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ef4444]" />
                                                In Progress (Hotfix)
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap text-[#fafafa]">
                                            <div className="flex items-center gap-2">
                                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18181b] text-[11px] font-bold">
                                                    AR
                                                </span>
                                                Alex Rivera
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                            <Link
                                                href="/vulnerability"
                                                prefetch
                                                className="inline-block rounded-md bg-[#18181b] px-3 py-1 text-[12px] font-medium text-[#fafafa] transition-colors hover:bg-[#a78bfa] hover:text-[#0a0012]"
                                            >
                                                Track Branch
                                            </Link>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* SEC. D: Tri-Party Governance & Release Sign-Off */}
                    <section className="flex flex-col gap-4">
                        <h3 className="font-['Hanken_Grotesk',sans-serif] text-[16px] font-semibold text-[#fafafa]">
                            Release Sign-Off &amp; Approvals
                        </h3>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {/* Stakeholder 1 */}
                            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12]/50 p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e1e22] text-[12px] font-bold text-[#fafafa]">
                                            MV
                                        </div>
                                        <div>
                                            <div className="text-[13px] font-semibold text-[#fafafa]">
                                                Marcus Vance
                                            </div>
                                            <div className="text-[11px] text-[#a1a1aa]">
                                                Lead Security Auditor
                                            </div>
                                        </div>
                                    </div>
                                    <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#34d399]">
                                        HELD
                                    </span>
                                </div>
                                <p className="text-[12px] text-[#a1a1aa]">
                                    Awaiting fix verification on VULN-8841 and
                                    VULN-8839.
                                </p>
                            </div>

                            {/* Stakeholder 2 */}
                            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12]/50 p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e1e22] text-[12px] font-bold text-[#fafafa]">
                                            DK
                                        </div>
                                        <div>
                                            <div className="text-[13px] font-semibold text-[#fafafa]">
                                                David Kim
                                            </div>
                                            <div className="text-[11px] text-[#a1a1aa]">
                                                Engineering Lead (VP)
                                            </div>
                                        </div>
                                    </div>
                                    <span className="rounded bg-[#18181b] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold text-[#a78bfa]">
                                        SIGNED OFF
                                    </span>
                                </div>
                                <p className="text-[12px] text-[#a1a1aa]">
                                    Approved Oct 14, 2024 • Hash: #e9fa72a
                                </p>
                            </div>

                            {/* Stakeholder 3 */}
                            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12]/50 p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-[12px] font-bold text-[#0a0012]">
                                            SC
                                        </div>
                                        <div>
                                            <div className="text-[13px] font-semibold text-[#fafafa]">
                                                Sarah Chen
                                            </div>
                                            <div className="text-[11px] text-[#a1a1aa]">
                                                Release Project Manager
                                            </div>
                                        </div>
                                    </div>
                                    <span
                                        className={`rounded px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-semibold ${
                                            pmSignedOff
                                                ? 'bg-[#065f46] text-[#bbf7d0]'
                                                : 'bg-[#18181b] text-[#a1a1aa]'
                                        }`}
                                    >
                                        {pmSignedOff ? 'SIGNED' : 'PENDING'}
                                    </span>
                                </div>
                                <p className="text-[12px] text-[#a1a1aa]">
                                    {pmSignedOff
                                        ? 'Provisional PM executive sign-off logged to SOC2 audit trail.'
                                        : 'PM approval queue ready for provisional sign-off.'}
                                </p>
                            </div>
                        </div>

                        {/* PM Sign-off Action Bar */}
                        <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#18181b] bg-[#0f0f12] p-4 sm:flex-row">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                    verified_user
                                </span>
                                <div>
                                    <div className="text-[13px] font-semibold text-[#fafafa]">
                                        Execute PM Gate Sign-off
                                    </div>
                                    <div className="text-[12px] text-[#a1a1aa]">
                                        Logs your corporate credentials to the
                                        SOC2 Type II audit trail.
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                disabled={pmSignedOff}
                                onClick={() => setPmSignedOff(true)}
                                className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors sm:w-auto ${
                                    pmSignedOff
                                        ? 'cursor-default bg-[#065f46] text-[#bbf7d0]'
                                        : 'cursor-pointer bg-[#a78bfa] text-[#0a0012] hover:bg-[#7c3aed]'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[17px]">
                                    {pmSignedOff ? 'check_circle' : 'draw'}
                                </span>
                                <span>
                                    {pmSignedOff
                                        ? 'PM Sign-off Recorded'
                                        : 'Record PM Sign-off'}
                                </span>
                            </button>
                        </div>
                    </section>

                    {/* Document Footer */}
                    <div className="flex flex-col items-center justify-between gap-2 border-t border-[#18181b] pt-4 font-['JetBrains_Mono',monospace] text-[11px] text-[#71717a] sm:flex-row">
                        <span className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[15px] text-[#34d399]">
                                lock
                            </span>
                            SHA-256: c589a1f29881beea7b6492040b01c34a
                        </span>
                        <span>
                            AegisSec Pentest Guard v3.4 • SOC2 &amp; ISO 27001
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

ReportPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;