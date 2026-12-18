import { motion } from 'framer-motion';
import { Award, BookOpen, Briefcase, Check } from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/portfolioData';

function getResearchIcon(id: string) {
  if (id.includes('slr')) return BookOpen;
  if (id.includes('nptel')) return Award;
  return Briefcase;
}

export function ResearchSection() {
  return (
    <section id="research" className="py-10 sm:py-14">
      <div className="mb-6">
        <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Academic Rigor &amp; Applied ML</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Research, Certifications &amp; Experience
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Systematic literature synthesis, foundational coursework, and applied Python ML workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {RESEARCH_ITEMS.map((item, idx) => {
          const Icon = getResearchIcon(item.id);
          const isEmerald = item.accent === 'emerald';

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="bento-card bento-card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 lg:p-7"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full blur-2xl ${
                  isEmerald ? 'bg-emerald-500/12' : 'bg-blue-500/12'
                }`}
              />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      isEmerald
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{item.badge}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {item.organization} · {item.period}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>

              <ul className="relative mt-5 space-y-1.5 border-t border-white/[0.06] pt-4">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 font-mono text-xs text-zinc-300"
                  >
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isEmerald ? 'text-emerald-400' : 'text-blue-400'
                      }`}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
