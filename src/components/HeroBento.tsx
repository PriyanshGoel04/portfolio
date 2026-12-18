import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_STATS, PROFILE, TECH_STACK_ITEMS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroBentoProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

function AnimatedStatValue({
  numericTarget,
  suffix,
  displayValue,
}: {
  numericTarget: number | null;
  suffix: string;
  displayValue: string;
}) {
  const [count, setCount] = useState<number>(() => {
    if (numericTarget === null) return 0;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return numericTarget;
    }
    return 0;
  });

  useEffect(() => {
    if (numericTarget === null) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    const durationMs = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * numericTarget));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [numericTarget]);

  if (numericTarget === null) {
    return <span>{displayValue}</span>;
  }

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function useIstClock() {
  const [timeString, setTimeString] = useState(() =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date()),
  );

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    const timer = window.setInterval(() => {
      setTimeString(formatter.format(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return timeString;
}

export function HeroBento({ onCopyEmail, emailCopied }: HeroBentoProps) {
  const istTime = useIstClock();
  const marqueeLoop = [...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS];

  return (
    <section id="about" className="pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {/* 1. Main Intro Card (8 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bento-card bento-card-hover relative overflow-hidden rounded-2xl p-8 md:col-span-2 lg:col-span-8 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative flex h-full flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {PROFILE.availability}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
                  MCA (Data Science) · CHRIST University, Delhi NCR
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {PROFILE.name}
                </h1>
                <p className="font-mono text-sm font-medium text-blue-400 sm:text-base">
                  {PROFILE.headline}
                </p>
              </div>

              <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base lg:text-lg">
                {PROFILE.subHeadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noreferrer"
                download="Priyansh_Goel_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-200"
              >
                <FileDown className="h-4 w-4 text-emerald-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* 2. Quick Stats / Highlights Card (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="bento-card bento-card-hover flex flex-col justify-between rounded-2xl p-8 md:col-span-2 lg:col-span-4 lg:p-10"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Snapshot &amp; Focus
            </span>
            <Sparkles className="h-4 w-4 text-blue-400" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/[0.14]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-2xl font-bold tracking-tight ${
                      stat.accent === 'emerald'
                        ? 'text-emerald-400'
                        : 'text-blue-400'
                    }`}
                  >
                    <AnimatedStatValue
                      numericTarget={stat.numericTarget}
                      suffix={stat.suffix}
                      displayValue={stat.displayValue}
                    />
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {stat.detail}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-200">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3. Live Tech Stack Marquee / Pill Card (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="bento-card bento-card-hover flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-zinc-100">
                Core Stack &amp; Tooling
              </h2>
              <p className="text-xs text-zinc-400">
                Balanced across Data Science pipelines &amp; Full-Stack apps
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                Data / ML
              </span>
              <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-blue-300">
                Full-Stack
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#09090B]/70 py-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#09090B] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#09090B] to-transparent"
            />
            <div className="animate-marquee flex items-center gap-2.5 px-2">
              {marqueeLoop.map((item, idx) => (
                <span
                  key={`${item.name}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-blue-500/40 hover:bg-blue-500/10"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.group === 'Data & ML' ||
                      item.group === 'Data Apps' ||
                      item.group === 'Database' ||
                      item.group === 'Research'
                        ? 'bg-emerald-400'
                        : 'bg-blue-400'
                    }`}
                  />
                  <span>{item.name}</span>
                  <span className="text-[10px] text-zinc-500">{item.group}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {TECH_STACK_ITEMS.map((item) => (
              <span
                key={item.name}
                className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/[0.15] hover:text-zinc-200"
              >
                {item.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 4. Social & Location Card (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="bento-card bento-card-hover flex flex-col justify-between gap-4 rounded-2xl p-6 sm:p-8 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>{PROFILE.location.label}</span>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-[#09090B]/80 px-2.5 py-1 font-mono text-xs text-blue-300">
              {istTime}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-all hover:border-blue-500/40 hover:bg-blue-500/10"
            >
              <div className="flex items-center gap-2.5">
                <GitHubIcon className="h-4 w-4 text-zinc-300 group-hover:text-white" />
                <div>
                  <p className="text-xs font-semibold text-zinc-100">GitHub</p>
                  <p className="font-mono text-[11px] text-zinc-400">
                    @PriyanshGoel04
                  </p>
                </div>
              </div>
              <ArrowDownRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10"
            >
              <div className="flex items-center gap-2.5">
                <LinkedInIcon className="h-4 w-4 text-zinc-300 group-hover:text-white" />
                <div>
                  <p className="text-xs font-semibold text-zinc-100">LinkedIn</p>
                  <p className="font-mono text-[11px] text-zinc-400">
                    priyansh-goel
                  </p>
                </div>
              </div>
              <ArrowDownRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#09090B]/70 px-3.5 py-2.5">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              <span>{PROFILE.links.email}</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200 transition-colors hover:border-blue-500/40 hover:bg-blue-500/15"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
