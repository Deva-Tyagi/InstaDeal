'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

// Visible cards per view
const VISIBLE = 4;

// Team data (10 members)
const teamMembers = [
  { id: 1, name: 'Esther Howard', title: 'Real Estate Broker', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV4UlS1Ehv87B7_HRdQWlKz8Jw13A0zxuiuQ&s' },
  { id: 2, name: 'Devon Lane', title: 'Real Estate Broker', image: 'https://i.pinimg.com/736x/be/a3/49/bea3491915571d34a026753f4a872000.jpg' },
  { id: 3, name: 'Wade Warren', title: 'Real Estate Broker', image: 'https://media.istockphoto.com/id/2172873491/photo/university-student-and-man-in-portrait-outdoor-on-campus-with-book-for-education-learning-and.jpg?s=612x612&w=0&k=20&c=0jJ62Pxg9qWg2DKCl0pVQmN1j618h01SXJ7DGdlpsZM=' },
  { id: 4, name: 'Floyd Miles', title: 'Real Estate Broker', image: 'https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg' },
  { id: 5, name: 'Jenny Wilson', title: 'Property Manager', image: 'https://media.istockphoto.com/id/2172873491/photo/university-student-and-man-in-portrait-outdoor-on-campus-with-book-for-education-learning-and.jpg?s=612x612&w=0&k=20&c=0jJ62Pxg9qWg2DKCl0pVQmN1j618h01SXJ7DGdlpsZM=' },
  { id: 6, name: 'Robert Fox', title: 'Senior Agent', image: 'https://i.pinimg.com/736x/cb/33/d8/cb33d80fe655e221ae05f41c8edd0cdb.jpg' },
  { id: 7, name: 'Marvin McKinney', title: 'Investment Advisor', image: 'https://media.istockphoto.com/id/2172873491/photo/university-student-and-man-in-portrait-outdoor-on-campus-with-book-for-education-learning-and.jpg?s=612x612&w=0&k=20&c=0jJ62Pxg9qWg2DKCl0pVQmN1j618h01SXJ7DGdlpsZM=' },
  { id: 8, name: 'Annette Black', title: 'Residential Specialist', image: 'https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg' },
  { id: 9, name: 'Brooklyn Simmons', title: 'Commercial Agent', image: 'https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg' },
  { id: 10, name: 'Jacob Jones', title: 'Luxury Properties', image: 'https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg' },
];

export default function TeamPage() {
  // Build an infinite list by cloning head/tail (N = VISIBLE) for seamless sliding
  const items = useMemo(() => {
    const head = teamMembers.slice(0, VISIBLE).map((m, i) => ({ ...m, _k: `h${i}` }));
    const tail = teamMembers.slice(-VISIBLE).map((m, i) => ({ ...m, _k: `t${i}` }));
    return [...tail, ...teamMembers, ...head];
  }, []);

  const totalReal = teamMembers.length;           // real items
  const startIndex = VISIBLE;                     // first real index
  const endIndex = VISIBLE + totalReal - 1;       // last real index

  const [index, setIndex] = useState(startIndex); // current position in items
  const [isAnimating, setIsAnimating] = useState(true);
  const hoverRef = useRef(false);

  // Measure card width in px based on viewport width / VISIBLE
  const viewportRef = useRef(null);
  const [cardW, setCardW] = useState(0);
  useEffect(() => {
    const calc = () => {
      if (viewportRef.current && typeof window !== 'undefined') {
        setCardW(viewportRef.current.clientWidth / VISIBLE);
      }
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  // Autoplay (move 1 card) with pause on hover
  useEffect(() => {
    const id = setInterval(() => {
      if (hoverRef.current) {
        setIndex((i) => i + 1);
        setIsAnimating(true);
      }
    }, 2000);
    return () => clearInterval(id);
  }, []);

  // Loop correction: after transition ends, jump without animation if on clones
  const onTransitionEnd = () => {
    if (index > endIndex) {
      setIsAnimating(false);
      setIndex(startIndex);       // jumped past last real -> snap back to first real
    } else if (index < startIndex) {
      setIsAnimating(false);
      setIndex(endIndex);         // jumped before first real -> snap to last real
    }
  };

  // Re-enable transition on next frame after a snap
  useEffect(() => {
    if (!isAnimating) {
      const r1 = requestAnimationFrame(() => {
        const r2 = requestAnimationFrame(() => setIsAnimating(true));
        return () => cancelAnimationFrame(r2);
      });
      return () => cancelAnimationFrame(r1);
    }
    return undefined;
  }, [isAnimating]);

  // Active dot among real items
  const activeDot = ((index - startIndex) % totalReal + totalReal) % totalReal;

  // Social icon paths (placeholders)
  const paths = [
    'M10 20v-6h4v6m-2-8a4 4 0 110-8 4 4 0 010 8',
    'M22.46 6c-.77.35-1.6.58-2.46.69',
    'M12.017 0C5.396 0 .029 5.367.029 11.987',
    'M12 2.163c3.204 0 3.584.012 4.85.07',
  ];

  return (
    <div className="min-h-screen w-full flex relative overflow-hidden bg-white">
      {/* Left 60% background */}
      <div className="w-[60%] relative bg-gray-100" />
      {/* Right 40% background image from /public */}
      <div
        className="w-[40%] relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/team-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gray-200/30" />
      </div>

      {/* Content overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-12 lg:px-16 py-12"
        onMouseEnter={() => { hoverRef.current = true; }}
        onMouseLeave={() => { hoverRef.current = false; }}
      >
        {/* Header */}
        <div className="mb-10 md:mb-12 z-10 w-full max-w-6xl">
          <div className="flex items-center justify-between w-full">
            <div>
              <p className="text-blue-600 text-base md:text-lg font-medium mb-2">
                View all {totalReal} Agents
              </p>
              <h1 className="text-gray-800 text-3xl md:text-5xl font-semibold">
                Meet Properties Agents
              </h1>
            </div>
          </div>
        </div>

        {/* Viewport shows 4 cards; track moves 1 card (cardW px) each step */}
        <div ref={viewportRef} className="relative w-full max-w-6xl mb-8 overflow-hidden">
          <div
            onTransitionEnd={onTransitionEnd}
            className="flex"
            style={{
              transform: `translate3d(-${index * cardW}px, 0, 0)`,
              transition: isAnimating ? 'transform 650ms cubic-bezier(0.22, 0.61, 0.36, 1)' : 'none',
              willChange: 'transform',
            }}
          >
            {items.map((m, i) => {
              const key = `${m.id}-${m._k ?? 'o'}-${i}`;
              return (
                <div
                  key={key}
                  className="shrink-0 px-2 md:px-3"
                  style={{ flex: `0 0 ${100 / VISIBLE}%` }}
                >
                  <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow h-full border border-gray-200">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 md:w-24 md:h-24 mb-4 rounded-full overflow-hidden">
                        <Image
                          src={m.image}
                          alt={m.name}
                          width={96}
                          height={96}
                          className="w-20 h-20 md:w-24 md:h-24 object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Fallback+Image';
                          }}
                        />
                      </div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 text-center">{m.name}</h3>
                      <p className="text-gray-600 text-sm text-center">{m.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots for real items */}
        <div className="flex space-x-3 z-10">
          {Array.from({ length: totalReal }).map((_, i) => (
            <button
              key={`dot-${i}`}
              type="button"
              onClick={() => setIndex(startIndex + i)}
              className={`w-3.5 h-3.5 rounded-full transition-colors ${activeDot === i ? 'bg-blue-600' : 'bg-gray-400'}`}
              aria-label={`Go to card ${i + 1}`}
            />
          ))}
        </div>

        {/* Social icons */}
        <div className="absolute right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-10">
          {paths.map((d, i) => (
            <div key={`soc-${i}`} className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d={d} />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
