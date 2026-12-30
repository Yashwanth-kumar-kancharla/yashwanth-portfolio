import { Code2, Layers, Cpu } from 'lucide-react';
import TiltCard from './TiltCard';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  programming: Code2,
  development: Layers,
  other: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <span className="eyebrow">02 / ARSENAL</span>
            <h2 className="section-heading" id="skills-heading" data-text-rise>
              Skills &amp; Stack
            </h2>
          </div>
          <p className="section-sub" data-text-rise>
            Technologies I actively build with—focused on clean code, responsive interfaces, and
            connected hardware prototypes rather than arbitrary skill percentages.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.id] || Code2;
            const isCyan = cat.accent === 'cyan';

            return (
              <TiltCard
                key={cat.id}
                className="skill-cat-card"
                maxTilt={6}
                spotColor={isCyan ? 'rgba(56, 242, 255, 0.16)' : 'rgba(197, 255, 74, 0.15)'}
              >
                <div className="skill-cat-head">
                  <div>
                    <div className="skill-cat-code">{cat.code}</div>
                    <h3 className="skill-cat-title">{cat.title}</h3>
                  </div>
                  <div className={`skill-cat-icon ${isCyan ? 'skill-cat-icon--cyan' : ''}`}>
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                </div>

                <p className="skill-cat-summary">{cat.summary}</p>

                <div className="skill-list">
                  {cat.items.map((item) => (
                    <div key={item.name} className="skill-item">
                      <div className="skill-item-top">
                        <span className="skill-item-name">{item.name}</span>
                        <span
                          className={`skill-item-badge ${isCyan ? 'skill-item-badge--cyan' : ''}`}
                        >
                          {item.levelLabel}
                        </span>
                      </div>
                      <span className="skill-item-tag">{item.tag}</span>
                      <div className="skill-track" aria-hidden="true">
                        <div
                          className={`skill-track-line ${isCyan ? 'skill-track-line--cyan' : ''}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
