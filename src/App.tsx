import React from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './lib/smoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatisticsSection } from './components/StatisticsSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GlobalClientsSection } from './components/GlobalClientsSection';
import { ContactCtaBanner } from './components/ContactCtaBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090910] text-[#F6F4FA] flex flex-col">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gradient-to-r focus:from-[#ffa31a] focus:via-[#ff4f6e] focus:to-[#ff3d86] focus:text-[#17110a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>

        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <StatisticsSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <GlobalClientsSection />
          <ContactCtaBanner />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
