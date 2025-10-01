'use client';
import React, { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { gsap } from 'gsap';

const ContactBanner = () => {
  const bannerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const contactCardsRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Set initial states
    gsap.set([titleRef.current, subtitleRef.current], { y: 50, opacity: 0 });
    gsap.set(contactCardsRef.current.children, { y: 30, opacity: 0 });
    gsap.set(overlayRef.current, { opacity: 0.7 });

    // Create timeline
    const tl = gsap.timeline({ delay: 0.2 });

    tl.to(overlayRef.current, { opacity: 0.4, duration: 1, ease: 'power2.out' })
      .to(titleRef.current, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to(subtitleRef.current, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .to(
        contactCardsRef.current.children,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
        },
        '-=0.4'
      );

    // Hover animations for contact cards
    const cards = contactCardsRef.current.children;
    Array.from(cards).forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
      });
    });
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      info: '+91 981 809 4754 ',
      subtitle: 'Mon - Fri, 10AM - 7PM',
    },
    {
      icon: Mail,
      title: 'Email Us',
      info: 'info@instadeal.in',
      subtitle: 'We’ll respond within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      info: 'World Trade Tower Block B',
      subtitle: 'Sector 16, Noida',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      info: 'Mon - Sat: 10AM - 7PM',
      subtitle: 'Sunday: 10AM - 4PM',
    },
  ];

  return (
    <div
      ref={bannerRef}
      className="relative min-h-screen bg-gradient-to-br from-white via-gray-100 to-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent transform -skew-y-12 translate-y-20"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-100 to-transparent transform skew-y-12 -translate-y-20"></div>
      </div>

      {/* Overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-gray-200"></div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 min-h-screen flex flex-col justify-center">
        <div className="text-center mb-12">
          {/* Company Name */}
          <div ref={titleRef} className="mb-6 animate-in fade-in duration-300">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-800 mb-4 tracking-tight">
              <span className="text-blue-600">
                InstaDeal
              </span>
            </h1>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Subtitle */}
          <div ref={subtitleRef} className="animate-in fade-in duration-300">
            <h2 className="text-2xl md:text-3xl font-medium text-gray-800 mb-6">
              Get In Touch With Us
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your dream property is just a conversation away. Reach out to our expert team and let us help you find the perfect real estate solution.
            </p>
          </div>
        </div>

        {/* Contact Cards */}
        <div
          ref={contactCardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-6 text-center border border-gray-200 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-md"
                role="button"
                aria-label={`Contact ${contact.title}`}
                tabIndex={0}
              >
                <div className="mb-4 flex justify-center">
                  <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{contact.title}</h3>
                <p className="text-gray-800 font-medium mb-1">{contact.info}</p>
                <p className="text-sm text-gray-600">{contact.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-16 w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-700"></div>
      <div className="absolute bottom-32 left-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 right-10 w-3 h-3 bg-blue-300 rounded-full animate-pulse delay-300"></div>
    </div>
  );
};

export default ContactBanner;