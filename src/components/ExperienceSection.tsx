import { Briefcase } from 'lucide-react';
import { PROFESSIONAL_EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-cyan-400">03. Professional Experience</p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
            Industry Internships &amp; Applied Operations
          </h2>
        </div>

        <div className="space-y-6">
          {PROFESSIONAL_EXPERIENCES.map((exp, index) => (
            <article
              key={exp.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>0{index + 1} · {exp.period}</span>
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                  {exp.role}
                </h3>
                <p className="text-sm text-purple-300 font-medium">{exp.company}</p>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-slate-800/80 lg:pl-8 flex items-center">
                <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-cyan-400 font-mono mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
