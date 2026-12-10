import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  achievements,
  educationList,
  learningCourses,
  personalInfo,
  projects,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const resumeCerts = learningCourses.filter((c) => c.certificateUrl || c.id === 'data-science-10k');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#0d101b]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {personalInfo.name} — Resume Preview
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Matches attached resume with updated project details &amp; GitHub
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-violet-500 hover:to-indigo-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-white"
                >
                  Open Tab
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 overflow-y-auto p-6 text-sm text-slate-700 sm:p-8 dark:text-slate-300">
              {/* Header */}
              <div className="border-b border-slate-200 pb-4 text-center dark:border-white/[0.08]">
                <h4 className="font-display text-2xl font-bold tracking-wide text-sky-700 uppercase dark:text-sky-300">
                  {personalInfo.name}
                </h4>
                <p className="mt-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                  <a href={personalInfo.socials.email} className="underline">
                    {personalInfo.email}
                  </a>{' '}
                  |{' '}
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    LinkedIn
                  </a>{' '}
                  |{' '}
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    GitHub (github.com/ambatimoksha)
                  </a>{' '}
                  |{' '}
                  <a
                    href={personalInfo.socials.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    LeetCode
                  </a>{' '}
                  |{' '}
                  <a
                    href={personalInfo.socials.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Portfolio
                  </a>{' '}
                  | {personalInfo.phone}
                </p>
              </div>

              {/* Objective */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Objective
                </h5>
                <p className="mt-1.5 text-xs leading-relaxed">{personalInfo.resumeObjective}</p>
              </div>

              {/* Technical Skills */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Technical Skills
                </h5>
                <ul className="mt-1.5 space-y-1 text-xs">
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Programming Languages:
                    </span>{' '}
                    Java, Python
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Database:</span>{' '}
                    MySQL, MongoDB
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Web Technologies:
                    </span>{' '}
                    HTML5, CSS3, Bootstrap, React.js, Node.js, Express.js
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Tools &amp; Technologies:
                    </span>{' '}
                    Gen AI, ML Algorithms, REST APIs, Socket.IO, WebRTC, Git, GitHub
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Professional Skills:
                    </span>{' '}
                    Problem-solving, communication, teamwork, adaptability
                  </li>
                </ul>
              </div>

              {/* Academic Projects (Edited Details) */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Academic Projects
                </h5>
                <div className="mt-2 space-y-3">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.02]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {p.title} – {p.subtitle}
                        </span>
                        {p.timeline && (
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            ({p.timeline})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-violet-700 dark:text-violet-300">
                        Tools: {p.techStack.join(' | ')}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Education
                </h5>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {educationList.map((e) => (
                    <li key={e.degree} className="flex flex-wrap justify-between gap-2">
                      <span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {e.degree}
                        </span>{' '}
                        | {e.institution}, {e.location}
                      </span>
                      {e.period && (
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          ({e.period})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Certifications &amp; Current Learning
                </h5>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {resumeCerts.map((c) => (
                    <li key={c.id} className="flex flex-wrap justify-between gap-2">
                      <span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {c.title}
                        </span>
                        {c.institute ? ` – ${c.institute}` : ''}{' '}
                        {c.certificateUrl && (
                          <a
                            href={c.certificateUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-1 underline text-violet-600 dark:text-violet-300"
                          >
                            link
                          </a>
                        )}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {c.duration ? `(${c.duration})` : `(${c.status})`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Achievements
                </h5>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {achievements.slice(0, 2).map((a) => (
                    <li key={a.id} className="flex flex-wrap justify-between gap-2">
                      <span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {a.title}
                        </span>
                        {a.link && (
                          <a
                            href={a.link}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-1.5 underline text-violet-600 dark:text-violet-300"
                          >
                            link
                          </a>
                        )}{' '}
                        — {a.description}
                      </span>
                      {a.date && (
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          ({a.date})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interests / Hobbies */}
              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Interests &amp; Hobbies
                </h5>
                <p className="mt-1.5 text-xs">{personalInfo.interests.join(', ')}.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
