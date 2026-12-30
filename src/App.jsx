import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS, PROFILE } from './data/portfolioData';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import SectionDivider from './components/SectionDivider/SectionDivider';
import About from './components/About/About';
import GamesShowcase from './components/GamesShowcase/GamesShowcase';
import SoftwareProjects from './components/SoftwareProjects/SoftwareProjects';
import Skills from './components/Skills/Skills';
import Achievements from './components/Achievements/Achievements';
import Resume from './components/Resume/Resume';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop/BackToTop';
import NoticeToast from './components/NoticeToast/NoticeToast';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  /* Scrollspy active navigation tracking */
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleResumeClick = () => {
    if (PROFILE.resume.isConfigured && PROFILE.resume.filePath) {
      const link = document.createElement('a');
      link.href = PROFILE.resume.filePath;
      link.download = PROFILE.resume.fileName || 'Praveen_Kumar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Starting resume PDF download...');
      return;
    }
    showToast(PROFILE.resume.note);
  };

  const handlePlaceholderAction = (label, itemTitle) => {
    showToast(
      `${label} for "${itemTitle}" is not configured yet. Add the real URL in src/data/portfolioData.js.`
    );
  };

  const handleSocialPlaceholder = (platform) => {
    showToast(
      `Your ${platform} URL is ready to be configured in src/data/portfolioData.js under PROFILE.social.`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--violet" />
        <div className="ambient-orb ambient-orb--cyan" />
      </div>

      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onResumeClick={handleResumeClick} />

        <main id="main-content" tabIndex={-1}>
          <Hero onSocialPlaceholder={handleSocialPlaceholder} />
          <SectionDivider />
          <About />
          <GamesShowcase onPlaceholderAction={handlePlaceholderAction} />
          <SoftwareProjects onPlaceholderAction={handlePlaceholderAction} />
          <Skills />
          <Achievements />
          <Resume onResumeClick={handleResumeClick} />
          <Contact
            onSocialPlaceholder={handleSocialPlaceholder}
            onNotify={showToast}
          />
        </main>

        <Footer />
        <BackToTop />
        <NoticeToast message={toastMessage} onDismiss={() => setToastMessage('')} />
      </div>
    </MotionConfig>
  );
}
