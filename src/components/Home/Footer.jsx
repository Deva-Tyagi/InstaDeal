'use client';
import React from 'react';
import { MapPin, Phone, Mail, Clock, Building2, Shield, Users, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  // Smooth scroll to section function (same as navbar)
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-4 mb-6">
              <div className="w-12 h-px bg-gray-300"></div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800">InstaDeal</h2>
              <div className="w-12 h-px bg-gray-300"></div>
            </div>
            <p className="text-lg text-gray-600">
              Premium Real Estate Solutions with Uncompromising Excellence
            </p>
            
            {/* Stats */}
            <div className="flex justify-center space-x-12 mt-8">
              <div className="text-center group">
                <div className="text-2xl font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">500+</div>
                <div className="text-sm text-gray-600 font-medium">Properties Delivered</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">98%</div>
                <div className="text-sm text-gray-600 font-medium">Client Satisfaction</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">15+</div>
                <div className="text-sm text-gray-600 font-medium">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-800">InstaDeal</h3>
              <p className="text-blue-600 text-sm font-medium">Real Estate Excellence</p>
            </div>
            <p className="text-gray-600 text-sm">
              Your trusted partner in finding the perfect property. We specialize in premium real estate solutions with verified projects and RERA compliance.
            </p>
            {/* Achievement Stats */}
            <div className="flex space-x-6 pt-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">500+</div>
                <div className="text-xs text-gray-600">Properties</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">98%</div>
                <div className="text-xs text-gray-600">Satisfied</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">15+</div>
                <div className="text-xs text-gray-600">Years</div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 relative">
              Our Services
              <div className="absolute -bottom-1 left-0 w-10 h-px bg-blue-600"></div>
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Building2 size={16} className="text-blue-600" />
                <span>Residential Properties</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Building2 size={16} className="text-blue-600" />
                <span>Commercial Spaces</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Shield size={16} className="text-blue-600" />
                <span>Project Verification</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Award size={16} className="text-blue-600" />
                <span>RERA Compliance Check</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Users size={16} className="text-blue-600" />
                <span>Real Estate Consultancy</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                <ArrowRight size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Building2 size={16} className="text-blue-600" />
                <span>Developer Finance Analysis</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 relative">
              Quick Links
              <div className="absolute -bottom-1 left-0 w-10 h-px bg-blue-600"></div>
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Home
                </button>
                </Link>
              </li>
              <li>
                <Link href="/about">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  About Us
                </button>
                </Link>
              </li>
              <li>
                <Link href="/projects">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Projects
                </button>
                </Link>
              </li>
              <li>
                <Link href="/projects/type/RESIDENTIAL">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Residential
                </button>
                </Link>
              </li>
              <li>
                <Link href="/projects/type/COMMERCIAL">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Commercial
                </button>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                <button 
                  className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Contact
                </button>
                </Link>
              </li>
              <li>
                <a href="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 relative">
              Get in Touch
              <div className="absolute -bottom-1 left-0 w-10 h-px bg-blue-600"></div>
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-blue-600 mt-1" />
                <div>
                  <p className="text-gray-600 text-sm">
                    World Trade Tower Block B<br />
                    Sector 16, Noida<br />
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-blue-600" />
                <a href="tel:+91 9818094754" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                  +91 XXX XXX XXXX
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-blue-600" />
                <a href="mailto:info@instadeal.in" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                  info@instadeal.in
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={16} className="text-blue-600 mt-1" />
                <div className="text-gray-600 text-sm">
                  <p>Mon - Sat: 10:00 AM - 7:00 PM</p>
                  <p>Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-500 text-sm text-center md:text-left">
              © 2025 InstaDeal. All rights reserved. | RERA Registered Real Estate Consultancy
            </div>
            <div className="flex space-x-6">
              <a href="/terms" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">Terms</a>
              <a href="/privacy" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">Privacy</a>
              <a href="/sitemap" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;