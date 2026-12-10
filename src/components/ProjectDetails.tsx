import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8 dark:bg-[#0d101b]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/12 px-3 py-1 font-mono text-xs font-medium text-violet-700 dark:text-violet-300">
                {project.category}
              </span>
              {project.timeline && (
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {project.timeline}
                </span>
              )}
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-300">
              {project.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            {/* Educational ML Disclaimer */}
            {project.mlDetails && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
                <span>{project.mlDetails.disclaimer}</span>
              </div>
            )}

            {/* Structured Problem / Objective */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Problem Statement
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Project Objective
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.objective}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Features
              </h4>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Machine Learning Presentation */}
            {project.mlDetails && (
              <div className="mt-6 space-y-4 rounded-2xl border border-sky-500/25 bg-sky-500/[0.04] p-5">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Machine Learning Pipeline &amp; Study Details
                </h4>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      Dataset Description
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.mlDetails.datasetDescription}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      Data Preprocessing &amp; EDA
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.mlDetails.dataPreprocessing} {project.mlDetails.exploratoryAnalysis}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      Model Training &amp; Prediction Workflow
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.mlDetails.modelTrainingProcess}{' '}
                      {project.mlDetails.predictionWorkflow}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      Model Evaluation &amp; Observations
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.mlDetails.modelEvaluation} {project.mlDetails.resultsAndObservations}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Algorithms Explored
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.mlDetails.algorithmsUsed.map((algo) => (
                      <span
                        key={algo}
                        className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] text-sky-800 dark:text-sky-200"
                      >
                        {algo}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Technical Workflow
                  </p>
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {project.mlDetails.technicalSteps.map((step) => (
                      <p
                        key={step}
                        className="font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {step}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Contribution & Challenges */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  My Contribution
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.myContribution}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Challenges &amp; Solutions
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.challengesAndSolutions}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links (only shown when real URLs are configured) */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View Repository
                </a>
              ) : (
                <span className="rounded-xl border border-dashed border-slate-300 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                  {project.githubPlaceholderNote || 'Repository link pending'}
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/12 px-5 py-2.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
