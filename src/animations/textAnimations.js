import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates hero characters letter-by-letter on initial load.
 */
export function runHeroTextEntrance(scope) {
  const chars = scope.querySelectorAll('.hero-char');
  const fadeItems = scope.querySelectorAll('.hero-fade');

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  tl.fromTo(
    chars,
    {
      yPercent: 118,
      opacity: 0,
      rotateX: -48,
    },
    {
      yPercent: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.95,
      stagger: 0.032,
    },
    0.15
  ).fromTo(
    fadeItems,
    {
      y: 28,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.09,
    },
    0.45
  );

  return tl;
}

/**
 * Scrubbed word-by-word highlight reveal for editorial copy sections.
 */
export function runWordReveal(container) {
  if (!container) return;
  const words = container.querySelectorAll('.reveal-word');
  if (!words.length) return;

  gsap.fromTo(
    words,
    { color: 'rgba(255, 255, 255, 0.16)' },
    {
      color: 'rgba(255, 255, 255, 1)',
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        end: 'bottom 45%',
        scrub: 0.65,
      },
    }
  );
}

/**
 * Smooth entrance for large section headings triggered by scroll.
 */
export function runSectionHeadings(root) {
  const headings = root.querySelectorAll('[data-text-rise]');
  headings.forEach((el) => {
    gsap.fromTo(
      el,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}
