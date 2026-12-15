import { GraduationCap } from 'lucide-react';
import { EDUCATION_HISTORY } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-cyan-400">04. Education</p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
            Academic Background
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION_HISTORY.map((edu, idx) => (
            <article
              key={edu.id}
              className={`glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-5 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
                    <GraduationCap className="w-4 h-4" />
                    <span>{edu.logoMonogram}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {edu.period}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-lg md:text-xl font-semibold text-white leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-blue-300">{edu.degree}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <p className="text-xs font-mono text-slate-400 mb-2">Core Coursework</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {edu.coursework.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
