import React, { useEffect, useState } from 'react';
import { NAV_ITEMS, type ProjectCaseStudy } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { EducationSection } from './components/EducationSection';
import { SkillsBubbleSection } from './components/SkillsBubbleSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { SelectedWorkGallery } from './components/SelectedWorkGallery';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsAndCertificationsSection } from './components/AchievementsAndCertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import {
  EditorialCurtain,
  EditorialMarquee,
  SubtleCursorGlow,
} from './components/MotionPrimitives';

interface ErrorBoundaryState {
  hasError: boolean;
}

class PortfolioErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080D25] text-[#F7F4ED] flex flex-col items-center justify-center p-8 text-center">
          <h1 className="font-editorial text-4xl">Shalini H — Portfolio</h1>
          <p className="mt-3 text-sm text-[#DCEBFA]/75 max-w-md">
            Something interrupted the display. Refresh the page to restore the full interactive portfolio.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <PortfolioErrorBoundary>
      <div className="relative min-h-screen bg-[#080D25] text-[#F7F4ED]">
        <EditorialCurtain />
        <SubtleCursorGlow />
        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection onSelectProject={setSelectedProject} />

          <EditorialMarquee
            theme="dark"
            items={[
              'Agentic AI Systems',
              'Retrieval-Augmented Generation',
              'Natural Language Processing',
              'Interactive 3D Data Platforms',
              'Full-Stack Software Engineering',
            ]}
          />

          <AboutSection />
          <StatsSection />
          <EducationSection />
          <SkillsBubbleSection />
          <FeaturedProjectsSection onSelectProject={setSelectedProject} />
          <SelectedWorkGallery onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <AchievementsAndCertificationsSection />
        </main>

        <ContactSection />

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </PortfolioErrorBoundary>
  );
}
