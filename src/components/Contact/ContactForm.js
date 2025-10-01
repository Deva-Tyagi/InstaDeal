'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import emailjs from 'emailjs-com';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitted(false);

    try {
      // Fetch IP address
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const { ip } = await ipResponse.json();

      // EmailJS configuration
      const templateParams = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        user_ip: ip,
      };

      await emailjs.send(
        'service_91dd84g', // Replace with your EmailJS service ID
        'template_ncabbum', // Replace with your EmailJS template ID
        templateParams,
        'FPyANi4X-1gUfsMCI' // Replace with your EmailJS public key
      );

      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => {
        router.push('/thankyou');
      }, 500); // Redirect after 2 seconds to show success message
    } catch (err) {
      setError('Something went wrong. Try again!');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-8 text-center">
        Contact <span className="text-blue-600">{'InstaDeal'}</span>
      </h1>
      <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200 animate-in fade-in duration-300">
        {submitted && (
          <div className="mb-6 text-blue-600 font-medium bg-blue-50 p-4 rounded-md text-center animate-in slide-in-from-top-2 duration-200">
            Thank you for contacting us! We&apos;ll get back to you soon.
          </div>
        )}
        {error && (
          <div className="mb-6 text-red-600 font-medium bg-red-50 p-4 rounded-md text-center animate-in slide-in-from-top-2 duration-200">
            {error.replace("'", "&apos;")}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-md p-3 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200"
                aria-label="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-md p-3 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200"
                aria-label="Your Email"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                id="phone"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full border border-gray-300 rounded-md p-3 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200"
                aria-label="Phone Number"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Enter your message"
                className="w-full border border-gray-300 rounded-md p-3 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all duration-200 h-36 resize-y"
                aria-label="Your Message"
              />
            </div>
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white py-3 px-8 rounded-md font-medium hover:bg-blue-700 transition-all duration-200 hover:shadow-md"
            >
              Send Inquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
