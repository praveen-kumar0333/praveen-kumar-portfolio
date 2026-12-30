import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { EASE_OUT_EXPO } from '../../utils/animations';
import './Navbar.css';

export default function Navbar({ activeSection, onResumeClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        toggleBtnRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }
    wasOpenRef.current = true;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Zone 1: Brand Initials PK */}
        <a
          href="#home"
          className="navbar__brand"
          aria-label={`${PROFILE.name} — Back to top`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="navbar__logo-mark">{PROFILE.initials}</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    className="navbar__link-indicator"
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Resume Action + Mobile Toggle */}
        <div className="navbar__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm navbar__resume-btn"
            onClick={onResumeClick}
          >
            <FileDown size={15} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            className="navbar__menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="navbar__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              id="mobile-nav-drawer"
              className="navbar__drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            >
              <ul className="navbar__drawer-list">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`navbar__drawer-link ${
                        activeSection === link.id ? 'navbar__drawer-link--active' : ''
                      }`}
                      aria-current={activeSection === link.id ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn--primary navbar__drawer-resume"
                onClick={() => {
                  setMobileOpen(false);
                  onResumeClick();
                }}
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
