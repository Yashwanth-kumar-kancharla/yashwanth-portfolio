import { Award, Cpu, Trophy, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';
import { achievements } from '../data/portfolioData';

const badgeIcons = {
  CERTIFICATION: Award,
  WORKSHOP: Cpu,
  HACKATHON: Trophy,
  ACHIEVEMENT: Sparkles,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad" aria-labelledby="achievements-heading">
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <span className="eyebrow">05 / MILESTONES</span>
          <h2 className="section-heading" id="achievements-heading" data-text-rise>
            Achievements &amp; Certifications
          </h2>
          <p className="section-sub" data-text-rise>
            Technical workshops, prototype pitches, and certifications—organized in one place and
            ready to update with verified credentials.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item, idx) => {
            const Icon = badgeIcons[item.type] || Award;
            return (
              <TiltCard
                key={item.id}
                className="achievement-card"
                maxTilt={6}
                spotColor={
                  idx % 2 === 0
                    ? 'rgba(197, 255, 74, 0.14)'
                    : 'rgba(56, 242, 255, 0.14)'
                }
              >
                <div className="achievement-top">
                  <span className="achievement-type">{item.type}</span>
                  <span className="achievement-year">{item.year}</span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <span className="achievement-issuer">{item.issuer}</span>
                <p className="achievement-desc">{item.description}</p>

                <div className="achievement-bottom">
                  <span>{item.metric}</span>
                  <Icon
                    size={18}
                    color={idx % 2 === 0 ? 'var(--accent)' : 'var(--cyan)'}
                    aria-hidden="true"
                  />
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
