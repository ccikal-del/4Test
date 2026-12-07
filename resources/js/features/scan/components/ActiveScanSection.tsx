import { ActiveScanSectionProps } from '../type/scan';

function getStatusLabel(
    activeScan: ActiveScanSectionProps['activeScan'],
): string {
    if (!activeScan) return 'No Active Audit Running';
    if (activeScan.status === 'stopped') return 'Audit Stopped';
    if (activeScan.status === 'paused') return 'Audit Paused';
    if (activeScan.status === 'queued') return 'Audit Queued';
    return 'Running Active Audit';
}

function getStatusDotClass(
    activeScan: ActiveScanSectionProps['activeScan'],
): string {
    if (!activeScan) return 'bg-[#71717a]';
    if (activeScan.status === 'stopped') return 'bg-[#ef4444]';
    if (activeScan.status === 'paused') return 'bg-amber-400';
    return 'bg-[#34d399]';
}

function ActiveScanSection({
    activeScan,
    updatingStatus,
    onUpdateStatus,
}: ActiveScanSectionProps) {
    const isPaused = activeScan?.status === 'paused';
    const isStopped = activeScan?.status === 'stopped';
    const isMuted = isPaused || isStopped;

    const summaryCards = activeScan
        ? [
              {
                  label: 'High',
                  value: activeScan.summaryHigh,
                  colorClass: 'text-[#ef4444]',
              },
              {
                  label: 'Medium',
                  value: activeScan.summaryMedium,
                  colorClass: 'text-[#a78bfa]',
              },
              {
                  label: 'Low',
                  value: activeScan.summaryLow,
                  colorClass: 'text-[#71717a]',
              },
          ]
        : [];

    return (
        <></>
        // <section className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm">
        //     <div className="flex items-center justify-between">
        //         <div className="flex items-center gap-2">
        //             <span className="relative flex h-2.5 w-2.5">
        //                 {activeScan && !isMuted && (
        //                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
        //                 )}
        //                 <span
        //                     className={`relative inline-flex h-2.5 w-2.5 rounded-full ${getStatusDotClass(activeScan)}`}
        //                 />
        //             </span>
        //             <h2 className="text-base font-semibold text-[#fafafa]">
        //                 {getStatusLabel(activeScan)}
        //             </h2>
        //         </div>
        //         <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-xs text-[#a1a1aa]">
        //             {activeScan ? `ZAP #${activeScan.zapScanId}` : 'IDLE'}
        //         </span>
        //     </div>

        //     {activeScan ? (
        //         <>
        //             <div className="flex flex-col gap-1 rounded-lg bg-[#0f0f12] p-3.5 font-mono">
        //                 <div className="flex items-center justify-between text-xs">
        //                     <span className="truncate font-semibold text-[#fafafa]">
        //                         {activeScan.targetUrl}
        //                     </span>
        //                     <span className="text-[11px] text-[#34d399] uppercase">
        //                         {activeScan.status}
        //                     </span>
        //                 </div>
        //                 <div className="truncate text-[11px] text-[#a1a1aa]">
        //                     {activeScan.targetName} • Profile:{' '}
        //                     {activeScan.profileName}
        //                 </div>
        //             </div>

        //             <div className="flex flex-col gap-2">
        //                 <div className="flex items-baseline justify-between">
        //                     <span className="text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
        //                         Audit Execution
        //                     </span>
        //                     <span className="text-2xl font-bold text-[#fafafa]">
        //                         {activeScan.progress}
        //                         <span className="text-xs font-normal text-[#a78bfa]">
        //                             %
        //                         </span>
        //                     </span>
        //                 </div>
        //                 <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#09090b] p-0.5">
        //                     <div
        //                         className="h-full rounded-full bg-[#a78bfa] shadow-sm transition-all duration-500"
        //                         style={{
        //                             width: `${Math.min(100, Math.max(0, activeScan.progress))}%`,
        //                         }}
        //                     />
        //                 </div>
        //                 <div className="flex items-center justify-between pt-1 font-mono text-xs text-[#a1a1aa]">
        //                     <div className="flex items-center gap-1.5">
        //                         <span className="material-symbols-outlined text-[15px] text-[#a1a1aa]">
        //                             schedule
        //                         </span>
        //                         <span>Elapsed: {activeScan.elapsedText}</span>
        //                     </div>
        //                     <span>
        //                         Job ID:{' '}
        //                         <strong className="font-semibold text-[#fafafa]">
        //                             #{activeScan.id}
        //                         </strong>
        //                     </span>
        //                 </div>
        //             </div>

        //             <div className="flex flex-col gap-2 pt-1">
        //                 <span className="text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
        //                     Realtime Discovered Findings
        //                 </span>
        //                 <div className="grid grid-cols-3 gap-2">
        //                     {summaryCards.map((card) => (
        //                         <div
        //                             key={card.label}
        //                             className="flex flex-col rounded-lg bg-[#0f0f12] p-3"
        //                         >
        //                             <span
        //                                 className={`font-mono text-[11px] tracking-wider uppercase ${card.colorClass}`}
        //                             >
        //                                 {card.label}
        //                             </span>
        //                             <div className="mt-1 flex items-baseline gap-1.5">
        //                                 <span className="text-xl font-bold text-[#fafafa]">
        //                                     {card.value}
        //                                 </span>
        //                             </div>
        //                         </div>
        //                     ))}
        //                 </div>
        //             </div>

        //             <div className="flex flex-col gap-1.5 rounded-lg bg-[#09090b] p-3 font-mono text-[11px] text-[#a1a1aa]/80">
        //                 <div className="flex items-center justify-between pb-1 text-[#71717a]">
        //                     <span>SCAN JOB TAIL</span>
        //                     <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
        //                 </div>
        //                 {activeScan.findings.length === 0 ? (
        //                     <div className="truncate text-[#71717a]">
        //                         &gt; Waiting for findings on{' '}
        //                         {activeScan.targetUrl}...
        //                     </div>
        //                 ) : (
        //                     activeScan.findings.map((finding) => (
        //                         <div
        //                             key={finding.id}
        //                             className="truncate text-[#fafafa]"
        //                         >
        //                             &gt; [{finding.severity.toUpperCase()}]{' '}
        //                             {finding.title}
        //                         </div>
        //                     ))
        //                 )}
        //             </div>

        //             <div className="grid grid-cols-2 gap-3 pt-2">
        //                 <button
        //                     type="button"
        //                     disabled={updatingStatus}
        //                     onClick={() =>
        //                         onUpdateStatus(isPaused ? 'running' : 'paused')
        //                     }
        //                     className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2.5 text-xs font-semibold text-[#fafafa] shadow-sm transition-all hover:bg-[#1e1e22] disabled:opacity-60"
        //                 >
        //                     <span className="material-symbols-outlined text-[16px]">
        //                         {isPaused ? 'play_arrow' : 'pause'}
        //                     </span>
        //                     <span>
        //                         {isPaused ? 'Resume Audit' : 'Pause Audit'}
        //                     </span>
        //                 </button>
        //                 <button
        //                     type="button"
        //                     disabled={updatingStatus}
        //                     onClick={() => onUpdateStatus('stopped')}
        //                     className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#3b1111] px-3 py-2.5 text-xs font-semibold text-[#fca5a5] shadow-sm transition-all hover:bg-[#3b1111]/80 disabled:opacity-60"
        //                 >
        //                     <span className="material-symbols-outlined text-[16px]">
        //                         stop_circle
        //                     </span>
        //                     <span>Stop Scan</span>
        //                 </button>
        //             </div>
        //         </>
        //     ) : (
        //         <div className="rounded-lg bg-[#0f0f12] p-5 text-center font-mono text-xs text-[#71717a]">
        //             No queued or running scan jobs in database. Select a target
        //             and profile on the left to start a scan.
        //         </div>
        //     )}
        // </section>
    );
}

export default ActiveScanSection;
