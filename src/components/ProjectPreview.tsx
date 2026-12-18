import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  if (project.screenshot) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] ${
          compact ? 'h-48 sm:h-52 lg:h-56' : 'h-60 sm:h-72'
        }`}
      >
        <img
          src={project.screenshot}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const heightClass = compact ? 'h-48 sm:h-52 lg:h-56' : 'h-60 sm:h-72';

  if (project.previewKind === 'autocare-os') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-blue-950/50 via-[#0C0D12] to-[#09090B] p-4 sm:p-5 ${heightClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span className="text-blue-300">KERNEL // SCHEDULER + TLB</span>
          <span className="rounded border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 text-blue-300">
            CAN-BUS SYNC
          </span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="w-16 text-zinc-400">PID-01 ABS</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded bg-white/[0.05]">
              <div className="h-full w-3/4 rounded bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>
            <span className="text-blue-300">P0</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="w-16 text-zinc-400">PID-02 CAN</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded bg-white/[0.05]">
              <div className="ml-10 h-full w-1/2 rounded bg-gradient-to-r from-emerald-500 to-teal-400" />
            </div>
            <span className="text-emerald-300">RR</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="w-16 text-zinc-400">PID-03 DMA</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded bg-white/[0.05]">
              <div className="ml-4 h-full w-2/5 rounded bg-gradient-to-r from-indigo-500 to-blue-400" />
            </div>
            <span className="text-indigo-300">ISR</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">TLB HIT</div>
            <div className="text-zinc-100">94.2%</div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">DEADLOCK</div>
            <div className="text-emerald-400">0 CYCLES</div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">FLASH IDX</div>
            <div className="text-blue-300">READY</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewKind === 'autocare-budget') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-emerald-950/45 via-[#0B1010] to-[#09090B] p-4 sm:p-5 ${heightClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span className="text-emerald-300">STREAMLIT // SQLITE ANALYTICS</span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
            IEEE SRS
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <svg
            viewBox="0 0 220 72"
            className="h-24 w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="budgetArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 58 L36 44 L72 48 L108 26 L144 34 L180 14 L216 22 L216 70 L0 70 Z"
              fill="url(#budgetArea)"
            />
            <path
              d="M0 58 L36 44 L72 48 L108 26 L144 34 L180 14 L216 22"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="108" cy="26" r="3" fill="#34D399" />
            <circle cx="180" cy="14" r="3" fill="#34D399" />
          </svg>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">ENGINE</div>
            <div className="text-zinc-100">Pandas</div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">CHARTS</div>
            <div className="text-emerald-300">Plotly</div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <div className="text-zinc-500">STORE</div>
            <div className="text-zinc-100">SQLite</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewKind === 'ipl-masters') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-blue-950/50 via-[#0E0F16] to-[#09090B] p-4 sm:p-5 ${heightClass}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span className="text-blue-300">LIVE ROOM // AUCTION SYNC</span>
          <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            00:12s
          </span>
        </div>

        <div className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-zinc-200">CURRENT LOT · ALL-ROUNDER</span>
            <span className="font-semibold text-blue-300">₹14.50 Cr</span>
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] text-blue-200">
              SQUAD CAP
            </span>
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
              ORANGE CAP
            </span>
            <span className="rounded bg-purple-500/20 px-2 py-0.5 font-mono text-[10px] text-purple-200">
              PURPLE CAP
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5">
            <div className="text-zinc-500">SYNC ENGINE</div>
            <div className="text-zinc-100">Firebase RTDB</div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5">
            <div className="text-zinc-500">MATCH STATE</div>
            <div className="text-blue-300">Ball-by-Ball</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-emerald-950/40 via-[#0C1014] to-[#09090B] p-4 sm:p-5 ${heightClass}`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
        <span className="text-emerald-300">MONETRA // CLOUD SYNC LEDGER</span>
        <span className="rounded border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 text-blue-300">
          STATE CONSISTENT
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 px-1">
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-center font-mono text-[10px]">
          <div className="text-zinc-400">WEB CLIENT</div>
          <div className="mt-0.5 text-zinc-100">Session A</div>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/60 via-emerald-400 to-blue-500/60" />
        <div className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-center font-mono text-[10px] text-emerald-300">
          CLOUD SYNC
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/60 via-emerald-400 to-blue-500/60" />
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-center font-mono text-[10px]">
          <div className="text-zinc-400">MOBILE</div>
          <div className="mt-0.5 text-zinc-100">Session B</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5">
          <div className="text-zinc-500">SYNC DELTA</div>
          <div className="text-emerald-300">Verified</div>
        </div>
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5">
          <div className="text-zinc-500">LEDGER</div>
          <div className="text-zinc-100">Cross-Device</div>
        </div>
      </div>
    </div>
  );
}
