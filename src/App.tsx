import { useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from './data/portfolioData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const visibleProjects =
    activeCategory === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-indigo-600 selection:text-white">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main className="no-print">
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectShowcase
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      <CaseStudyModal
        project={selectedProject}
        projects={visibleProjects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
