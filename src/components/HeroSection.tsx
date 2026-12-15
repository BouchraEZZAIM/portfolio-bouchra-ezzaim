import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ExternalLink, User } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const showPortraitImage = Boolean(PORTFOLIO_PROFILE.portraitUrl) && !imgError;

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/80 hero-grid-bg">
      {/* Subtle Ambient Glow + Animated SVG Data Visualization Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl" />
        <div className="absolute top-12 right-1/5 w-96 h-96 rounded-full bg-cyan-500/12 blur-3xl" />
        <svg
          viewBox="0 0 1440 420"
          className="absolute bottom-0 left-0 w-full h-72 opacity-30"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0 320 C 240 240, 420 360, 680 260 C 920 170, 1180 290, 1440 190"
            fill="none"
            stroke="url(#heroWave1)"
            strokeWidth="1.5"
            initial={{ pathLength: 0.2, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          <motion.path
            d="M0 350 C 280 290, 520 210, 780 300 C 1060 390, 1260 220, 1440 250"
            fill="none"
            stroke="url(#heroWave2)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            initial={{ pathLength: 0.2, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.6, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="heroWave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="heroWave2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 pt-14 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Identity, Headline, Intro, CTAs */}
          <motion.div
            className="lg:col-span-8 flex flex-col justify-between space-y-8"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="space-y-5">
              <p className="text-xs font-mono text-cyan-300 tracking-wide">
                {PORTFOLIO_PROFILE.title}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.85rem)', textWrap: 'balance' }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {PORTFOLIO_PROFILE.heroIntro}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:brightness-110 rounded-lg transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore My Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-slate-400">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.kaggleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Kaggle</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Compact Portrait Card */}
          <motion.div
            className="lg:col-span-4 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full max-w-[270px] glass-panel rounded-2xl p-5 flex flex-col items-center text-center space-y-4">
              {showPortraitImage ? (
                <div className="relative w-40 h-44 overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900 shadow-lg">
                  <img
                    src={PORTFOLIO_PROFILE.portraitUrl}
                    alt="Bouchra Ezzaim portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090E1E]/70 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="w-40 h-44 rounded-xl border border-slate-700/70 bg-gradient-to-br from-[#0D152C] via-[#0B1124] to-[#13112B] flex items-center justify-center">
                  <User className="w-10 h-10 text-cyan-300" />
                </div>
              )}

              <div className="w-full pt-3 border-t border-slate-800/80 space-y-1">
                <p className="font-display text-sm font-semibold text-white">
                  {PORTFOLIO_PROFILE.name}
                </p>
                <p className="text-[11px] font-mono text-cyan-300">
                  EMINES – UM6P · Data &amp; AI
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
