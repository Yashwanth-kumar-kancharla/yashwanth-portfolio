import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="contact-glow-bg" aria-hidden="true" />
      <div className="container">
        <div className="contact-panel">
          <span className="eyebrow">06 / CONTACT</span>

          <h2 className="contact-headline" id="contact-heading" data-text-rise>
            Have an idea?
            <br />
            Let&apos;s build something{' '}
            <span className="contact-headline-accent">amazing.</span>
          </h2>

          <p className="section-sub" data-text-rise>
            Open to internships, freelance web experiences, IoT prototyping collaborations, and
            hackathon teams. Reach out directly—let&apos;s turn your next concept into working code.
          </p>

          <div className="contact-email-row" data-text-rise>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <Mail size={18} color="var(--accent)" />
              <a href={`mailto:${profile.email}`} className="contact-email-link" id="contact-email-link">
                {profile.email}
              </a>
            </div>

            <button
              type="button"
              className="copy-btn"
              id="copy-email-btn"
              onClick={handleCopy}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact-actions-row" data-text-rise>
            <a href={`mailto:${profile.email}`} className="btn-primary" id="lets-connect-btn">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              id="contact-github-link"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              id="contact-linkedin-link"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.resumeUrl}
              download="Yashwanth_Kumar_Resume.pdf"
              className="social-pill"
              id="contact-resume-link"
            >
              <Download size={16} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
