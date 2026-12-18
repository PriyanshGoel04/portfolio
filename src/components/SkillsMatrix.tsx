import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsMatrix() {
  const [selectedSkills, setSelectedSkills] = useState<Record<string, string>>({
    'data-science-ml': SKILL_GROUPS[0].skills[0].name,
    'fullstack-engineering': SKILL_GROUPS[1].skills[0].name,
  });

  return (
    <section id="skills" className="py-10 sm:py-14">
      <div className="mb-6">
        <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-blue-400">
          <Code2 className="h-3.5 w-3.5" />
          <span>Balanced Capabilities</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Interactive Skills Matrix
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Hover or select any skill chip to inspect how it fits into my Data Science &amp; Engineering workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {SKILL_GROUPS.map((group, idx) => {
          const isEmerald = group.accent === 'emerald';
          const Icon = isEmerald ? Database : Code2;
          const activeName = selectedSkills[group.id] ?? group.skills[0].name;
          const activeSkill =
            group.skills.find((s) => s.name === activeName) ?? group.skills[0];

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="bento-card bento-card-hover flex flex-col justify-between rounded-2xl p-6 lg:p-8"
            >
              <div>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 ${
                          isEmerald ? 'text-emerald-400' : 'text-blue-400'
                        }`}
                      />
                      <h3 className="text-lg font-semibold text-white">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{group.subtitle}</p>
                  </div>
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    {group.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = skill.name === activeSkill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() =>
                          setSelectedSkills((prev) => ({
                            ...prev,
                            [group.id]: skill.name,
                          }))
                        }
                        onFocus={() =>
                          setSelectedSkills((prev) => ({
                            ...prev,
                            [group.id]: skill.name,
                          }))
                        }
                        onClick={() =>
                          setSelectedSkills((prev) => ({
                            ...prev,
                            [group.id]: skill.name,
                          }))
                        }
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                          isSelected
                            ? isEmerald
                              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200 shadow-sm shadow-emerald-500/10'
                              : 'border-blue-500/50 bg-blue-500/15 text-blue-200 shadow-sm shadow-blue-500/10'
                            : 'border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#09090B]/75 px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isEmerald ? 'text-emerald-300' : 'text-blue-300'
                    }`}
                  >
                    {activeSkill.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Focus Area
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-300">{activeSkill.focus}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
