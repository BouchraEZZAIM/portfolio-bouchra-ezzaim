import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, ExternalLink } from 'lucide-react';
import {
  DETAILED_PROJECTS,
  type DetailedProject,
  type DetailedProjectCategory,
} from '../data/projectsData';
import { ProjectCardVisual } from './ProjectVisualizations';

interface ProjectsSectionProps {
  onSelectProject: (project: DetailedProject) => void;
}

const CATEGORIES: DetailedProjectCategory[] = [
  'All',
  'Machine Learning',
  'Data Analytics',
  'AI',
  'Data Science',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DetailedProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? DETAILED_PROJECTS
      : DETAILED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        {/* Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-cyan-400">05. Featured Projects</p>
            <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
              Data Science, Machine Learning &amp; AI Case Studies
            </h2>
            <p className="text-sm text-slate-400">
              Select any project to explore its full problem statement, dataset understanding, workflow, code implementation, and visualizations.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-900/90 border border-slate-800 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Detailed Project Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.04 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-cyan-400">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.period}</span>
                  </div>

                  {project.distinctionBadge ? (
                    <span className="inline-flex items-center gap-1 text-purple-300 font-medium">
                      <Award className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{project.distinctionBadge}</span>
                    </span>
                  ) : (
                    <span className="text-slate-200 tabular-nums">{project.headlineMetric}</span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed line-clamp-2">
                    {project.overview.objective}
                  </p>
                </div>

                <ProjectCardVisual project={project} />

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {project.overview.problemSolved}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-mono text-slate-400 truncate max-w-[230px]">
                  {project.technologies.slice(0, 4).join(' · ')}
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  {project.resources[0] && (
                    <a
                      href={project.resources[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Resource for ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>
                        {project.resources[0].url.includes('github.com')
                          ? 'GitHub'
                          : project.resources[0].url.includes('kaggle.com')
                            ? 'Kaggle'
                            : 'Resource'}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 rounded-lg transition-all whitespace-nowrap shrink-0"
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
