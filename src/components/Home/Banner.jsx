'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { X, Mail, Phone, User, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { useRouter } from 'next/navigation';
import emailjs from '@emailjs/browser';
import bg from '@/../public/insta-bg.png';
import projectsData from './projects.json';

// Derive "city" from the last comma-separated token in "location"
const cityFromLocation = (loc = '') => {
  const parts = String(loc).split(',');
  return parts[parts.length - 1]?.trim() || '';
};

const Banner = () => {
  const router = useRouter();

  // Contact/popup
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Visuals
  const [particlesReady, setParticlesReady] = useState(false);
  const bannerRef = useRef(null);
  const overlayRef = useRef(null);
  const formRef = useRef(null);

  // Search filters
  const [searchFilters, setSearchFilters] = useState({
    searchQuery: '',
    propertyType: '',
    city: '',
    priceRange: ''
  });

  // Search suggestions state
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const searchInputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Unique cities derived from local JSON once
  const cities = useMemo(() => {
    const uniq = new Set(
      projectsData
        .map((p) => cityFromLocation(p.location))
        .filter(Boolean)
    );
    return Array.from(uniq).sort();
  }, []);

  // All searchable items (cities + project names + property types)
  const searchableItems = useMemo(() => {
    const items = [];
    
    // Add all cities
    cities.forEach(city => {
      items.push({
        type: 'city',
        value: city,
        label: city,
        searchValue: city.toLowerCase()
      });
    });

    // Add project names
    projectsData.forEach(project => {
      if (project.name) {
        items.push({
          type: 'project',
          value: project.name,
          label: `${project.name} - ${cityFromLocation(project.location)}`,
          city: cityFromLocation(project.location),
          searchValue: project.name.toLowerCase()
        });
      }
    });

    // Add property types
    const propertyTypes = ['Residential', 'Commercial', 'Villa', 'Apartment'];
    propertyTypes.forEach(type => {
      items.push({
        type: 'propertyType',
        value: type.toUpperCase(),
        label: type,
        searchValue: type.toLowerCase()
      });
    });

    return items;
  }, [cities]);

  // Initialize EmailJS and Entry animation
  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'FPyANi4X-1gUfsMCI');
    
    if (bannerRef.current) {
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
    if (overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out', delay: 0.1 }
      );
    }
    setParticlesReady(true);
  }, []);

  // Search handlers
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSearchFilters((prev) => ({ ...prev, [name]: value }));

    // Handle search input with suggestions
    if (name === 'searchQuery') {
      handleSearchInputChange(value);
    }
  };

  const handleSearchInputChange = (query) => {
    if (query.trim().length > 0) {
      const filtered = searchableItems.filter(item =>
        item.searchValue.includes(query.toLowerCase().trim())
      ).slice(0, 8); // Limit to 8 suggestions
      
      setSearchSuggestions(filtered);
      setShowSuggestions(true);
      setSelectedSuggestionIndex(-1);
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      setSelectedSuggestionIndex(-1);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'city') {
      setSearchFilters(prev => ({
        ...prev,
        searchQuery: suggestion.label,
        city: suggestion.value
      }));
    } else if (suggestion.type === 'propertyType') {
      setSearchFilters(prev => ({
        ...prev,
        searchQuery: suggestion.label,
        propertyType: suggestion.value
      }));
    } else if (suggestion.type === 'project') {
      setSearchFilters(prev => ({
        ...prev,
        searchQuery: suggestion.label,
        city: suggestion.city
      }));
    }
    
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || searchSuggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < searchSuggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : searchSuggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          handleSuggestionClick(searchSuggestions[selectedSuggestionIndex]);
        } else {
          handleSearch(e);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        searchInputRef.current?.blur();
        break;
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchInputRef.current && 
        !searchInputRef.current.contains(event.target) &&
        suggestionsRef.current && 
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const { searchQuery, propertyType, city } = searchFilters;

    setShowSuggestions(false);

    // Navigate based on what was searched/selected
    if (propertyType && city) {
      router.push(`/projects/type/${encodeURIComponent(propertyType)}/city/${encodeURIComponent(city)}`);
    } else if (propertyType) {
      router.push(`/projects/type/${encodeURIComponent(propertyType)}`);
    } else if (city) {
      router.push(`/projects/city/${encodeURIComponent(city)}`);
    } else if (searchQuery.trim()) {
      // If user typed something but didn't select a suggestion, try to find a match
      const directMatch = searchableItems.find(item => 
        item.searchValue === searchQuery.toLowerCase().trim()
      );
      
      if (directMatch) {
        if (directMatch.type === 'city') {
          router.push(`/projects/city/${encodeURIComponent(directMatch.value)}`);
        } else if (directMatch.type === 'propertyType') {
          router.push(`/projects/type/${encodeURIComponent(directMatch.value)}`);
        } else if (directMatch.type === 'project') {
          router.push(`/projects/city/${encodeURIComponent(directMatch.city)}`);
        }
      } else {
        alert('Please select a suggestion from the dropdown or use the filter options.');
      }
    } else {
      alert('Please select a city, property type, or search for a specific location.');
    }
  };

  // Contact form with EmailJS integration
  const handleInputChange = (e) => setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // EmailJS configuration
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_91dd84g';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_ncabbum';
      
      // Prepare template parameters
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        message: formData.message,
        to_name: 'Property Team', // You can customize this
        reply_to: formData.email,
        // Add current date/time
        submitted_at: new Date().toLocaleString(),
        // You can add more fields like property interest, etc.
        subject: `New Property Inquiry from ${formData.name}`
      };

      // Send email via EmailJS
      const response = await emailjs.send(serviceId, templateId, templateParams);
      
      if (response.status === 200) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Auto-close popup after success
        setTimeout(() => {
          setIsPopupOpen(false);
          setSubmitStatus(null);
        }, 2500);
      } else {
        throw new Error('Email service responded with an error');
      }
      
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      
      // Reset error status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="home" className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bg.src})` }}
      />

      {/* Overlay stack */}
      <div ref={overlayRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-900/50" />
      </div>

      {/* Main Content - Banner and Search */}
      <div
        ref={bannerRef}
        className="relative z-10 flex items-center justify-center min-h-screen px-3 py-16 sm:px-4 md:px-6 lg:px-8"
      >
        <div className="text-center w-full max-w-6xl mx-auto">
          {/* Hero Title - Fully responsive typography */}
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white mb-3 sm:mb-4 md:mb-6 leading-tight tracking-tight">
            Find Your Perfect Property
          </h1>
          
          {/* Subtitle - Responsive text size */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto px-2">
            Explore a wide range of residential and commercial properties
          </p>

          {/* Search Filters - Fully responsive layout */}
          <form
            onSubmit={handleSearch}
            className="w-full max-w-5xl mx-auto bg-white/95 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 md:p-6"
          >
            {/* Mobile-first stacked layout, then responsive grid */}
            <div className="flex flex-col space-y-3 sm:space-y-4 lg:space-y-0 lg:flex-row lg:space-x-3 lg:items-end">
              
              {/* Main Search Input - Full width on mobile */}
              <div className="relative flex-1 lg:flex-2">
                <input
                  ref={searchInputRef}
                  type="text"
                  name="searchQuery"
                  value={searchFilters.searchQuery}
                  onChange={handleFilterChange}
                  onKeyDown={handleKeyDown}
                  onFocus={() => {
                    if (searchFilters.searchQuery.trim().length > 0 && searchSuggestions.length > 0) {
                      setShowSuggestions(true);
                    }
                  }}
                  placeholder="Search by Address, City, Project Type..."
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-gray-700 bg-white rounded-md border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                  autoComplete="off"
                />
                <svg
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>

                {/* Search Suggestions Dropdown */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div
                    ref={suggestionsRef}
                    className="absolute top-full left-0 right-0 z-50 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto mt-1"
                  >
                    {searchSuggestions.map((suggestion, index) => (
                      <div
                        key={`${suggestion.type}-${suggestion.value}`}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className={`px-4 py-3 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 ${
                          index === selectedSuggestionIndex 
                            ? 'bg-blue-50 text-blue-700' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{suggestion.label}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            suggestion.type === 'city' 
                              ? 'bg-green-100 text-green-700'
                              : suggestion.type === 'propertyType'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-purple-100 text-purple-700'
                          }`}>
                            {suggestion.type === 'city' ? 'City' : 
                             suggestion.type === 'propertyType' ? 'Type' : 'Project'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Filter Controls - 2x2 grid on mobile, inline on desktop */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:flex lg:space-x-3 lg:gap-0">
                
                {/* Property Type Dropdown */}
                <div className="relative">
                  <select
                    name="propertyType"
                    value={searchFilters.propertyType}
                    onChange={handleFilterChange}
                    className="appearance-none bg-white text-gray-700 px-2 sm:px-3 md:px-4 py-2.5 sm:py-3 pr-7 sm:pr-8 md:pr-10 rounded-md border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 cursor-pointer w-full text-xs sm:text-sm md:text-base lg:min-w-[140px] xl:min-w-[160px]"
                  >
                    <option value="">Property Type</option>
                    <option value="RESIDENTIAL">Residential</option>
                    <option value="COMMERCIAL">Commercial</option>
                    <option value="VILLA">Villa</option>
                    <option value="APARTMENT">Apartment</option>
                  </select>
                  <svg
                    className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* City Dropdown */}
                <div className="relative">
                  <select
                    name="city"
                    value={searchFilters.city}
                    onChange={handleFilterChange}
                    className="appearance-none bg-white text-gray-700 px-2 sm:px-3 md:px-4 py-2.5 sm:py-3 pr-7 sm:pr-8 md:pr-10 rounded-md border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 cursor-pointer w-full text-xs sm:text-sm md:text-base lg:min-w-[120px] xl:min-w-[140px]"
                  >
                    <option value="">City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Search Button - Full width on mobile in second row */}
                <button
                  type="submit"
                  className="col-span-2 lg:col-span-1 px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-all duration-300 text-xs sm:text-sm md:text-base lg:min-w-[100px]"
                  aria-label="Search"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Contact Button - Responsive spacing and sizing */}
          <button
            onClick={() => setIsPopupOpen(true)}
            className="mt-4 sm:mt-6 md:mt-8 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-all duration-300 text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Contact Popup Form - Responsive modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm">
          <div
            ref={formRef}
            className="bg-white rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-md transform scale-95 animate-[scale_0.3s_ease-out] relative overflow-hidden max-h-[90vh] sm:max-h-none overflow-y-auto"
          >
            {/* Header - Responsive padding */}
            <div className="bg-blue-600 p-4 sm:p-5 text-white relative">
              <button
                onClick={() => setIsPopupOpen(false)}
                className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1.5 sm:p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 pr-8">Enquire Now</h3>
              <p className="text-white/90 text-xs sm:text-sm">Our experts will help you find the perfect property</p>
            </div>

            {/* Form - Responsive spacing and inputs */}
            <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3 sm:space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  required
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                  required
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  required
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Requirements..."
                  rows="3"
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-2.5 sm:py-3 px-4 rounded-md font-medium hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-2 border-white border-t-transparent mr-2" />
                    Sending...
                  </div>
                ) : submitStatus === 'success' ? (
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Enquiry Sent!
                  </div>
                ) : (
                  <>
                    <Send className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Send Enquiry
                  </>
                )}
              </button>
              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3 mt-2">
                  <p className="text-red-600 text-center text-xs sm:text-sm font-medium">
                    Failed to send enquiry. Please check your connection and try again.
                  </p>
                </div>
              )}
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-md p-3 mt-2">
                  <p className="text-green-600 text-center text-xs sm:text-sm font-medium">
                    Thank you! Your enquiry has been sent successfully. We'll get back to you soon.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        /* Custom breakpoint for extra small screens */
        @media (min-width: 475px) {
          .xs\:text-3xl {
            font-size: 1.875rem;
            line-height: 2.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Banner;