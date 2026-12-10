import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Coffee,
  Cpu,
  Globe,
  Layers,
  Server,
} from 'lucide-react';
import { careerInterests } from '../data/portfolioData';
import type { CareerInterest } from '../types/portfolio';
import SectionHeader from './SectionHeader';

const iconMap = {
  Code2,
  Server,
  Coffee,
  Layers,
  Globe,
  Cpu,
  BarChart3,
  BrainCircuit,
};

function getTrackBadge(track: CareerInterest['track']): string {
  switch (track) {
    case 'Primary Engineering Focus':
      return 'border-violet-500/35 bg-violet-500/12 text-violet-700 dark:text-violet-300';
    case 'Full-Stack & Web Track':
      return 'border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300';
    case 'Exploring via Learning':
      return 'border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
  }
}

export default function CareerInterests() {
  return (
    <section id="career-interests" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Interests & Opportunities"
          title="Entry-Level Engineering & Growth Directions"
          description="Prioritizing Java development, backend engineering, and foundational software engineering roles, while exploring Data Analytics and AI through continuous learning."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careerInterests.map((role, idx) => {
            const Icon = iconMap[role.icon];
            return (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${getTrackBadge(
                        role.track
                      )}`}
                    >
                      {role.track === 'Exploring via Learning'
                        ? 'Exploring'
                        : role.track === 'Primary Engineering Focus'
                          ? 'Primary Focus'
                          : 'Web Track'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {role.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                  {role.relevantSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
