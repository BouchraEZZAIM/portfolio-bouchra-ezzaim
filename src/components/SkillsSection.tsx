import { BarChart3, Brain, Code2, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryIcon({ iconKey }: { iconKey: SkillCategory['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-cyan-400';
  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClass} />;
    case 'bar-chart':
      return <BarChart3 className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'brain':
      return <Brain className={iconClass} />;
    case 'wrench':
      return <Wrench className={iconClass} />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-cyan-400">02. Technical Skills</p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
            Core Engineering, Data &amp; AI Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-800/80">
                  <div className="space-y-0.5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/70 flex items-center justify-center shrink-0">
                    <CategoryIcon iconKey={category.iconKey} />
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-200">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center justify-between gap-3">
                      <span>{skill}</span>
                      <span className="h-px flex-1 bg-slate-800/80" aria-hidden="true" />
                      <span className="text-[11px] font-mono text-cyan-400/90">Applied</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
