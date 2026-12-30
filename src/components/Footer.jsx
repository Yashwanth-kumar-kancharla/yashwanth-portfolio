import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.fullName} — Built with React, GSAP &amp; Lenis.
        </span>

        <button
          type="button"
          className="back-to-top"
          id="back-to-top-btn"
          onClick={onBackToTop}
        >
          <span>Back to Top</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
