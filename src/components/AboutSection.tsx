import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono text-cyan-400">01. About Me</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Analytical mindset grounded in engineering &amp; AI.
            </h2>
          </div>

          <div className="lg:col-span-8 glass-panel rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-4 text-sm md:text-base text-slate-300 leading-relaxed">
              <p>{ABOUT_CONTENT.summary}</p>
              <p>{ABOUT_CONTENT.focus}</p>
            </div>

            <div className="pt-5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-xs font-mono text-slate-400">{item.label}</p>
                  <p className="text-sm font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
