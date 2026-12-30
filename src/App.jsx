import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';

import { initPortfolioScrollAnimations } from './animations/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [horizontalIndex, setHorizontalIndex] = useState(1);

  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -20, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let onTick = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.18,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      onTick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const cleanupAnimations = initPortfolioScrollAnimations({
      rootEl: rootRef.current,
      onProgress: setScrollPct,
      onHorizontalIndex: setHorizontalIndex,
    });

    // Active section observer for nav bar & HUD telemetry
    const sections = ['hero', 'about', 'skills', 'projects', 'education', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Refresh ScrollTrigger once images finish decoding
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 450);

    return () => {
      clearTimeout(refreshTimer);
      observer.disconnect();
      cleanupAnimations();
      if (onTick) gsap.ticker.remove(onTick);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return (
    <div ref={rootRef}>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb-lime" />
        <div className="ambient-orb ambient-orb-cyan" />
        <div className="ambient-orb ambient-orb-deep" />
      </div>
      <div className="noise-overlay" aria-hidden="true" />

      <CustomCursor />
      <ScrollProgress progress={scrollPct} activeSection={activeSection} />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <Hero onViewWork={() => scrollToSection('projects')} />
        <About />
        <Skills />
        <Projects horizontalIndex={horizontalIndex} />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer onBackToTop={() => scrollToSection('hero')} />
    </div>
  );
}
