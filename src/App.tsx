/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PORTFOLIO_PROFILE } from './data/portfolioData';
import type { DetailedProject } from './data/projectsData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<DetailedProject | null>(null);

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <AchievementsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-800/80 py-8 bg-[#040610]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · Industrial Management &amp; Data Science
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PORTFOLIO_PROFILE.kaggleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              Kaggle
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="hover:text-cyan-300 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
