import { lazy, Suspense, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useTheme } from '../hooks/useTheme';
import {
  AboutSection,
  AchievementsSection,
  CareerInterestsSection,
  CodingProfilesSection,
  ContactSection,
  EducationSection,
  HeroSection,
  JourneySection,
  LearningSection,
  ProjectsSection,
  SkillsSection,
} from '../sections';

const ResumeModal = lazy(() => import('../components/ResumeModal'));

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection theme={theme} />
        <AboutSection />
        <JourneySection />
        <SkillsSection />
        <CareerInterestsSection />
        <ProjectsSection />
        <EducationSection />
        <LearningSection />
        <AchievementsSection />
        <CodingProfilesSection />
        <ContactSection />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </Suspense>
    </div>
  );
}
