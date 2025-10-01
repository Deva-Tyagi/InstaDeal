'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Handshake, Building, TrendingUp, Users, Award } from 'lucide-react';
import ats from '@/../public/ats.webp';
import bhutani from '@/../public/bhutani.webp';
import godrej from '@/../public/godrej.webp';
import dlf from '@/../public/dlf.webp';
import tataValue from '@/../public/tataValue.webp';
import eldeco from '@/../public/eldeco.webp';
import ace from '@/../public/ace.png';
import eternia from '@/../public/eternia1.webp';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Partners = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const marqueeRef = useRef(null);
  const marqueeInnerRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Create master timeline for initial animations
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

      gsap.set(marqueeRef.current, {
        y: 20,
        opacity: 0
      });

      gsap.set(statsRef.current, {
        y: 20,
        opacity: 0
      });

      // Animate title
      tl.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      })
      
      // Animate subtitle
      .to(subtitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")

      // Animate marquee container
      .to(marqueeRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")

      // Animate stats
      .to(statsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3");

      // Start marquee animation after initial animation
      tl.call(() => {
        startMarqueeAnimation();
      });

    }, sectionRef);

    const startMarqueeAnimation = () => {
      if (marqueeInnerRef.current) {
        // Calculate the width of one set of cards
        const cardWidth = 200; // Adjusted for smaller card size
        const totalWidth = cardWidth * partners.length;
        
        // Create infinite loop animation
        gsap.set(marqueeInnerRef.current, { x: 0 });
        gsap.to(marqueeInnerRef.current, {
          x: -totalWidth,
          duration: partners.length * 2,
          ease: "none",
          repeat: -1
        });
      }
    };

    return () => ctx.revert();
  }, []);

  // Sample partner data with your imported images
  const partners = [
    { id: 1, name: 'ACE Group', logo: ace },
    { id: 2, name: 'Godrej Properties', logo: godrej },
    { id: 3, name: 'ATS Infrastructure', logo: ats },
    { id: 4, name: 'Tata Value Homes', logo: tataValue },
    { id: 5, name: 'Bhutani Group', logo: bhutani },
    { id: 6, name: 'DLF', logo: dlf },
    { id: 7, name: 'Eldeco Group', logo: eldeco },
    { id: 8, name: 'Eternia Group', logo: eternia }
  ];

  // Duplicate partners array to create seamless loop
  const duplicatedPartners = [...partners, ...partners];

  const PartnerCard = ({ partner, index }) => {
    const cardRef = useRef(null);

    useEffect(() => {
      const card = cardRef.current;
      if (!card) return;

      // Set initial state for hover elements
      gsap.set(card.querySelector('.partner-logo'), { scale: 1 });
      
      const handleMouseEnter = () => {
        gsap.to(card.querySelector('.partner-logo'), {
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out"
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(card.querySelector('.partner-logo'), {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, [index]);

    return (
      <div
        ref={cardRef}
        className="flex-shrink-0 w-48 mx-2 group"
      >
        <div className="relative bg-white rounded-lg p-4 flex items-center justify-center shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
          <div className="partner-logo w-32 h-12">
            {typeof partner.logo === 'string' ? (
              partner.logo.startsWith('http') ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    console.error(`Failed to load image for ${partner.name}:`, e);
                    e.target.src = 'https://via.placeholder.com/128x48?text=Logo';
                  }}
                />
              ) : (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    console.error(`Failed to load image for ${partner.name}:`, e);
                    e.target.src = 'https://via.placeholder.com/128x48?text=Logo';
                  }}
                />
              )
            ) : (
              <img
                src={partner.logo?.src || partner.logo?.default || partner.logo}
                alt={partner.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  console.error(`Failed to load image for ${partner.name}:`, e);
                  e.target.src = 'https://via.placeholder.com/128x48?text=Logo';
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="partners" ref={sectionRef} className="relative py-16 bg-white text-gray-800" aria-label="Our Partners Section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            ref={titleRef}
            className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4"
          >
            Our Partners
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Collaborating with leading real estate developers to deliver exceptional projects
          </p>
        </div>
      </div>

      {/* Marquee Container - Full Width */}
      <div 
        ref={marqueeRef}
        className="relative w-screen overflow-hidden mb-12 left-1/2 transform -translate-x-1/2"
        style={{ height: '120px' }}
      >
        <div 
          ref={marqueeInnerRef}
          className="flex items-center h-full"
          style={{ width: 'fit-content' }}
        >
          {duplicatedPartners.map((partner, index) => (
            <PartnerCard key={`${partner.id}-${index}`} partner={partner} index={index} />
          ))}
        </div>
      </div>

      {/* Partnership Stats */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mb-3">
              <Building className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl font-semibold text-gray-800 mb-1">8+</div>
            <div className="text-sm text-gray-600">Trusted Partners</div>
          </div>
          <div>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mb-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl font-semibold text-gray-800 mb-1">50+</div>
            <div className="text-sm text-gray-600">Joint Projects</div>
          </div>
          <div>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mb-3">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl font-semibold text-gray-800 mb-1">5000+</div>
            <div className="text-sm text-gray-600">Happy Clients</div>
          </div>
          <div>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mb-3">
              <Award className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-xl font-semibold text-gray-800 mb-1">15+</div>
            <div className="text-sm text-gray-600">Years Together</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;