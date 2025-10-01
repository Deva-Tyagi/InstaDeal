'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Target, Quote } from 'lucide-react';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Vision = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Create master timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Set initial states
      gsap.set(titleRef.current, {
        y: 20,
        opacity: 0
      });

      gsap.set(subtitleRef.current, {
        y: 20,
        opacity: 0
      });

      gsap.set(contentRef.current, {
        y: 20,
        opacity: 0
      });

      // Animate elements
      tl.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      })
      
      .to(subtitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")

      .to(contentRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="vision" ref={sectionRef} className="relative py-16 bg-white text-gray-800" aria-label="Vision and Mission Section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            ref={titleRef}
            className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4"
          >
            Vision & Mission
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Committed to excellence and innovation in real estate
          </p>
        </div>

        {/* Content Area */}
        <div ref={contentRef} className="max-w-4xl mx-auto space-y-12">
          {/* Vision Section */}
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading real estate partner in Noida and Delhi, known for integrity, exceptional customer service, and community focus. We aim for continuous improvement, treating every client like family with dedication and reliability.
              </p>
            </div>
          </div>

          {/* Mission Section */}
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h3>
              <p className="text-gray-600">
                To provide top-tier real estate services for residential and commercial properties, offering accurate information, expert analysis, and personalized advice tailored to your goals and budget.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;