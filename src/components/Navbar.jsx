import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar-inner">
          <a
            href="#hero"
            className="nav-brand"
            id="nav-brand-link"
            onClick={(e) => handleLinkClick(e, 'hero')}
          >
            <span className="nav-brand-badge">{profile.initials}</span>
            <span>{profile.fullName}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    id={`nav-link-${link.id}`}
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                  >
                    <span className="nav-link-idx">{link.index}</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href={profile.resumeUrl}
              download="Yashwanth_Kumar_Resume.pdf"
              id="nav-resume-btn"
              className="nav-resume"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="nav-menu-toggle"
              id="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              className="mobile-drawer-close"
              id="mobile-menu-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} />
            </button>

            <ul className="mobile-drawer-links">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.4 }}
                >
                  <a
                    href={`#${link.id}`}
                    className="mobile-drawer-link"
                    onClick={(e) => handleLinkClick(e, link.id)}
                  >
                    <span className="mono" style={{ fontSize: '0.85rem', color: 'var(--accent)' }}>
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div style={{ marginTop: '2.5rem' }}>
              <a
                href={profile.resumeUrl}
                download="Yashwanth_Kumar_Resume.pdf"
                className="btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
