'use client';
import React, { useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  Award, 
  Users, 
  Home, 
  Target, 
  Lightbulb, 
  Shield, 
  Zap,
  ChevronRight,
  Building,
  Heart
} from 'lucide-react';

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const videoRef = useRef(null);
  const textContentRef = useRef(null);
  const statsRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const animateSection = () => {
      // Animate title
      if (titleRef.current) {
        titleRef.current.style.transform = 'translateY(0px)';
        titleRef.current.style.opacity = '1';
      }

      // Animate subtitle
      setTimeout(() => {
        if (subtitleRef.current) {
          subtitleRef.current.style.transform = 'translateY(0px)';
          subtitleRef.current.style.opacity = '1';
        }
      }, 200);

      // Animate video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.style.transform = 'scale(1)';
          videoRef.current.style.opacity = '1';
        }
      }, 400);

      // Animate text content
      setTimeout(() => {
        if (textContentRef.current) {
          textContentRef.current.style.transform = 'translateX(0px)';
          textContentRef.current.style.opacity = '1';
        }
      }, 600);

      // Animate stats
      setTimeout(() => {
        if (statsRef.current) {
          const statItems = statsRef.current.children;
          Array.from(statItems).forEach((item, index) => {
            setTimeout(() => {
              item.style.transform = 'translateY(0px)';
              item.style.opacity = '1';
            }, index * 100);
          });
        }
      }, 800);

      // Animate feature cards
      setTimeout(() => {
        if (cardsRef.current) {
          const cards = cardsRef.current.children;
          Array.from(cards).forEach((card, index) => {
            setTimeout(() => {
              card.style.transform = 'translateY(0px)';
              card.style.opacity = '1';
            }, index * 150);
          });
        }
      }, 1000);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSection();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Home, number: '500+', label: 'Properties Sold', color: 'text-blue-600' },
    { icon: Users, number: '1000+', label: 'Happy Clients', color: 'text-blue-600' },
    { icon: Award, number: '15+', label: 'Years Experience', color: 'text-blue-600' },
    { icon: TrendingUp, number: '98%', label: 'Success Rate', color: 'text-blue-600' }
  ];

  const features = [
    {
      icon: Target,
      title: 'Customer-Centric Approach',
      description: 'We prioritize your needs, offering tailored solutions to find your dream property.',
      color: 'text-blue-600'
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Technology',
      description: 'Using advanced tools to simplify your property search and enhance your experience.',
      color: 'text-blue-600'
    },
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'We build trust through clear communication and reliable services.',
      color: 'text-blue-600'
    },
    {
      icon: Zap,
      title: 'Quick Solutions',
      description: 'Efficient processes to help you secure your ideal property quickly.',
      color: 'text-blue-600'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-16 bg-white text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            ref={titleRef}
            className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4"
            style={{
              transform: 'translateY(30px)',
              opacity: 0,
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }}
          >
            About Us
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{
              transform: 'translateY(20px)',
              opacity: 0,
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s'
            }}
          >
            Your trusted partner in finding the perfect property with innovation and excellence
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Image/Video */}
          <div 
            ref={videoRef}
            className="relative overflow-hidden rounded-lg shadow-md"
            style={{
              transform: 'scale(0.95)',
              opacity: 0,
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s'
            }}
          >
            <video
              src='/instadeal.mp4'
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-80 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-md">
              <Building className="w-6 h-6 text-blue-600" />
            </div>
          </div>

          {/* Right Side - Content */}
          <div 
            ref={textContentRef}
            className="space-y-6"
            style={{
              transform: 'translateX(30px)',
              opacity: 0,
              transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s'
            }}
          >
            <h3 className="text-2xl font-semibold text-gray-800">
              Leading the Way in Real Estate
            </h3>
            <div className="text-gray-600 space-y-4">
              <p>
                At Instadeal, we redefine real estate by combining expertise with a passion for helping you find the perfect home or investment. Our focus is on residential and commercial properties, offering seamless sale and purchase experiences.
              </p>
              <p>
                With a commitment to innovation and customer satisfaction, we leverage technology and market insights to deliver exceptional results. Let us guide you to your dream property.
              </p>
            </div>
            <a href="/about">
              <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-all duration-300">
                <Heart className="w-5 h-5 mr-2" />
                Discover More
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </a>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center"
                style={{
                  transform: 'translateY(20px)',
                  opacity: 0,
                  transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.1 * index}s`
                }}
              >
                <IconComponent className={`w-10 h-10 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-semibold text-gray-800">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div 
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all duration-300"
                style={{
                  transform: 'translateY(20px)',
                  opacity: 0,
                  transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.15 * index}s`
                }}
              >
                <IconComponent className={`w-8 h-8 mb-4 ${feature.color}`} />
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;