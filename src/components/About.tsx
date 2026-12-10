import { motion } from 'framer-motion';
import { Code2, Cpu, Heart, Sparkles } from 'lucide-react';
import { aboutInfo, personalInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  Code2,
  Cpu,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Aspiring Software Engineer Grounded in Core Fundamentals"
          description="Focused on Java programming, backend engineering, full-stack web projects, and continuous learning."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Authentic Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {aboutInfo.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                <Heart className="h-3.5 w-3.5 text-violet-500" />
                Hobbies &amp; Interests:
              </span>
              {personalInfo.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Three Highlight Cards */}
          <div className="grid gap-4 lg:col-span-5">
            {aboutInfo.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
