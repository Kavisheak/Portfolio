import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';
import GeometricBackground from './Hero/GeometricBackground';
import HeroIntroduction from './Hero/HeroIntroduction';
import ProfilePortrait from './Hero/ProfilePortrait';
import ScrollIndicator from './Hero/ScrollIndicator';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef(null);
  const bgLayerRef = useRef(null);
  const portraitLayerRef = useRef(null);

  // Subtle mouse parallax on background geometry & portrait
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const onMouseMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx;
      targetY = ny;
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.06;
      currY += (targetY - currY) * 0.06;

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${(-currX * 16).toFixed(2)}px, ${(-currY * 12).toFixed(2)}px, 0)`;
      }
      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `translate3d(${(currX * 14).toFixed(2)}px, ${(currY * 8).toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    heroEl.addEventListener('mousemove', onMouseMove);
    heroEl.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('mousemove', onMouseMove);
      heroEl.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Opening timeline (runs once on initial mount) + 3-stage ScrollTrigger choreography
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const ctx = gsap.context(() => {
      // 1. Opening Animation Timeline (0.0s -> 4.8s, plays once)
      const openTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0.0 - 0.5s: Subtle silver light sweep across black background
      openTl
        .fromTo(
          '.ed-hero-light-sweep',
          { xPercent: -110, opacity: 0.9 },
          { xPercent: 120, opacity: 0, duration: 0.9, ease: 'power2.inOut' },
          0
        )
        // 1.0 - 1.5s: Developer profile label and professional badge
        .fromTo(
          '.ed-open-kicker',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.95
        )
        .fromTo(
          '.ed-open-badge',
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5 },
          1.15
        )
        // 1.5 - 2.3s: "Hello, I'm"
        .fromTo(
          '.ed-open-greeting',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          1.45
        )
        // 2.0 - 3.0s: "KAVISHEAK" character-by-character blur-to-sharp reveal
        .fromTo(
          '.ed-name-char',
          { y: 28, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.075,
            duration: 0.55,
          },
          1.95
        )
        // Subtle metallic light sweep across name
        .fromTo(
          '.ed-name-sweep',
          { xPercent: -100, opacity: 0.85 },
          { xPercent: 220, opacity: 0, duration: 0.75, ease: 'power2.inOut' },
          2.75
        )
        // 2.0 - 4.0s: Simultaneous cinematic portrait reveal
        .fromTo(
          '.ed-open-portrait',
          { y: 24, scale: 0.94, opacity: 0, filter: 'blur(10px)' },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.7,
            ease: 'power2.out',
          },
          1.95
        )
        // 3.0 - 3.5s: Professional title
        .fromTo(
          '.ed-open-role',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          2.95
        )
        // 3.5 - 4.2s: Description line by line
        .fromTo(
          '.ed-desc-line',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.5 },
          3.45
        )
        // 4.2 - 4.8s: Action buttons
        .fromTo(
          '.ed-open-actions',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          4.15
        );

      // 2. Scroll-Based Choreography (0 -> 30% -> 65% -> 100%)
      // Hero uses native CSS position: sticky so About physically swipes up over it on both desktop & mobile
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      // Stage 1: 0 - 30%
      scrollTl
        .to(
          '.ed-hero-intro',
          { y: -32, ease: 'none', duration: 0.3 },
          0
        )
        .to(
          '.ed-faint-word',
          { y: -14, ease: 'none', duration: 0.3 },
          0
        )
        .to(
          '.ed-portrait-float',
          { scale: 0.95, y: -16, ease: 'none', duration: 0.3 },
          0
        )
        // Stage 2: 30 - 65%
        .to(
          '.ed-hero-intro',
          { y: -74, opacity: 0.58, ease: 'none', duration: 0.35 },
          0.3
        )
        .to(
          '.ed-portrait-float',
          { scale: 0.9, y: -42, opacity: 0.65, ease: 'none', duration: 0.35 },
          0.3
        )
        .to(
          '.ed-charcoal-slab--1, .ed-charcoal-slab--2',
          { y: -30, ease: 'none', duration: 0.35 },
          0.3
        )
        // Stage 3: 65 - 100% seamless fade to black into next section
        .to(
          '.ed-hero-layout, .ed-scroll-indicator',
          { opacity: 0, y: -24, ease: 'none', duration: 0.35 },
          0.65
        );
    }, heroEl);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="ed-hero">
      <GeometricBackground bgLayerRef={bgLayerRef} />

      <div className="ed-hero-layout">
        <HeroIntroduction />
        <ProfilePortrait portraitLayerRef={portraitLayerRef} />
      </div>

      <ScrollIndicator />

      <div className="ed-bottom-transition" aria-hidden="true" />
    </section>
  );
}

export default Hero;
