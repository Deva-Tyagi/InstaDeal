'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MapPin, Clock, Phone, Navigation, ExternalLink } from 'lucide-react';

const MapSection = () => {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  const infoRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Set initial states
    gsap.set([titleRef.current, mapRef.current, infoRef.current], { y: 80, opacity: 0 });
    gsap.set(cardsRef.current?.children || [], { y: 50, opacity: 0 });

    // Create intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tl = gsap.timeline();
            tl.to(titleRef.current, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
            })
              .to(
                mapRef.current,
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
                '-=0.4'
              )
              .to(
                infoRef.current,
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                '-=0.6'
              )
              .to(
                cardsRef.current.children,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.1,
                  ease: 'power3.out',
                },
                '-=0.4'
              );
            observer.unobserve(entry.target);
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

  const locations = [
    {
      icon: MapPin,
      title: 'Head Office',
      address: 'World Trade Tower Block B',
      city: 'Sector 16, Noida',
      zipCode: '201301',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      address: 'Monday - Saturday: 10AM - 7PM',
      city: 'Sunday: 10AM - 4PM',
      zipCode: 'Extended hours available',
    },
    {
      icon: Phone,
      title: 'Direct Contact',
      address: '+91 981 809 4754',
      city: 'info@instadeal.in',
      zipCode: '24/7 Emergency Support',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-gradient-to-br from-white via-gray-100 to-white relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full opacity-40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-12 animate-in fade-in duration-300">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Visit Our Office
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Located in the heart of the business district, we&apos;re easily accessible and ready to help you with all your real estate needs.
          </p>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
          {/* Map Container */}
          <div ref={mapRef} className="lg:col-span-3 order-2 lg:order-1">
            <div className="relative bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0850580837434!2d-122.419415684681!3d37.774929779759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5c2f3c1b%3A0x1a7b7f6b7f6b7f6b!2s123%20Real%20Estate%20Ave%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sus!4v1666723456789"
                className="w-full h-96 md:h-[500px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Instadeal Office Location"
              ></iframe>

              {/* Floating Info Card */}
              <div className="absolute top-4 left-4 bg-white rounded-md p-3 shadow-sm border border-gray-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-800">Office Open Now</span>
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 flex flex-col bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
                <button
                  className="p-2 hover:bg-blue-50 transition-colors border-b border-gray-200"
                  aria-label="Zoom in"
                >
                  <span className="text-lg font-bold text-gray-600">+</span>
                </button>
                <button
                  className="p-2 hover:bg-blue-50 transition-colors"
                  aria-label="Zoom out"
                >
                  <span className="text-lg font-bold text-gray-600">−</span>
                </button>
              </div>

              {/* Map Footer */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-200/60 to-transparent p-4">
                <div className="flex items-center justify-between text-gray-600 text-sm">
                  <span>© 2025 InstaDeal Maps</span>
                  <span>Satellite View Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div ref={infoRef} className="lg:col-span-2 order-1 lg:order-2 animate-in fade-in duration-300">
            <div className="space-y-6">
              <div ref={cardsRef} className="space-y-4">
                {locations.map((location, index) => {
                  const IconComponent = location.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white rounded-md p-6 shadow-sm border border-gray-200 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 group cursor-pointer"
                      role="button"
                      aria-label={`Contact ${location.title}`}
                      tabIndex={0}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:rotate-6 transition-transform duration-300">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                            {location.title}
                          </h3>
                          <p className="text-gray-800 font-medium mb-1">{location.address}</p>
                          <p className="text-gray-600 mb-1">{location.city}</p>
                          <p className="text-sm text-gray-600">{location.zipCode}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-lg p-6 border border-gray-200 max-w-2xl mx-auto shadow-sm animate-in fade-in duration-300">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Ready to Visit Us?
            </h3>
            <p className="text-gray-600 mb-6">
              Schedule an appointment or drop by our office. We&apos;re here to help you find your perfect property.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md transition-all duration-300 transform hover:scale-105 hover:shadow-md">
              Schedule Appointment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;