'use client';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Clock, Send, User, MessageSquare, Building2, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_phone: '',
    property_type: '',
    budget_range: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [focusedField, setFocusedField] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const payload = {
        name: formData.user_name,
        email: formData.user_email,
        phone: formData.user_phone,
        propertyType: formData.property_type,
        budgetRange: formData.budget_range,
        message: formData.message,
      };
      await axios.post('http://localhost:5000/api/userInquiries', payload);

      setSubmitStatus('success');
      setFormData({
        user_name: '',
        user_email: '',
        user_phone: '',
        property_type: '',
        budget_range: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    }
    setIsSubmitting(false);
  };

  const propertyTypes = [
    'Residential Apartment',
    'Commercial Space',
    'Villa/Independent House',
    'Plot/Land',
    'Office Space',
    'Retail Shop',
    'Warehouse',
    'Other'
  ];
  const budgetRanges = [
    'Under ₹50 Lakhs',
    '₹50 Lakhs - ₹1 Crore',
    '₹1 Crore - ₹2 Crores',
    '₹2 Crores - ₹5 Crores',
    '₹5 Crores - ₹10 Crores',
    'Above ₹10 Crores'
  ];

  return (
    <section id="contact" className="relative py-16 bg-white text-gray-800" aria-label="Contact Us Section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with our experts to find your dream property. We're here to help every step of the way.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Details */}
            <div className="bg-gray-100 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Visit Our Office</h4>
                    <p className="text-gray-600 text-sm">
                      World Trade Tower Block B<br />
                      Sector 16, Noida<br />
                      Uttar Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Call Us</h4>
                    <p className="text-gray-600 text-sm">+91 9818094754</p>
                    <p className="text-gray-500 text-xs">Mon-Sat 10AM-7PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Email Us</h4>
                    <p className="text-gray-600 text-sm">info@instadeal.in</p>
                    <p className="text-gray-500 text-xs">We reply within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Business Hours</h4>
                    <p className="text-gray-600 text-sm">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    <p className="text-gray-600 text-sm">Sunday: 10:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-100 rounded-lg p-6 shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Start Your Property Search
                </h3>
                <p className="text-gray-600 text-sm">
                  Fill out the form below, and our team will reach out within 30 minutes.
                </p>
              </div>

              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-blue-600 font-medium">Message sent successfully!</p>
                    <p className="text-blue-500 text-sm">We'll contact you within 30 minutes.</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="text-red-600 font-medium">Something went wrong!</p>
                    <p className="text-red-500 text-sm">Please try again or call us directly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Name Field */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${focusedField === 'user_name' ? 'text-blue-600' : ''}`} />
                      <input
                        type="text"
                        name="user_name"
                        value={formData.user_name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('user_name')}
                        onBlur={() => setFocusedField('')}
                        required
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:ring-0 transition-all duration-300 bg-white text-gray-800 placeholder-gray-400"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${focusedField === 'user_email' ? 'text-blue-600' : ''}`} />
                      <input
                        type="email"
                        name="user_email"
                        value={formData.user_email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('user_email')}
                        onBlur={() => setFocusedField('')}
                        required
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:ring-0 transition-all duration-300 bg-white text-gray-800 placeholder-gray-400"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Phone Field */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${focusedField === 'user_phone' ? 'text-blue-600' : ''}`} />
                      <input
                        type="tel"
                        name="user_phone"
                        value={formData.user_phone}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('user_phone')}
                        onBlur={() => setFocusedField('')}
                        required
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:ring-0 transition-all duration-300 bg-white text-gray-800 placeholder-gray-400"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  {/* Property Type */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Property Type *
                    </label>
                    <div className="relative">
                      <Building2 className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${focusedField === 'property_type' ? 'text-blue-600' : ''}`} />
                      <select
                        name="property_type"
                        value={formData.property_type}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('property_type')}
                        onBlur={() => setFocusedField('')}
                        required
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:ring-0 transition-all duration-300 bg-white text-gray-800 placeholder-gray-400 appearance-none cursor-pointer"
                      >
                        <option value="">Select property type</option>
                        {propertyTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Budget Range *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {budgetRanges.map((range) => (
                      <label key={range} className="relative cursor-pointer">
                        <input
                          type="radio"
                          name="budget_range"
                          value={range}
                          checked={formData.budget_range === range}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`p-3 rounded-md border text-center transition-all duration-300 ${
                          formData.budget_range === range
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 bg-white text-gray-800 hover:border-blue-600'
                        }`}>
                          <span className="text-sm font-medium">{range}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message Field */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Requirements
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute left-3 top-3 w-4 h-4 text-gray-400 ${focusedField === 'message' ? 'text-blue-600' : ''}`} />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField('')}
                      rows="4"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:ring-0 transition-all duration-300 bg-white text-gray-800 placeholder-gray-400 resize-none"
                      placeholder="Tell us about your specific requirements, preferred location, timeline, etc."
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white font-medium py-3 px-6 rounded-md hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-500 mt-3">
                  Your information is secure and will not be shared with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;