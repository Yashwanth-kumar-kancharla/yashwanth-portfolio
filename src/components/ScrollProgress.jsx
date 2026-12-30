export default function ScrollProgress({ progress = 0, activeSection = 'HERO' }) {
  const padded = String(progress).padStart(3, '0');

  return (
    <>
      <div className="scroll-progress-wrap" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>
      <div className={`scroll-hud ${progress >= 98 ? 'is-bottom' : ''}`} aria-hidden="true">
        <span className="scroll-hud-dot" />
        <span>{activeSection.toUpperCase()}</span>
        <span className="scroll-hud-pct">{padded}%</span>
      </div>
    </>
  );
}
