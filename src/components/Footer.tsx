import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Footer({ onCopyEmail, emailCopied }: FooterProps) {
  return (
    <footer id="contact" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="bento-card relative overflow-hidden rounded-2xl p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Get In Touch
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something impactful.
            </h2>
            <p className="max-w-2xl text-sm text-zinc-400">
              Open to Data Science, Machine Learning, and Full-Stack Engineering internships, research collaborations, and product builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-500/35 bg-blue-500/15 px-4 py-2.5 font-mono text-xs font-medium text-blue-200 transition-all hover:border-blue-400/60 hover:bg-blue-500/25"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-200">
                    Copied ({PROFILE.links.email})
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email ({PROFILE.links.email})</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.links.email}`}
              aria-label="Send email to Priyansh Goel"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              <span>Email</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-emerald-400" />
              <span>Connect on LinkedIn</span>
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-zinc-200" />
              <span>View GitHub</span>
            </a>
          </div>
        </div>

        <div className="relative mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <span>Designed &amp; Built by Priyansh Goel · 2026</span>
          <span>{PROFILE.location.label}</span>
        </div>
      </div>
    </footer>
  );
}
