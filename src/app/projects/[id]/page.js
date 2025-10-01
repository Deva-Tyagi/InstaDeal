'use client';
import { useEffect, useState, useRef, useMemo } from 'react';
import emailjs from '@emailjs/browser';
import { useParams, useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger, ScrollToPlugin } from 'gsap/all';
import Image from 'next/image';
import projects from '@/components/Home/projects.json';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'floor', label: 'Floor' },
  { id: 'price', label: 'Price' },
  { id: 'payment-plan', label: 'Payment Plan' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'video', label: 'Video' },
  { id: 'location', label: 'Location' },
  { id: 'siteplan', label: 'Siteplan' },
  { id: 'developer', label: 'Developer' },
];

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function ProjectDetail() {
  const { id } = useParams();
  const router = useRouter();

  // Lookup by id/_id from local JSON (string-safe)
  const project = useMemo(() => {
    const idStr = String(id ?? '').toLowerCase();
    return projects.find(p => String(p._id ?? p.id).toLowerCase() === idStr) ?? null;
  }, [id]);

  const [activeTab, setActiveTab] = useState('overview');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [mainImage, setMainImage] = useState(0);

  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const galleryRef = useRef(null);
  const sectionRefs = useRef({});
  const navRef = useRef(null);

  const config = {
    emailjsPublicKey: 'FPyANi4X-1gUfsMCI',
    emailjsServiceId: 'service_91dd84g',
    emailjsTemplateId: 'template_ncabbum',
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    emailjs.init(config.emailjsPublicKey);
  }, [config.emailjsPublicKey]);

  useEffect(() => {
    if (typeof window === 'undefined' || !project) return;

    const heroTimeline = gsap.timeline();
    heroTimeline
      .fromTo(
        heroRef.current,
        { scale: 1.05, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 80, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' },
        '-=0.8'
      );

    gsap.to(heroRef.current.querySelector('img'), {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });

    if (galleryRef.current) {
      gsap.fromTo(
        galleryRef.current.children,
        { opacity: 0, scale: 0.9, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 1 }
      );
    }

    TABS.forEach(tab => {
      const section = sectionRefs.current[tab.id];
      if (section) {
        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
              onEnter: () => setActiveTab(tab.id),
              onEnterBack: () => setActiveTab(tab.id),
            },
          }
        );
      }
    });

    gsap.to(navRef.current, { y: -2, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }, [project]);

  const scrollToSection = (sectionId) => {
    const section = sectionRefs.current[sectionId];
    if (!section) return;
    gsap.to(window, { duration: 0.8, scrollTo: { y: `#${sectionId}`, offsetY: 70 }, ease: 'power3.inOut' });
    gsap.fromTo(section, { scale: 1 }, { scale: 1.01, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitMessage('');
  };

  const validateForm = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Name is required';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Valid email is required';
    if (!form.phone || !/^[0-9]{10}$/.test(form.phone.replace(/\D/g, ''))) errors.phone = 'Valid 10-digit phone number is required';
    if (!form.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const getIPAddress = async () => {
    const services = ['https://api.ipify.org?format=json', 'https://ipapi.co/json/', 'https://api.ip.sb/jsonip'];
    for (const service of services) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(service, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('Service unavailable');
        const data = await res.json();
        return {
          ip: data.ip || data.query,
          location:
            data.city && (data.region || data.country || data.country_name)
              ? `${data.city}, ${data.region || data.country || ''}, ${data.country_name || data.country || ''}`.replace(/, ,/g, ',')
              : 'Unknown',
        };
      } catch {
        // continue
      }
    }
    return { ip: 'Unable to track', location: 'Unknown' };
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSubmitting(true);
    setSubmitMessage('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setIsSubmitting(false);
      return;
    }

    try {
      const { ip: userIP, location: userLocation } = await getIPAddress();
      const currentTime = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'short',
      });
      const userAgent = navigator.userAgent;
      const browserInfo = {
        platform: navigator.platform,
        language: navigator.language,
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine,
      };

      const templateParams = {
        from_name: form.name,
        from_email: form.email,
        phone: form.phone,
        message: `Client inquiry for project: ${project?.name || project?.title || 'Unknown'}

=== TRACKING INFORMATION ===
IP Address: ${userIP}
Location: ${userLocation}
Submission Time: ${currentTime}
Platform: ${browserInfo.platform}
Language: ${browserInfo.language}
Browser: ${userAgent}

=== FORM DATA ===
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Message: ${form.message}

=== ADDITIONAL INFO ===
Source: Project Detail Section
Project: ${project?.name || project?.title || 'Unknown'}
Form Type: Project Inquiry
Action: User submitted inquiry for project details`,
        time: currentTime,
        request_type: 'Project Inquiry',
        to_name: 'Sales Team',
        user_ip: userIP,
        user_location: userLocation,
        user_agent: userAgent,
        phone_number: form.phone,
        property: project?.name || project?.title || 'Unknown',
      };

      const response = await emailjs.send(
        config.emailjsServiceId,
        config.emailjsTemplateId,
        templateParams,
        config.emailjsPublicKey
      );

      if (response.status === 200) {
        setSubmitMessage('Thank you! Redirecting...');
        setForm({ name: '', email: '', phone: '', message: '' });
        setFormErrors({});
        gsap.fromTo('.success-message', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' });
        setTimeout(() => {
          setSubmitMessage('');
          router.push('/thankyou');
        }, 500);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setSubmitMessage(`Failed to send: ${error.text || 'Unknown error'}. Please try again.`);
      setTimeout(() => setSubmitMessage(''), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!project) {
    return (
      <div className="min-h-[75vh] bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-blue-400 rounded-full animate-ping mx-auto opacity-20"></div>
          </div>
          <p className="text-gray-800 text-lg font-medium">Loading project details...</p>
          <div className="mt-3 flex justify-center gap-2">
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    );
  }

  // Helpers for display fallbacks
  const val = (x, fallback = 'Not provided') => (x === null || x === undefined || x === '' ? fallback : x);
  const gallery = Array.isArray(project.gallery) ? project.gallery : Array.isArray(project.images) ? project.images : (project.image ? [project.image] : []);
  const headline = project.name || project.title || 'Project';

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Improved Hero Section (Banner Area) */}
      <div ref={heroRef} className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={gallery[mainImage] || 'https://via.placeholder.com/1200x600?text=Fallback+Image'}
            alt={headline}
            width={1200}
            height={600}
            className="w-full h-full object-cover transition-all duration-1000 ease-out brightness-75"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/1200x600?text=Fallback+Image';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/40 to-transparent"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-8 left-8 w-24 h-24 bg-blue-600/20 rounded-full blur-md animate-pulse"></div>
          <div className="absolute bottom-8 right-8 w-16 h-16 bg-blue-400/20 rounded-full blur-md animate-spin-slow"></div>
        </div>

        <div className="relative z-10 flex items-center justify-start h-full px-6 md:px-12">
          <div ref={titleRef} className="max-w-2xl text-left space-y-6">
            <div className="inline-block px-4 py-2 bg-blue-600/90 text-white text-sm font-medium rounded-lg shadow-md">
              Premium Development
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {headline}
            </h1>
            <div className="flex items-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-lg">{val(project.location)}</span>
              </div>
              <span className="text-lg">•</span>
              <span className="text-lg font-medium">By {val(project.developer)}</span>
            </div>
            <div className="text-2xl md:text-3xl font-semibold text-blue-300 mt-4">
              Starting at <span className="text-white">{val(project.price)}</span>
            </div>
            <div className="mt-6">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors duration-300 shadow-lg"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      {gallery.length > 0 && (
        <div className="bg-gray-50 py-6">
          <div ref={galleryRef} className="flex gap-4 overflow-x-auto px-6 scrollbar-hide">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  setMainImage(i);
                  gsap.to(`.gallery-item-${i}`, { scale: 1.05, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 });
                }}
                className={`gallery-item-${i} flex-shrink-0 transition-all duration-300 relative group ${
                  mainImage === i ? 'opacity-100 scale-105' : 'opacity-70 hover:opacity-90'
                }`}
              >
                <Image
                  src={img || 'https://via.placeholder.com/400x300?text=Fallback+Image'}
                  alt={`${headline} ${i + 1}`}
                  width={144} // Matches w-36 (36 * 4 = 144px)
                  height={96} // Matches h-24 (24 * 4 = 96px)
                  className="object-cover rounded-lg shadow-md group-hover:shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Fallback+Image';
                  }}
                />
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-lg"></div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sticky Tabs */}
      <div ref={navRef} className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <nav className="flex overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`flex-shrink-0 px-4 py-2 text-sm font-medium transition-all duration-300 relative group ${
                activeTab === tab.id ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              aria-label={`Go to ${tab.label} section`}
            >
              {tab.label}
              <div className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${activeTab === tab.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-0">
        {/* Content Area */}
        <div className="xl:col-span-3">
          <div className="max-w-4xl mx-auto">
            {/* Overview */}
            <section id="overview" ref={(el) => (sectionRefs.current.overview = el)} className="min-h-[50vh] py-12 px-4 md:px-6">
              <div className="w-full space-y-8">
                <div className="text-center mb-6">
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Project Overview
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <FeatureCard label="Type" value={val(project.type)} />
                  <FeatureCard label="Status" value={val(project.status)} />
                  <FeatureCard label="Price" value={val(project.price, 'Price on request')} />
                  <FeatureCard label="Configuration" value={val(project.configuration)} />
                  <FeatureCard label="Area" value={val(project.area)} />
                  <FeatureCard label="Possession" value={val(project.possession)} />
                  <FeatureCard label="Total Units" value={val(project.total ?? project.totalUnits)} />
                  <FeatureCard label="Launch Date" value={val(project.launchDate)} />
                  <FeatureCard label="Completion Date" value={val(project.completionDate)} />
                  <FeatureCard label="Floors" value={val(project.floors)} />
                  <FeatureCard label="Parking Ratio" value={val(project.parkingRatio)} />
                  <FeatureCard label="RERA" value={val(project.rera)} />
                  <FeatureCard label="Rating" value={val(project.rating)} />
                  <FeatureCard label="Reviews" value={val(project.reviews)} />
                  <FeatureCard label="Featured" value={project.featured === true ? 'Yes' : project.featured === false ? 'No' : 'Not provided'} />
                  <FeatureCard label="Sold" value={val(project.sold)} />
                  <FeatureCard label="Location" value={val(project.location)} />
                </div>
              </div>
            </section>

            {/* About */}
            <section id="about" ref={(el) => (sectionRefs.current.about = el)} className="min-h-[50vh] py-12 px-4 md:px-6 bg-gray-50">
              <ContentSection title="About This Project" content={val(project.longDescription ?? project.description, 'Content coming soon...')} />
            </section>

            {/* Floor */}
            <section id="floor" ref={(el) => (sectionRefs.current.floor = el)} className="min-h-[50vh] py-12 px-4 md:px-6">
              <ContentSection title="Floor Plans" content={val(project.floors, 'Content coming soon...')} />
            </section>

            {/* Price */}
            <section id="price" ref={(el) => (sectionRefs.current.price = el)} className="min-h-[50vh] py-12 px-4 md:px-6 bg-gray-50">
              <div className="w-full text-center space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Price Range
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                <div className="max-w-md mx-auto">
                  <div className="relative overflow-hidden border border-gray-300 p-6 text-center hover:border-blue-600 transition-all duration-300 group bg-white shadow-sm">
                    <div className="relative z-10">
                      <div className="text-2xl md:text-3xl font-medium mb-2">
                        <span className="text-blue-600">{val(project.price, 'Price on request')}</span>
                      </div>
                      <p className="text-gray-600 text-sm">*Base price, taxes extra</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Plan */}
            <section id="payment-plan" ref={(el) => (sectionRefs.current['payment-plan'] = el)} className="min-h-[50vh] py-12 px-4 md:px-6">
              <ContentSection title="Payment Plan" content={val(project.paymentPlan, 'Content coming soon...')} />
            </section>

            {/* Amenities */}
            <section id="amenities" ref={(el) => (sectionRefs.current.amenities = el)} className="min-h-[50vh] py-12 px-4 md:px-6 bg-gray-50">
              <div className="w-full space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Amenities
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                {Array.isArray(project.amenities) && project.amenities.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 hover:border-blue-600 transition-all duration-300 group bg-white rounded-md shadow-sm">
                        <div className="w-2 h-2 bg-blue-600 rounded-full transition-all duration-300 group-hover:scale-125"></div>
                        <span className="text-gray-800 text-sm group-hover:text-blue-600 transition-colors duration-300">{amenity}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-600 text-sm">Amenities not provided</div>
                )}
              </div>
            </section>

            {/* Video */}
            <section id="video" ref={(el) => (sectionRefs.current.video = el)} className="min-h-[50vh] py-12 px-4 md:px-6">
              <div className="w-full space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Project Video
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                {project.video ? (
                  <div className="border border-gray-200 hover:border-blue-600 transition-colors duration-300 shadow-sm rounded-md overflow-hidden">
                    <iframe src={project.video} title="Project Video" className="w-full h-64 md:h-96" allowFullScreen />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 text-gray-600 p-8 text-center rounded-md">Video not provided</div>
                )}
              </div>
            </section>

            {/* Location */}
            <section id="location" ref={(el) => (sectionRefs.current.location = el)} className="min-h-[50vh] py-12 px-4 md:px-6 bg-gray-50">
              <div className="w-full space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Location
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                <div className="max-w-3xl mx-auto">
                  {project.locationMap ? (
                    <div className="border border-gray-200 hover:border-blue-600 transition-colors duration-300 shadow-sm rounded-md overflow-hidden mb-6">
                      <Image
                        src={project.locationMap}
                        alt="Location Map"
                        width={800}
                        height={400}
                        className="w-full hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/800x400?text=Location+Map';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="border border-gray-200 p-6 text-center rounded-md shadow-sm mb-6">
                      <div className="text-sm text-gray-600 mb-2">Project Location</div>
                      <div className="text-base font-medium text-gray-800">{val(project.location)}</div>
                    </div>
                  )}

                  {Array.isArray(project.nearby) && project.nearby.length > 0 ? (
                    <div className="space-y-4">
                      <div className="text-sm text-gray-600 font-medium">Nearby Landmarks</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {project.nearby.map((landmark, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 hover:border-blue-600 transition-all duration-300 group bg-white rounded-md shadow-sm">
                            <div className="w-2 h-2 bg-blue-600 rounded-full transition-all duration-300 group-hover:scale-125"></div>
                            <span className="text-gray-800 text-sm group-hover:text-blue-600 transition-colors duration-300">{landmark}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-600 text-sm">No nearby landmarks provided</div>
                  )}
                </div>
              </div>
            </section>

            {/* Siteplan */}
            <section id="siteplan" ref={(el) => (sectionRefs.current.siteplan = el)} className="min-h-[50vh] py-12 px-4 md:px-6">
              <div className="w-full space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                    Site Plan
                  </h2>
                  <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
                </div>

                {project.sitePlan ? (
                  <div className="border border-gray-200 hover:border-blue-600 transition-colors duration-300 shadow-sm rounded-md overflow-hidden">
                    <Image
                      src={project.sitePlan}
                      alt="Site Plan"
                      width={800}
                      height={400}
                      className="w-full hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/800x400?text=Site+Plan';
                      }}
                    />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 text-gray-600 p-8 text-center rounded-md">Site plan not provided</div>
                )}
              </div>
            </section>

            {/* Developer */}
            <section id="developer" ref={(el) => (sectionRefs.current.developer = el)} className="min-h-[50vh] py-12 px-4 md:px-6 bg-gray-50">
              <ContentSection
                title="Developer"
                content={val(
                  project.developer
                    ? `${project.developer} - A trusted name in real estate.`
                    : null,
                  'Developer information not provided'
                )}
              />
            </section>
          </div>
        </div>

        {/* Contact Sidebar */}
        <div className="hidden xl:block w-[100%]">
          <div className="sticky top-16 h-[calc(100vh-4rem)] w-full bg-white border-l border-gray-200 shadow-sm">
            <div className="p-6 h-full overflow-y-auto scrollbar-hide">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  Get Details
                </h3>
                <p className="text-gray-600 text-sm">Connect with our experts</p>
                <div className="w-10 h-px bg-blue-600 mx-auto mt-2"></div>
              </div>

              {submitMessage ? (
                <div
                  className={`success-message text-center p-4 border border-gray-200 rounded-md shadow-sm ${
                    submitMessage.includes('Thank you') || submitMessage.includes('Redirecting') ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'
                  }`}
                >
                  <div className="text-2xl mb-2">✓</div>
                  <h4 className="text-base font-medium mb-2">{submitMessage.includes('Thank you') ? 'Thank You!' : 'Error'}</h4>
                  <p className="text-gray-600 text-sm">{submitMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Your Name"
                    className={`w-full p-3 bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200 text-sm rounded-md ${formErrors.name ? 'border-red-600' : ''}`}
                    aria-label="Your name"
                  />
                  {formErrors.name && <p className="text-red-600 text-xs">{formErrors.name}</p>}
                  <input
                    name="email"
                    required
                    value={form.email}
                    onChange={handleFormChange}
                    type="email"
                    placeholder="Email Address"
                    className={`w-full p-3 bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200 text-sm rounded-md ${formErrors.email ? 'border-red-600' : ''}`}
                    aria-label="Your email address"
                  />
                  {formErrors.email && <p className="text-red-600 text-xs">{formErrors.email}</p>}
                  <input
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleFormChange}
                    placeholder="Phone Number"
                    maxLength="10"
                    className={`w-full p-3 bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200 text-sm rounded-md ${formErrors.phone ? 'border-red-600' : ''}`}
                    aria-label="Your phone number"
                  />
                  {formErrors.phone && <p className="text-red-600 text-xs">{formErrors.phone}</p>}
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleFormChange}
                    placeholder="Your Message"
                    rows="3"
                    className={`w-full p-3 bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200 text-sm rounded-md resize-none ${formErrors.message ? 'border-red-600' : ''}`}
                    aria-label="Your message"
                  />
                  {formErrors.message && <p className="text-red-600 text-xs">{formErrors.message}</p>}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-blue-600 text-white py-3 font-medium text-sm rounded-md transition-all duration-200 hover:bg-blue-700 hover:shadow-md ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    aria-label="Send inquiry"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </div>
                    ) : (
                      'Send Inquiry'
                    )}
                  </button>
                </form>
              )}

              {project.brochure && (
                <a
                  href={project.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-blue-50 hover:border-blue-600"
                  aria-label="Download project brochure"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Download Brochure
                </a>
              )}

              <div className="mt-6 text-center border border-gray-200 p-4 rounded-md shadow-sm">
                <div className="text-xs text-gray-600 mb-1 font-medium tracking-wide">Starting From</div>
                <div className="text-lg font-medium">
                  <span className="text-blue-600">{val(project.price, 'Price on request')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </div>
  );
}

function FeatureCard({ label, value }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const card = cardRef.current;
    if (!card) return;

    const handleMouseEnter = () => {
      gsap.to(card, { y: -6, scale: 1.02, duration: 0.3, ease: 'power2.out' });
    };
    const handleMouseLeave = () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={cardRef} className="relative text-center p-4 border border-gray-200 hover:border-blue-600 transition-all duration-300 cursor-pointer bg-white rounded-md shadow-sm group">
      <div className="text-gray-600 text-xs mb-1 font-medium tracking-wide uppercase">{label}</div>
      <div className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
        {value ?? 'Not provided'}
      </div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    </div>
  );
}

function ContentSection({ title, content }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
      }
    );
  }, []);

  return (
    <div ref={sectionRef} className="w-full space-y-6">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
          {title}
        </h2>
        <div className="w-20 h-0.5 bg-blue-600 mx-auto mt-2"></div>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="relative pl-6 border-l-2 border-blue-600">
          <div className="absolute -left-1 top-0 w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {content || 'Content coming soon...'}
          </p>
        </div>
      </div>
    </div>
  );
}