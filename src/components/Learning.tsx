import { motion } from 'framer-motion';
import { Award, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { learningCourses } from '../data/portfolioData';
import type { LearningCourse } from '../types/portfolio';
import SectionHeader from './SectionHeader';

function getStatusStyles(status: LearningCourse['status']): string {
  switch (status) {
    case 'Currently Pursuing':
      return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
    case 'Practical Learning':
      return 'border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300';
    case 'Learning':
      return 'border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300';
  }
}

export default function Learning() {
  return (
    <section id="learning" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Courses & Continuous Learning"
          title="Courses & Continuous Learning"
          description="Structured coursework and hands-on learning across full-stack web engineering, computer networks, and ongoing Data Science training."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {learningCourses.map((course, idx) => {
            const isPursuing = course.status === 'Currently Pursuing';

            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  isPursuing ? 'border-emerald-500/45 ring-1 ring-emerald-500/20' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                          isPursuing
                            ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {isPursuing ? (
                          <Sparkles className="h-4 w-4" />
                        ) : course.certificateUrl ? (
                          <Award className="h-4 w-4" />
                        ) : (
                          <BookOpen className="h-4 w-4" />
                        )}
                      </div>
                      {course.institute && (
                        <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                          {course.institute}
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${getStatusStyles(
                        course.status
                      )}`}
                    >
                      {isPursuing && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      )}
                      {isPursuing ? 'DATA SCIENCE – CURRENTLY PURSUING' : course.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {course.title}
                  </h3>

                  {course.duration && (
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      Duration: {course.duration}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                  <div className="flex flex-wrap gap-1.5">
                    {course.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {course.certificateUrl && (
                    <a
                      href={course.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/35 bg-violet-500/12 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
                    >
                      Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
