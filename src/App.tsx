import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Footer } from './components/Footer';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ResearchSection } from './components/ResearchSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { PROFILE, type ProjectItem } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setEmailCopied(true);
      setToastMessage(`Copied ${PROFILE.links.email} to clipboard`);
    } catch {
      setToastMessage(`Email: ${PROFILE.links.email}`);
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-[#09090B] text-zinc-100">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[120px]"
      />

      <Navbar />

      <main className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <HeroBento
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
        <ProjectsGrid onSelectProject={setSelectedProject} />
        <ResearchSection />
        <SkillsMatrix />
        <Footer
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-[#111113]/95 px-4 py-2.5 font-mono text-xs text-emerald-200 shadow-2xl backdrop-blur-xl"
          >
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
