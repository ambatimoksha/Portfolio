import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  const primaryEdu = educationList.find((e) => e.primary);
  const secondaryEdu = educationList.filter((e) => !e.primary);

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Undergraduate engineering foundation in Computer Science and Engineering."
        />

        {primaryEdu && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover rounded-2xl border-violet-500/30 p-7 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/35 bg-violet-500/12 text-violet-700 dark:text-violet-300">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                    {primaryEdu.degree}
                  </h3>
                  {primaryEdu.branch && (
                    <p className="mt-1 text-sm font-semibold text-violet-700 dark:text-violet-300">
                      Branch: {primaryEdu.branch}
                    </p>
                  )}
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-200">
                    {primaryEdu.institution}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-violet-500" />
                    {primaryEdu.location}
                  </p>
                </div>
              </div>

              {/* Subtle academic graduation year & period — shown only here */}
              <div className="flex flex-col items-start gap-1.5 sm:items-end">
                {primaryEdu.graduationYear && (
                  <span className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                    Graduation Year: {primaryEdu.graduationYear}
                  </span>
                )}
                {primaryEdu.period && (
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {primaryEdu.period}
                  </span>
                )}
              </div>
            </div>

            {primaryEdu.notes && (
              <ul className="mt-6 space-y-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
                {primaryEdu.notes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {secondaryEdu.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sky-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-300">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.location}
                    {edu.period ? ` · ${edu.period}` : ''}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
