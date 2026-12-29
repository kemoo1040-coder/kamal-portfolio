import { useCallback, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CreatorSection } from './components/CreatorSection';
import { CvModal } from './components/CvModal';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { WorkSection } from './components/WorkSection';
import { PROJECTS, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      setSelectedProject((current) => {
        if (!current) return null;
        const idx = PROJECTS.findIndex((p) => p.id === current.id);
        if (idx === -1) return current;
        const nextIdx =
          direction === 'next'
            ? (idx + 1) % PROJECTS.length
            : (idx - 1 + PROJECTS.length) % PROJECTS.length;
        return PROJECTS[nextIdx];
      });
    },
    []
  );

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-[#0D0D0F]">
      <Header onOpenCv={() => setCvOpen(true)} />

      <main>
        <Hero onOpenCv={() => setCvOpen(true)} />
        <WorkSection onSelectProject={setSelectedProject} />
        <CreatorSection />
        <ExpertiseSection onOpenCv={() => setCvOpen(true)} />
      </main>

      <ContactFooter onOpenCv={() => setCvOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
