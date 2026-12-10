import { motion } from 'framer-motion';
import { Award, BadgeCheck, Code2, ExternalLink, Trophy } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  Award,
  Trophy,
  BadgeCheck,
  Code2,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements"
          title="Hackathon Participation, Project Expos & Verified Milestones"
          description="Authentic participation certificates, project showcase contributions, verified certifications, and coding practice milestones."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-violet-700 dark:text-violet-300">
                    {item.subtitle}
                  </p>
                  {item.date && (
                    <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.date}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="mt-5 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.07]">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 transition hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                    >
                      {item.linkLabel || 'Verify'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
