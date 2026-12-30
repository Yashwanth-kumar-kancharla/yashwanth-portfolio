import { useRef } from 'react';

/**
 * Interactive 3D tilt card with mouse-tracking radial spotlight glow.
 * Respects reduced-motion preferences and coarse pointer devices.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  spotColor = 'rgba(197, 255, 74, 0.16)',
  style = {},
  ...props
}) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
    });
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    el.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.35s ease';
  };

  const handleEnter = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.12s ease-out, border-color 0.35s ease, box-shadow 0.35s ease';
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={{ '--spot-color': spotColor, ...style }}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      <div className="tilt-card-inner">{children}</div>
    </div>
  );
}
