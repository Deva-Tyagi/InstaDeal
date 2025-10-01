'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
// Uncomment the following line to enable GSAP animations
// import { gsap } from 'gsap';

const TrustedExpertsSection = () => {
  // Uncomment the following refs and useEffect for GSAP animations
  /*
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const heading = headingRef.current;
    const paragraph = paragraphRef.current;
    const button = buttonRef.current;
    const features = featureRefs.current;

    gsap.set([heading, paragraph, button, ...features], { opacity: 0, y: 30 });
    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(heading, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
      .to(paragraph, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .to(button, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4")
      .to(features, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.2 }, "-=0.4");

    if (button) {
      button.addEventListener('mouseenter', () => {
        gsap.to(button, { scale: 1.05, duration: 0.3, ease: "power2.out" });
      });
      button.addEventListener('mouseleave', () => {
        gsap.to(button, { scale: 1, duration: 0.3, ease: "power2.out" });
      });
    }
  }, []);
  */

  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8" aria-label="Trusted Experts Section">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-1">
            <h2
              // ref={headingRef}
              className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 leading-tight"
            >
              Your Trusted<br />
              Property Experts
            </h2>
            <p
              // ref={paragraphRef}
              className="text-gray-600 text-base leading-relaxed mb-8"
            >
              We understand that real estate decisions are some of the most 
              important you&apos;ll make. That&apos;s why we take the time to listen, 
              advise, and support you every step of the way.
            </p>
            <Link href="/contact">
              <button
                // ref={buttonRef}
                className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium transition-all duration-200 hover:bg-blue-700"
              >
                Contact Us Today
              </button>
            </Link>
          </div>

          {/* Right Column - Feature Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Our Mission */}
              <div
                // ref={(el) => (featureRefs.current[0] = el)}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Our Mission</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  With over $2 Billion in sales, Our agency is the industry&apos;s top luxury producer with over 27 years of experience.
                </p>
              </div>

              {/* Our Vision */}
              <div
                // ref={(el) => (featureRefs.current[1] = el)}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Our Vision</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Due to our unparalleled results, expertise and dedication, we rank amongst the Top 6 agencies.
                </p>
              </div>

              {/* Trusted by over 10,000 clients */}
              <div
                // ref={(el) => (featureRefs.current[2] = el)}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Trusted by over 10,000 clients</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  With over $2 Billion in sales, Our agency is the industry&apos;s top luxury producer with over 27 years of experience.
                </p>
              </div>

              {/* Why Choose Us */}
              <div
                // ref={(el) => (featureRefs.current[3] = el)}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Why Choose Us</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our team of licensed agents and property specialists combines local knowledge with industry expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedExpertsSection;
