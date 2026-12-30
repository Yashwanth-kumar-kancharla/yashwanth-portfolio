import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { runHeroTextEntrance, runSectionHeadings, runWordReveal } from './textAnimations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Master ScrollTrigger choreography controller.
 * Safely scoped with gsap.context and honors prefers-reduced-motion.
 */
export function initPortfolioScrollAnimations({
  rootEl,
  onProgress,
  onHorizontalIndex,
}) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    if (onProgress) onProgress(0);
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Global Scroll Progress Bar + numeric telemetry
    const bar = rootEl.querySelector('.scroll-progress-bar');
    ScrollTrigger.create({
      trigger: rootEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (bar) {
          gsap.set(bar, { scaleX: self.progress });
        }
        if (onProgress) {
          onProgress(Math.round(self.progress * 100));
        }
      },
    });

    // 2. Smooth background color shifts across sections
    const bgShifts = [
      { sel: '#hero', color: '#0A0A0A' },
      { sel: '#about', color: '#0D100F' },
      { sel: '#skills', color: '#0A0C0F' },
      { sel: '#projects', color: '#09090B' },
      { sel: '#education', color: '#0B0F0E' },
      { sel: '#achievements', color: '#0A0B0F' },
      { sel: '#contact', color: '#080C0A' },
    ];

    bgShifts.forEach(({ sel, color }) => {
      const target = rootEl.querySelector(sel);
      if (!target) return;
      ScrollTrigger.create({
        trigger: target,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => gsap.to(document.body, { backgroundColor: color, duration: 0.9, ease: 'power2.out' }),
        onEnterBack: () => gsap.to(document.body, { backgroundColor: color, duration: 0.9, ease: 'power2.out' }),
      });
    });

    // 3. Ambient orb parallax drift
    gsap.to('.ambient-orb-lime', {
      yPercent: 55,
      xPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: rootEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
      },
    });
    gsap.to('.ambient-orb-cyan', {
      yPercent: -35,
      xPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: rootEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
      },
    });

    // 4. Hero entrance & orbital parallax
    const heroEl = rootEl.querySelector('#hero');
    if (heroEl) {
      runHeroTextEntrance(heroEl);

      gsap.to('.hero-ring-1', {
        rotation: 90,
        scale: 1.18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      gsap.to('.hero-ring-2', {
        rotation: -60,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
      gsap.to('.hero-content', {
        yPercent: -14,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }

    // 5. About word reveal & portrait image mask slide
    const aboutHeadline = rootEl.querySelector('.about-reveal-headline');
    runWordReveal(aboutHeadline);

    const portraitFrame = rootEl.querySelector('.about-portrait-frame');
    if (portraitFrame) {
      gsap.fromTo(
        portraitFrame,
        {
          clipPath: 'inset(100% 0% 0% 0% round 24px)',
          x: -36,
          opacity: 0,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          x: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: portraitFrame,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const portraitImg = portraitFrame.querySelector('img');
      if (portraitImg) {
        gsap.fromTo(
          portraitImg,
          { scale: 1.16, yPercent: -4 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: portraitFrame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
    }

    gsap.fromTo(
      '.about-stagger',
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-paragraphs',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // 6. Skills stagger + progressive accent bar draws
    const skillCards = rootEl.querySelectorAll('.skill-cat-card');
    if (skillCards.length) {
      gsap.fromTo(
        skillCards,
        { y: 48, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    rootEl.querySelectorAll('.skill-track-line').forEach((line, idx) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          delay: (idx % 4) * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // 7. Pinned card-over-card effect for flagship stack (desktop)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const card1 = rootEl.querySelector('.flagship-card-1');
      const card2 = rootEl.querySelector('.flagship-card-2');
      if (card1 && card2) {
        gsap.to(card1, {
          scale: 0.93,
          opacity: 0.52,
          filter: 'brightness(0.65)',
          ease: 'none',
          scrollTrigger: {
            trigger: card2,
            start: 'top 78%',
            end: 'top 18%',
            scrub: true,
          },
        });
      }

      // 8. Horizontal scrolling project gallery
      const wrapper = rootEl.querySelector('.horizontal-gallery-wrapper');
      const track = rootEl.querySelector('.horizontal-track');
      const hFill = rootEl.querySelector('.horizontal-progress-fill');

      if (wrapper && track) {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 48);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 14%',
            end: () => `+=${getScrollDistance() * 1.12}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (hFill) {
                gsap.set(hFill, { scaleX: Math.max(0.2, self.progress) });
              }
              if (onHorizontalIndex) {
                const count = track.children.length;
                const idx = Math.min(count, Math.max(1, Math.round(self.progress * (count - 1)) + 1));
                onHorizontalIndex(idx);
              }
            },
          },
        });

        // Subtle image zoom inside horizontal cards
        track.querySelectorAll('.h-project-media img').forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      }
    });

    // 9. Education Timeline self-drawing rail & glowing nodes
    const timeline = rootEl.querySelector('.timeline-container');
    const railFill = rootEl.querySelector('.timeline-rail-fill');
    if (timeline && railFill) {
      gsap.fromTo(
        railFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 68%',
            end: 'bottom 60%',
            scrub: 0.7,
          },
        }
      );

      timeline.querySelectorAll('.timeline-row').forEach((row, index) => {
        const card = row.querySelector('.timeline-card');
        ScrollTrigger.create({
          trigger: row,
          start: 'top 68%',
          end: 'bottom 30%',
          toggleClass: { targets: row, className: 'is-active' },
        });

        if (card) {
          gsap.fromTo(
            card,
            {
              x: index % 2 === 0 ? -36 : 36,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }

    // 10. Achievements staggered reveal
    const achCards = rootEl.querySelectorAll('.achievement-card');
    if (achCards.length) {
      gsap.fromTo(
        achCards,
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.achievements-grid',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // 11. Contact background gradient shift
    const contactGlow = rootEl.querySelector('.contact-glow-bg');
    if (contactGlow) {
      gsap.fromTo(
        contactGlow,
        { scale: 0.78, opacity: 0.2 },
        {
          scale: 1.12,
          opacity: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 85%',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        }
      );
    }

    // 12. General section headings
    runSectionHeadings(rootEl);

    // Refresh after fonts & layout settle
    ScrollTrigger.refresh();
  }, rootEl);

  return () => {
    ctx.revert();
  };
}
