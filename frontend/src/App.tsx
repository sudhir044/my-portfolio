import { useEffect, useMemo, useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { SideRail, type SlideMeta } from './components/layout/SideRail';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ContactSection } from './sections/ContactSection';
import { fetchProjects } from './services/api';
import { MOCK_EXPERIENCE, MOCK_PROJECTS } from './data/mockData';
import type { Project } from './types/portfolio';

export function App() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [activeSlideId, setActiveSlideId] = useState<string>('hero');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProjects().then(setProjects).catch(console.error);
  }, []);

  const slides: SlideMeta[] = useMemo(
    () => [
      { id: 'hero', label: 'Intro', navGroup: 'hero' },
      { id: 'projects', label: 'Projects Overview', navGroup: 'projects' },
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        label: p.title,
        navGroup: 'projects',
      })),
      { id: 'experience', label: 'Experience', navGroup: 'experience' },
      { id: 'contact', label: 'Contact', navGroup: 'contact' },
    ],
    [projects]
  );

  const scrollToSlide = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlideId(entry.target.id);
          }
        });
      },
      { root: containerRef.current, threshold: 0.55 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [slides]);

  // Keyboard ArrowUp / ArrowDown slide navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      const idx = slides.findIndex((s) => s.id === activeSlideId);
      if (e.key === 'ArrowDown' && idx < slides.length - 1) {
        e.preventDefault();
        scrollToSlide(slides[idx + 1].id);
      } else if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault();
        scrollToSlide(slides[idx - 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlideId, slides]);

  const activeNavGroup =
    slides.find((s) => s.id === activeSlideId)?.navGroup || 'hero';

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Navbar activeSection={activeNavGroup} onNavigate={scrollToSlide} />
      <SideRail
        slides={slides}
        activeSlideId={activeSlideId}
        onSelect={scrollToSlide}
      />

      <main ref={containerRef} className="snap-container">
        <HeroSection onExplore={() => scrollToSlide('projects')} />
        <ProjectsSection projects={projects} />
        <ExperienceSection items={MOCK_EXPERIENCE} />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;