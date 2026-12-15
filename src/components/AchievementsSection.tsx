import { ArrowUpRight, Award } from 'lucide-react';
import { COMPETITIONS_LIST } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-cyan-400">06. Competitions &amp; Achievements</p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
            Competitions &amp; Podium Finishes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPETITIONS_LIST.map((item) => (
            <article
              key={item.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 md:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-cyan-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>{item.type} · {item.rankOrBadge}</span>
                  </span>
                  <span className="text-slate-400 tabular-nums">{item.date}</span>
                </div>

                <h3 className="font-display text-lg md:text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs font-mono text-purple-300">{item.issuerOrEvent}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>

              {item.url && item.linkLabel && (
                <div className="pt-4 border-t border-slate-800/80">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
