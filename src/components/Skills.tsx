import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Layout, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import type { SkillProficiencyTier } from '../types/portfolio';
import SectionHeader from './SectionHeader';

const categoryIcons = {
  Code2,
  Database,
  Layout,
  Layers,
  Wrench,
  Cpu,
};

function getTierBadgeStyle(tier: SkillProficiencyTier): string {
  switch (tier) {
    case 'Primary · Good Knowledge':
      return 'border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300';
    case 'Good Knowledge':
      return 'border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
    case 'Practical Learning':
      return 'border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300';
    case 'Additional · Partial Knowledge':
      return 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300';
  }
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Honest Engineering Capabilities & Learning Stack"
          description="Clearly distinguishing strong core knowledge from practical full-stack learning and additional language familiarity—without inflated percentages."
        />

        {/* Legend */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          {(
            [
              'Primary · Good Knowledge',
              'Good Knowledge',
              'Practical Learning',
              'Additional · Partial Knowledge',
            ] as SkillProficiencyTier[]
          ).map((tier) => (
            <span
              key={tier}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${getTierBadgeStyle(
                tier
              )}`}
            >
              {tier}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.07]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {category.category}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-violet-400/40 dark:border-white/[0.07] dark:bg-white/[0.025]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                          {skill.name}
                        </h4>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${getTierBadgeStyle(
                            skill.tier
                          )}`}
                        >
                          {skill.tier}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skill.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
