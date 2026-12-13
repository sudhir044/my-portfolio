import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { Footer } from './components/layout/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: containerRef.current, threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main ref={containerRef} className="snap-container">
        <HeroSection onExplore={() => scrollToSection('projects')} />

        {/* Placeholder for ProjectsSection */}
        <section id="projects" className="snap-slide bg-zinc-950 flex items-center justify-center">
          <h2 className="text-4xl font-bold tracking-tight">PROJECTS SECTION</h2>
        </section>

        {/* Placeholder for ExperienceSection */}
        <section id="experience" className="snap-slide bg-white text-zinc-950 flex items-center justify-center">
          <h2 className="text-4xl font-bold tracking-tight">EXPERIENCE SECTION</h2>
        </section>

        {/* ContactSection with pinned Footer */}
        <section id="contact" className="snap-slide bg-zinc-950 flex flex-col justify-between pt-24">
          <div className="flex-1 flex items-center justify-center">
            <h2 className="text-4xl font-bold tracking-tight">CONTACT SECTION</h2>
          </div>
          <Footer />
        </section>
      </main>
    </div>
  );
}

export default App;