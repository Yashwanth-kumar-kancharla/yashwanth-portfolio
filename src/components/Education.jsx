import TiltCard from './TiltCard';
import { journeyTimeline } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-pad" aria-labelledby="education-heading">
      <div className="container">
        <div className="timeline-header">
          <span className="eyebrow">04 / TRAJECTORY</span>
          <h2 className="section-heading" id="education-heading" data-text-rise>
            My Journey
          </h2>
          <p className="section-sub" data-text-rise>
            A roadmap from first-year BTech foundations to production-ready engineering and IoT
            innovation.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-rail-fill" />
          </div>

          <div className="timeline-items">
            {journeyTimeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div key={item.year} className="timeline-row">
                  <div className="timeline-node-col" aria-hidden="true">
                    <span className="timeline-node" />
                  </div>

                  <div
                    className={
                      isLeft ? 'timeline-card-slot--left' : 'timeline-card-slot--right'
                    }
                  >
                    <TiltCard
                      className="timeline-card"
                      maxTilt={5}
                      spotColor={
                        idx % 2 === 0
                          ? 'rgba(197, 255, 74, 0.14)'
                          : 'rgba(56, 242, 255, 0.14)'
                      }
                    >
                      <span className="timeline-year">{item.year}</span>
                      <span className="timeline-subtitle">{item.subtitle}</span>
                      <h3 className="timeline-title">{item.title}</h3>
                      <p className="timeline-desc">{item.description}</p>
                      <div className="tech-tags" style={{ marginTop: '0.4rem' }}>
                        {item.tags.map((tag) => (
                          <span key={tag} className="tech-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
