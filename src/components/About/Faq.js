'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const faqRef = useRef(null);
  const imageRef = useRef(null);
  const itemRefs = useRef([]);

  const faqData = [
    {
      question: "What services does InstaDeal provide?",
      answer: "InstaDeal offers comprehensive real estate solutions, including residential and commercial property sales, project verification, RERA compliance checks, real estate consultancy, and developer finance analysis to help you make informed property decisions."
    },
    {
      question: "How does InstaDeal ensure the quality of properties?",
      answer: "We conduct thorough project verifications and RERA compliance checks to ensure all properties meet high standards of quality, legality, and transparency, giving you confidence in your investment."
    },
    {
      question: "What makes InstaDeal different from other real estate agencies?",
      answer: "InstaDeal combines over 15 years of expertise, a client satisfaction rate of 98%, and a focus on premium properties with personalized service, ensuring a seamless and trustworthy experience tailored to your needs."
    },
    {
      question: "How can I get in touch with InstaDeal for property inquiries?",
      answer: "You can contact us 24/7 via phone at +91 XXX XXX XXXX, email at info@instadeal.in, or visit our office at World Trade Tower Block B, Sector 16, Noida, Uttar Pradesh, India. We’re here to assist with all your real estate needs."
    }
  ];

  useEffect(() => {
    // Only run animations on the client to avoid SSR mismatch
    if (typeof window === 'undefined') return;

    // Animate FAQ items on mount
    itemRefs.current.forEach((item, index) => {
      if (item) {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        setTimeout(() => {
          item.style.transition = 'all 0.6s ease';
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, index * 150);
      }
    });

    // Animate image
    if (imageRef.current) {
      imageRef.current.style.opacity = '0';
      imageRef.current.style.transform = 'translateX(50px)';
      setTimeout(() => {
        imageRef.current.style.transition = 'all 0.8s ease';
        imageRef.current.style.opacity = '1';
        imageRef.current.style.transform = 'translateX(0)';
      }, 300);
    }
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Side - FAQ Content */}
          <div ref={faqRef} className="space-y-6">
            {/* FAQ Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-300 rounded-md">
              <span className="text-gray-700 font-medium text-sm">FAQ</span>
            </div>

            {/* FAQ Title */}
            <div className="space-y-2">
              <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800 leading-tight">
                If you want to know
              </h2>
              <h3 className="text-3xl lg:text-4xl font-semibold text-gray-800">
                Frequently Asked Questions
              </h3>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4 mt-6">
              {faqData.map((item, index) => (
                <div
                  key={index}
                  ref={el => itemRefs.current[index] = el}
                  className="bg-white rounded-md border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 text-gray-800"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-base font-medium text-gray-800 pr-4">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-600 transition-transform duration-300 flex-shrink-0 ${
                        activeIndex === index ? 'transform rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                      activeIndex === index ? 'max-h-96 pb-4' : 'max-h-0'
                    }`}
                  >
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image and Support */}
          <div ref={imageRef} className="space-y-6">
            {/* Main Image */}
            <div className="relative">
              <div className="bg-gray-100 rounded-lg p-6 h-80 flex items-center justify-center">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                  alt="Professional woman with headset holding a house model"
                  width={800}
                  height={400}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            </div>

            {/* 24/7 Support Card */}
            <div className="bg-blue-600 rounded-lg p-5 text-white">
              <div className="flex items-center space-x-4">
                <div className="bg-white text-blue-600 p-3 rounded-full">
                  <div className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-semibold">24/7 Support</h4>
                  <p className="text-gray-100 text-sm mt-1">
                    Have any Questions? Contact Us!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;