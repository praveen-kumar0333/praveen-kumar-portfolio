import { ArrowUpRight, Github } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__initials">{PROFILE.initials}</span>
          <span className="footer__name">{PROFILE.name}</span>
          <span className="meta-sep" aria-hidden="true">·</span>
          <span className="footer__role">Game Dev, AI & Full Stack</span>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="footer__link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__right">
          {PROFILE.social.github && (
            <a
              href={PROFILE.social.github}
              className="btn btn--ghost btn--sm footer__github-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub Profile</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          <p className="footer__copy">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
