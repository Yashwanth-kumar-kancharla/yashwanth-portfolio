import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import TiltCard from './TiltCard';
import { projects } from '../data/portfolioData';

export default function Projects({ horizontalIndex = 1 }) {
  const [activeProject, setActiveProject] = useState(null);
  const flagship = projects.filter((p) => p.featured).slice(0, 2);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="section-pad projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <span className="eyebrow">03 / SELECTED WORK</span>
            <h2 className="section-heading" id="projects-heading" data-text-rise>
              Featured Projects
            </h2>
          </div>
          <p className="section-sub" data-text-rise>
            From full-stack culinary interfaces to IoT subsidence detection hardware and applied
            machine learning experiments.
          </p>
        </div>

        {/* Part A: Pinned Card-Over-Card Flagship Stack */}
        <div className="flagship-stack-label">
          <span>PINNED SHOWCASE // SCROLL TO STACK</span>
          <span style={{ color: 'var(--accent)' }}>02 FLAGSHIPS</span>
        </div>

        <div className="flagship-stack">
          {flagship.map((project, idx) => (
            <article
              key={project.id}
              className={`flagship-card flagship-card-${idx + 1}`}
            >
              <div className="flagship-media">
                <img src={project.image} alt={project.title} loading="eager" />
                <span className="flagship-status-pill">{project.status}</span>
              </div>

              <div className="flagship-body">
                <div>
                  <div className="flagship-meta">
                    <span>{project.category}</span>
                    <span>
                      {project.index} / {project.year}
                    </span>
                  </div>
                  <h3 className="flagship-title">{project.title}</h3>
                  <p className="flagship-desc">{project.description}</p>
                  <ul className="flagship-highlights">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <div className="tech-tags">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flagship-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      id={`flagship-inspect-${project.id}`}
                      onClick={() => setActiveProject(project)}
                    >
                      <span>Inspect Build</span>
                      <ArrowUpRight size={15} />
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                    >
                      <GithubIcon size={15} />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part B: Pinned Horizontal Scrolling Gallery */}
      <div className="horizontal-gallery-wrapper">
        <div className="container">
          <div className="horizontal-gallery-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Layers size={16} color="var(--accent)" />
              <span className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: 'var(--text-secondary)' }}>
                PROJECT ARCHIVE // HORIZONTAL TRACK
              </span>
            </div>

            <div className="horizontal-progress-rail" aria-hidden="true">
              <div className="horizontal-progress-fill" />
            </div>

            <span className="horizontal-counter">
              {String(horizontalIndex).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="horizontal-track">
            {projects.map((project, idx) => (
              <TiltCard
                key={`h-${project.id}`}
                className="h-project-card"
                maxTilt={5}
                spotColor={idx % 2 === 0 ? 'rgba(197, 255, 74, 0.14)' : 'rgba(56, 242, 255, 0.14)'}
                role="button"
                tabIndex={0}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
              >
                <div className="h-project-media">
                  <img src={project.image} alt={project.title} loading="eager" />
                  <span className="h-project-index">{project.index}</span>
                </div>

                <div className="h-project-content">
                  <span className="h-project-cat">{project.category}</span>
                  <h3 className="h-project-title">{project.title}</h3>
                  <p className="h-project-desc">{project.description}</p>

                  <div className="tech-tags">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="h-project-footer">
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {project.status} · {project.year}
                    </span>
                    <span className="text-action-btn">
                      <span>Details</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-media">
                <img src={activeProject.image} alt={activeProject.title} />
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close project details"
                  onClick={() => setActiveProject(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="modal-body">
                <div className="flagship-meta">
                  <span>{activeProject.category}</span>
                  <span>
                    {activeProject.status} · {activeProject.year}
                  </span>
                </div>
                <h3 className="flagship-title" style={{ marginTop: 0 }}>
                  {activeProject.title}
                </h3>
                <p className="flagship-desc" style={{ marginTop: 0 }}>
                  {activeProject.description}
                </p>
                <ul className="flagship-highlights" style={{ marginTop: 0 }}>
                  {activeProject.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
                <div className="tech-tags">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flagship-actions">
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <GithubIcon size={15} />
                    <span>View on GitHub</span>
                  </a>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setActiveProject(null)}
                  >
                    <span>Close</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
