'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV4UlS1Ehv87B7_HRdQWlKz8Jw13A0zxuiuQ&s",
      text: "The WP Estate team did an outstanding job helping me buy my first home. The high level of service.",
      name: "Susan Barkley",
      location: "USA"
    },
    {
      image: "https://i.pinimg.com/736x/be/a3/49/bea3491915571d34a026753f4a872000.jpg",
      text: "The WP Estate team delivered on that expectation and I would highly recommend their services.",
      name: "Jim Lorent",
      location: "UK"
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww",
      text: "The WP Estate team did an outstanding job helping me buy and create my first real estate website.",
      name: "Mika Gilmore",
      location: "DE"
    },
    {
      image: "https://media.istockphoto.com/id/2172873491/photo/university-student-and-man-in-portrait-outdoor-on-campus-with-book-for-education-learning-and.jpg?s=612x612&w=0&k=20&c=0jJ62Pxg9qWg2DKCl0pVQmN1j618h01SXJ7DGdlpsZM=",
      text: "The WP Estate team did an outstanding job helping me buy my first home. The high level of service.",
      name: "Susan Barkley",
      location: "IT"
    },
    {
      image: "https://i.pinimg.com/736x/cb/33/d8/cb33d80fe655e221ae05f41c8edd0cdb.jpg",
      text: "Professional service with exceptional attention to detail. Highly recommended for all real estate needs.",
      name: "Michael Chen",
      location: "AU"
    },
    {
      image: "https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg",
      text: "Outstanding customer service and expertise. Made the entire process smooth and stress-free.",
      name: "Emily Rodriguez",
      location: "CA"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentSlide + i) % testimonials.length;
      cards.push(testimonials[index]);
    }
    return cards;
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="text-sm text-gray-600 font-medium mb-3">Testimonial</div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end">
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800 leading-tight mb-6 lg:mb-0 max-w-2xl">
              What Clients Say About
              <br />
              <span className="text-blue-600">{'InstaDeal'}</span>
            </h2>
            <p className="text-gray-600 text-base leading-relaxed max-w-md">
              Clients across the UAE trust InstaDeal for exceptional service, 
              smooth transactions, and lasting relationships built on success and 
              satisfaction.
            </p>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${(currentSlide * 100) / 4}%)`
            }}
          >
            {testimonials.concat(testimonials).map((testimonial, index) => (
              <div
                key={index}
                className="w-1/4 flex-shrink-0 px-3"
              >
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 h-full border border-gray-200">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-300">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/150x150?text=Fallback+Image';
                        }}
                      />
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-blue-600 text-lg">★</span>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-600 text-center leading-relaxed mb-6 text-base">
                    {testimonial.text}
                  </p>

                  {/* Author Info */}
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-800 text-base mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-100 rounded-full shadow-sm flex items-center justify-center text-xl text-gray-600 hover:text-blue-600 hover:shadow-md transition-all duration-300 z-10"
          >
            ‹
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-100 rounded-full shadow-sm flex items-center justify-center text-xl text-gray-600 hover:text-blue-600 hover:shadow-md transition-all duration-300 z-10"
          >
            ›
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-6 gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-blue-600 scale-125' 
                  : 'bg-gray-400 hover:bg-blue-600/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
