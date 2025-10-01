'use client';
import React, { useEffect, useRef } from 'react';
import { Home, Building2, Key } from 'lucide-react';

const Services = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const animateSection = () => {
      // Animate title
      if (titleRef.current) {
        titleRef.current.style.opacity = '1';
        titleRef.current.style.transform = 'translateY(0)';
      }

      // Animate subtitle
      setTimeout(() => {
        if (subtitleRef.current) {
          subtitleRef.current.style.opacity = '1';
          subtitleRef.current.style.transform = 'translateY(0)';
        }
      }, 200);

      // Animate content
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.style.opacity = '1';
          contentRef.current.style.transform = 'translateY(0)';
        }
      }, 400);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSection();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'Fresh Booking Residential',
      description: 'Discover premium residential properties with modern amenities in prime locations.',
      icon: Home
    },
    {
      title: 'Pre Leased Property Sale/Purchase',
      description: 'Invest in pre-leased commercial and residential properties with assured returns.',
      icon: Building2
    },
    {
      title: 'Residential Resale',
      description: 'Expert guidance for buying and selling residential properties with market insights.',
      icon: Key
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="relative py-16 bg-white text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            ref={titleRef}
            className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s ease-out'
            }}
          >
            Our Services
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s ease-out 0.2s'
            }}
          >
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>

        {/* Services Content */}
        <div ref={contentRef} className="max-w-5xl mx-auto" style={{
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'all 0.6s ease-out 0.4s'
        }}>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center shadow-sm">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom Section */}
          <div className="text-center mt-12">
            <div className="inline-block bg-gray-100 rounded-lg px-6 py-4 shadow-sm">
              <p className="text-gray-600 text-sm">
                Ready to find your perfect property? Connect with our experts today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;