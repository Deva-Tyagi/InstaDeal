'use client';
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';

const AboutBanner = () => {
  const bannerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descriptionRef = useRef(null);
  const ctaRef = useRef(null);
  const overlayRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const banner = bannerRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const description = descriptionRef.current;
    const cta = ctaRef.current;
    const overlay = overlayRef.current;

    gsap.set([title, subtitle, description, cta], { opacity: 0, y: 50 });
    gsap.set(overlay, { opacity: 0 });

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(overlay, { opacity: 1, duration: 1.2, ease: "power2.out" })
      .to(title, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8")
      .to(subtitle, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .to(description, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")
      .to(cta, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.2");

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const rate = scrollY * -0.5;
      if (banner) {
        gsap.set(banner, { backgroundPosition: `center ${rate}px` });
      }
    };

    window.addEventListener('scroll', handleScroll);

    const ctaButton = cta?.querySelectorAll('button');
    if (ctaButton) {
      ctaButton.forEach((button) => {
        button.addEventListener('mouseenter', () => {
          gsap.to(button, { scale: 1.05, duration: 0.3, ease: "power2.out" });
        });
        button.addEventListener('mouseleave', () => {
          gsap.to(button, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Base styles that are consistent for SSR
  const baseStyles = {
    backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // Client-only styles that can cause hydration mismatch
  const clientStyles = isMounted ? {
    backgroundAttachment: 'fixed'
  } : {
    backgroundAttachment: 'scroll'
  };

  return (
    <section
      ref={bannerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
      style={{
        ...baseStyles,
        ...clientStyles
      }}
      aria-label="About Banner Section"
    >
      {/* Primary overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-slate-900/70" />
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/50 to-slate-900/70" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div ref={subtitleRef} className="text-sm font-medium tracking-wider uppercase text-blue-500 mb-4">
          About Our Company
        </div>
        <h1 ref={titleRef} className="text-4xl sm:text-5xl lg:text-6xl font-semibold mb-6 leading-tight">
          Building Dreams,
          <br />
          <span className="text-blue-400">
            Creating Homes
          </span>
        </h1>
        <p ref={descriptionRef} className="text-lg sm:text-xl font-normal mb-8 max-w-3xl mx-auto leading-relaxed text-slate-200">
          With over two decades of excellence in real estate, we transform visions into reality. 
          Our commitment to quality, innovation, and client satisfaction has made us the most 
          trusted name in luxury properties.
        </p>
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/about">
            <button className="bg-blue-500 text-white px-6 py-3 rounded-md font-medium text-base transition-all duration-300 hover:bg-blue-600">
              Discover Our Story
            </button>
          </Link>
          <Link href="/projects">
            <button className="border-2 border-slate-300 text-slate-300 hover:bg-blue-500 hover:text-white hover:border-blue-500 px-6 py-3 rounded-md font-medium text-base transition-all duration-300">
              View Our Projects
            </button>
          </Link>
        </div>
      </div>
      
      {/* Scroll indicator - only render after mount */}
      {isMounted && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-300 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      )}
    </section>
  );
};

export default AboutBanner;