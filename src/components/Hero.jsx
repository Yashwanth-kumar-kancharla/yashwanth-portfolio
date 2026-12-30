import { ArrowDownRight, Download } from 'lucide-react';
import { profile } from '../data/portfolioData';

function SplitChars({ text }) {
  return (
    <>
      {text.split('').map((char, idx) => (
        <span key={`${char}-${idx}`} className="hero-char">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

export default function Hero({ onViewWork }) {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      {/* Futuristic orbital geometry & parallax rings */}
      <div className="hero-orbit-stage" aria-hidden="true">
        <div className="hero-ring hero-ring-3" />
        <div className="hero-ring hero-ring-1" />
        <div className="hero-ring hero-ring-2" />
        <div className="hero-scanline" />
      </div>

      <div className="container hero-content">
        <div className="hero-meta-row hero-fade">
          <div className="hero-status">
            <span className="status-dot" />
            <span>{profile.availability}</span>
          </div>
          <span className="mono" style={{ color: 'var(--text-muted)' }}>
            {profile.degree} · {profile.location}
          </span>
        </div>

        <h1 className="hero-title" aria-label={profile.fullName}>
          <span className="hero-title-line">
            <SplitChars text={profile.firstName} />
          </span>
          <span className="hero-title-line hero-title-line--accent">
            <SplitChars text={profile.lastName} />
          </span>
        </h1>

        <div className="hero-lower">
          <div className="hero-intro-block">
            <p className="hero-greeting hero-fade">{profile.greeting}</p>
            <p className="hero-roles hero-fade">
              <span>{profile.roles[0]}</span>
              <span className="hero-role-sep">|</span>
              <span style={{ color: 'var(--cyan)' }}>{profile.roles[1]}</span>
            </p>
            <p className="hero-tagline hero-fade">{profile.tagline}</p>
          </div>

          <div className="hero-cta-group hero-fade">
            <button
              type="button"
              id="hero-view-work-btn"
              className="btn-primary"
              onClick={onViewWork}
            >
              <span>View My Work</span>
              <ArrowDownRight size={17} />
            </button>
            <a
              href={profile.resumeUrl}
              download="Yashwanth_Kumar_Resume.pdf"
              id="hero-resume-btn"
              className="btn-secondary"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator hero-fade" aria-hidden="true">
        <div className="scroll-mouse">
          <span className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
