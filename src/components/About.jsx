import { aboutContent, profile } from '../data/portfolioData';

export default function About() {
  const words = aboutContent.headline.split(' ');

  return (
    <section id="about" className="section-pad" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-media-wrap">
            <span className="about-corner-accent" aria-hidden="true" />
            <span className="about-corner-accent-br" aria-hidden="true" />
            <div className="about-portrait-frame">
              <img
                src={profile.portrait}
                alt={`Studio portrait of ${profile.fullName}, developer and IoT enthusiast`}
                loading="lazy"
              />
              <div className="about-portrait-sheen" aria-hidden="true" />
              <div className="about-portrait-caption">
                <span>{profile.fullName}</span>
                <span className="about-portrait-tag">B.Tech IT</span>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <span className="eyebrow" id="about-heading">
              {aboutContent.eyebrow}
            </span>

            <h2 className="about-reveal-headline">
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="reveal-word">
                  {word}
                </span>
              ))}
            </h2>

            <div className="about-paragraphs">
              {aboutContent.paragraphs.map((para, idx) => (
                <p key={idx} className="about-stagger">
                  {para}
                </p>
              ))}
            </div>

            <div className="about-specs about-stagger">
              {aboutContent.specs.map((spec) => (
                <div key={spec.label} className="about-spec">
                  <span className="about-spec-label">{spec.label}</span>
                  <span className="about-spec-val">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
