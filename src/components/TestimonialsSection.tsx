import React, { useState, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare, Check } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  setCurrentPage: (page: string) => void;
}

export default function TestimonialsSection({ testimonials, setCurrentPage }: TestimonialsSectionProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const beforeAfterContainerRef = useRef<HTMLDivElement>(null);

  const handleNextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Touch and drag calculations for Before/After interactive slider
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="py-20 bg-white border-b border-slate-100" id="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest bg-accent-50 px-3 py-1 rounded-full">
            Real Customer Proof
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
            Loved By Over 340+ Local Families
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Don&apos;t just take our word for it—read real feedback from home and business owners in Metro City. Every review is connected to a real plumbing job we completed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Before/After Visualizer */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                See Our Craftsmen In Action
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-6">
                Drag the center slider left and right to compare a severely clogged cast-iron drain pipe (Before) with our pristine high-pressure hydro-jetted pipe restoration (After).
              </p>

              {/* Before/After Interactive Image Container */}
              <div 
                ref={beforeAfterContainerRef}
                className="relative h-64 w-full rounded-xl overflow-hidden select-none border border-slate-200 shadow-md"
              >
                {/* AFTER image (Underneath/Background) */}
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600" 
                  alt="Hydro-jetted Clean Pipe" 
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute right-4 bottom-4 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-1 rounded-xs tracking-wider uppercase z-20">
                  After Hydro-Jetting
                </div>

                {/* BEFORE image (In front, clipped by width percentage) */}
                <div 
                  className="absolute inset-0 h-full overflow-hidden border-r-2 border-white z-10"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&q=80&w=600" 
                    alt="Clogged Rusty Pipe" 
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    style={{ width: beforeAfterContainerRef.current?.getBoundingClientRect().width || 400, maxWidth: 'none' }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute left-4 bottom-4 bg-red-600/95 text-white text-[10px] font-black px-2.5 py-1 rounded-xs tracking-wider uppercase z-20">
                    Before (Solid Grease Root Block)
                  </div>
                </div>

                {/* SLIDER HANDLEBAR (Vertical handle) */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-25 shadow-lg flex items-center justify-center"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="w-8 h-8 rounded-full bg-primary-600 border-2 border-white text-white flex items-center justify-center shadow-lg transform -translate-x-1/2 pointer-events-none">
                    <span className="text-[10px] font-bold">↔</span>
                  </div>
                </div>

                {/* Transparent Input range overlay on top to handle touch events smoothly */}
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sliderPosition} 
                  onChange={handleSliderChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  aria-label="Before/After Slider"
                />
              </div>

              {/* Verified results list */}
              <div className="mt-5 space-y-2.5 text-xs text-slate-600 font-semibold">
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-50 text-emerald-600 p-0.5 rounded-full border border-emerald-200">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Roots 100% extracted with no yard excavation required</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-50 text-emerald-600 p-0.5 rounded-full border border-emerald-200">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Water flow pressure restored from 8 GPM to 55 GPM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google reviews slider */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Live Google Review Header Badge */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3.5">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-sm">
                  {/* Google Custom Mock Logo */}
                  <span className="font-display font-extrabold text-lg tracking-tight">
                    <span className="text-blue-600">G</span>
                    <span className="text-red-500">o</span>
                    <span className="text-yellow-500">o</span>
                    <span className="text-blue-600">g</span>
                    <span className="text-green-500">l</span>
                    <span className="text-red-500">e</span>
                  </span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 leading-tight">Verified Business Reviews</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="flex text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span className="text-xs text-slate-600 font-bold">4.9/5 Average Rating</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => {
                  setCurrentPage('testimonials');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-lg shadow-xs cursor-pointer whitespace-nowrap"
              >
                Read All Reviews
              </button>
            </div>

            {/* Testimonials Review Slider Container */}
            <div className="relative bg-slate-50/50 rounded-2xl border border-slate-100 p-8 space-y-6">
              
              {/* Quote Mark Decoration */}
              <Quote className="w-10 h-10 text-primary-200 absolute -top-5 -left-2 rotate-180" />

              {/* Review Text */}
              <div className="space-y-4 relative z-10">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: testimonials[activeReviewIdx]?.rating || 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed">
                  &ldquo;{testimonials[activeReviewIdx]?.text}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-200/50">
                  <div>
                    <h5 className="font-display font-bold text-slate-900 leading-none">
                      {testimonials[activeReviewIdx]?.author}
                    </h5>
                    <span className="text-[11px] text-slate-500 font-medium block mt-1">
                      📍 {testimonials[activeReviewIdx]?.location} • Verified Homeowner
                    </span>
                  </div>
                  <span className="bg-primary-50 text-primary-700 border border-primary-100 text-[10px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                    🛠️ {testimonials[activeReviewIdx]?.serviceTag}
                  </span>
                </div>
              </div>

              {/* Sliders Arrow Controls */}
              <div className="flex justify-end gap-2.5">
                <button 
                  onClick={handlePrevReview}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 w-9 h-9 rounded-full flex items-center justify-center shadow-xs cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNextReview}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 w-9 h-9 rounded-full flex items-center justify-center shadow-xs cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
