import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Award, Code2, Database, ExternalLink, Github, Layers, Sparkles } from 'lucide-react';
import type { DetailedProject } from '../data/projectsData';
import { ProjectDetailCharts } from './ProjectVisualizations';

interface ProjectDetailModalProps {
  project: DetailedProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div className="min-h-screen py-6 px-4 sm:px-6 flex justify-center">
        <div className="w-full max-w-5xl bg-[#090E1E] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Sticky Top Return Bar */}
          <div className="sticky top-0 z-20 bg-[#070B19]/95 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </button>

            <div className="flex items-center gap-3 text-xs font-mono text-slate-400 truncate">
              <span className="text-purple-300">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
            </div>
          </div>

          <div className="p-6 md:p-10 space-y-10">
            {/* 1. Project Overview */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-mono text-cyan-400">01 · Project Overview</p>
                {project.distinctionBadge && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-500/15 border border-purple-400/30 text-xs font-mono text-purple-200">
                    <Award className="w-3.5 h-3.5 text-cyan-300" />
                    <span>{project.distinctionBadge}</span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h1
                  id="project-detail-title"
                  className="font-display text-2xl md:text-4xl font-bold text-white leading-tight"
                >
                  {project.title}
                </h1>
                <p className="text-base text-slate-300">{project.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono text-cyan-400">Main Objective</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{project.overview.objective}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono text-purple-300">Context &amp; Motivation</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{project.overview.contextAndMotivation}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono text-blue-300">Problem Solved</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{project.overview.problemSolved}</p>
                </div>
              </div>
            </section>

            {/* 2. Problem Statement */}
            <section className="space-y-4 pt-6 border-t border-slate-800/80">
              <p className="text-xs font-mono text-cyan-400">02 · Problem Statement</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h2 className="text-sm font-semibold text-white">Real-World Problem</h2>
                    <p className="text-sm text-slate-300 leading-relaxed mt-1">
                      {project.problemStatement.realWorldProblem}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Why It Matters</h2>
                    <p className="text-sm text-slate-300 leading-relaxed mt-1">
                      {project.problemStatement.importance}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                  <p className="text-xs font-mono text-slate-400">Key Challenges Addressed</p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {project.problemStatement.challengesAddressed.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-cyan-400 font-mono">—</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 3. Dataset & Data Understanding */}
            <section className="space-y-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Database className="w-3.5 h-3.5" />
                <span>03 · Dataset &amp; Data Understanding</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono text-slate-400">Dataset Description &amp; Scale</p>
                  <p className="text-slate-200">{project.dataset.description}</p>
                  <p className="text-xs font-mono text-cyan-300 pt-1">{project.dataset.sizeAndStructure}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-mono text-slate-400">Features, Target &amp; Quality</p>
                  <p className="text-slate-200">{project.dataset.featuresAndTarget}</p>
                  <p className="text-xs text-slate-400 pt-1">{project.dataset.explorationAndQuality}</p>
                </div>
              </div>
            </section>

            {/* 4. Methodology & Workflow */}
            <section className="space-y-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Layers className="w-3.5 h-3.5" />
                <span>04 · Methodology &amp; Workflow</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.methodology.map((m) => (
                  <div
                    key={m.step}
                    className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5"
                  >
                    <p className="text-xs font-mono text-purple-300">Step {m.step}</p>
                    <h3 className="font-display text-sm font-semibold text-white">{m.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Technical Implementation */}
            <section className="space-y-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Code2 className="w-3.5 h-3.5" />
                <span>05 · Technical Implementation</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 space-y-3 text-xs">
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                    <div>
                      <span className="font-mono text-slate-400 block">Languages</span>
                      <span className="text-slate-200">{project.implementation.languages.join(' · ')}</span>
                    </div>
                    <div>
                      <span className="font-mono text-slate-400 block">Libraries &amp; Frameworks</span>
                      <span className="text-slate-200">{project.implementation.libraries.join(' · ')}</span>
                    </div>
                    <div>
                      <span className="font-mono text-slate-400 block">Algorithms &amp; Models</span>
                      <span className="text-slate-200">{project.implementation.algorithms.join(' · ')}</span>
                    </div>
                    <div>
                      <span className="font-mono text-slate-400 block">Tools</span>
                      <span className="text-slate-200">{project.implementation.tools.join(' · ')}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl bg-[#050814] border border-slate-800 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-800 text-xs font-mono text-slate-400">
                    {project.implementation.codeTitle}
                  </div>
                  <pre className="p-4 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
                    <code>{project.implementation.codeSnippet}</code>
                  </pre>
                </div>
              </div>
            </section>

            {/* 6. Results & Performance + Meaningful Interactive Visualizations */}
            <section className="space-y-5 pt-6 border-t border-slate-800/80">
              <p className="text-xs font-mono text-cyan-400">06 · Results, Visualizations &amp; Performance</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.results.verifiedMetrics.map((m) => (
                  <div key={m.label} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                    <p className="text-xs text-slate-400">{m.label}</p>
                    <p className="font-display text-xl font-bold text-white tabular-nums">{m.value}</p>
                    <p className="text-[11px] font-mono text-cyan-300">{m.context}</p>
                  </div>
                ))}
              </div>

              <ProjectDetailCharts project={project} />

              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2">
                <p className="text-xs font-mono text-slate-400">Important Findings</p>
                <ul className="space-y-1.5 text-sm text-slate-200">
                  {project.results.findings.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-mono">—</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 7. Key Takeaways */}
            <section className="space-y-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>07 · Key Takeaways</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-purple-300">Main Achievements</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.takeaways.achievements.map((a, i) => (
                      <li key={i}>— {a}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-cyan-300">Skills Demonstrated</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.takeaways.skillsDemonstrated.map((s, i) => (
                      <li key={i}>— {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-blue-300">Limitations &amp; Next Steps</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.takeaways.limitationsAndImprovements.map((l, i) => (
                      <li key={i}>— {l}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 8. Project Resources + Bottom Return Button */}
            <section className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.resources.length > 0 ? (
                  project.resources.map((res) => (
                    <a
                      key={res.label}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      {res.url.includes('github.com') ? (
                        <Github className="w-3.5 h-3.5 text-cyan-300" />
                      ) : (
                        <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                      )}
                      <span>{res.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))
                ) : (
                  <span className="text-xs font-mono text-slate-500">
                    Presentation-Based Project · No Public GitHub Repository
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 rounded-lg transition-all whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Projects</span>
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
