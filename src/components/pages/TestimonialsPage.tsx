import React, { useState } from 'react';
import { Star, MessageSquare, Check, Plus, AlertCircle, Quote } from 'lucide-react';
import { Testimonial } from '../../types';

interface TestimonialsPageProps {
  testimonials: Testimonial[];
  onSubmitReview: (review: Omit<Testimonial, 'id' | 'date'>) => void;
}

export default function TestimonialsPage({ testimonials, onSubmitReview }: TestimonialsPageProps) {
  const [activeStarFilter, setActiveStarFilter] = useState<number | 'All'>('All');
  
  // Submit Review Form States
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [location, setLocation] = useState('');
  const [serviceTag, setServiceTag] = useState('Emergency Plumbing');
  const [reviewText, setReviewText] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const servicesList = [
    'Emergency Plumbing',
    'Drain Cleaning',
    'Leak Detection',
    'Water Heater Repair & Installation',
    'Pipe Repair & Replacement',
    'Sewer Line Services',
    'Commercial Plumbing',
    'Residential Plumbing',
    'Bathroom Plumbing',
    'Kitchen Plumbing'
  ];

  const filteredTestimonials = activeStarFilter === 'All'
    ? testimonials
    : testimonials.filter(t => t.rating === activeStarFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!location.trim()) {
      setFormError('Please enter your neighborhood/city (e.g., Riverdale).');
      return;
    }
    if (!reviewText.trim()) {
      setFormError('Please write your review feedback text.');
      return;
    }

    onSubmitReview({
      author,
      location,
      rating,
      serviceTag,
      text: reviewText
    });

    setFormSubmitted(true);
    setAuthor('');
    setLocation('');
    setReviewText('');
    setFormError('');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16 animate-fadeIn text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title / Hero Summary */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
              Community Satisfaction Logs
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 mt-3 leading-tight">
              Customer Success Stories &amp; Reviews
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
              Read transparent feedback from local home and commercial property owners in Metro City and verify our high quality.
            </p>
          </div>
          
          <button 
            onClick={() => {
              setShowForm(!showForm);
              setFormSubmitted(false);
            }}
            className="bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-sm px-5 py-3 rounded-lg shadow-md transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
            id="write-review-btn"
          >
            <Plus className="w-4 h-4" />
            Write A Review
          </button>
        </div>

        {/* Submit Review Dropdown Drawer Form */}
        {showForm && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md max-w-2xl mx-auto text-left relative overflow-hidden animate-slideDown">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-accent-500" />
            
            <div className="mb-6">
              <h2 className="font-display text-lg font-bold text-slate-900">Write Your Honest Review</h2>
              <p className="text-xs text-slate-500 mt-1">We value your constructive feedback to maintain exceptional water-tight plumbing quality.</p>
            </div>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-center space-y-4 py-8">
                <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900">Thank You For Your Review!</h4>
                  <p className="text-xs text-slate-500 mt-1">Your feedback has been published and added live to our reviews index below instantly.</p>
                </div>
                <button 
                  onClick={() => setShowForm(false)}
                  className="bg-white border border-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-md font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Your Full Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      id="review-form-author"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Neighborhood / City Location</label>
                    <input 
                      type="text"
                      placeholder="e.g. Riverdale"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      id="review-form-location"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Service Received</label>
                    <select
                      value={serviceTag}
                      onChange={(e) => setServiceTag(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all cursor-pointer"
                      id="review-form-service"
                    >
                      {servicesList.map((s, idx) => (
                        <option key={idx} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Star Rating Recommendation</label>
                    <div className="flex gap-1 bg-slate-50 p-2.5 border border-slate-200 rounded-lg justify-center sm:justify-start">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          className="text-amber-400 focus:outline-none cursor-pointer p-0.5"
                          id={`review-form-star-${starVal}`}
                        >
                          <Star className={`w-6 h-6 ${rating >= starVal ? 'fill-current' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Your Feedback Review Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your plumbing diagnostic service, technician attitude, flat rate compliance, and results..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-sans"
                    id="review-form-text"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-transparent border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs px-5 py-2.5 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-xs px-6 py-2.5 rounded-lg shadow-md transition-colors"
                    id="review-form-submit"
                  >
                    Publish Review Live
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Testimonials Filter Header & Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Filtering Verified Customer Feedback
            </h3>
            
            {/* Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 no-scrollbar max-w-full">
              {['All', 5, 4, 3].map((filterVal, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStarFilter(filterVal as any)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                    activeStarFilter === filterVal
                      ? 'bg-primary-600 border-primary-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                  id={`review-filter-${filterVal}`}
                >
                  {filterVal === 'All' ? 'Show All Stars' : `${filterVal} ★ Only`}
                </button>
              ))}
            </div>
          </div>

          {/* Testimonials Review Feed */}
          {filteredTestimonials.length === 0 ? (
            <div className="bg-white border border-slate-150 p-12 text-center rounded-2xl space-y-3">
              <span className="text-slate-400 block text-4xl">★</span>
              <p className="text-slate-600 text-sm font-semibold">No reviews matching this specific star rating filter today.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTestimonials.map((t) => (
                <div 
                  key={t.id}
                  className="bg-white border border-slate-150 rounded-2xl p-6 sm:p-8 hover-premium-lift shadow-xs relative flex flex-col justify-between"
                  id={`review-feed-card-${t.id}`}
                >
                  <Quote className="w-10 h-10 text-primary-100/50 absolute top-4 right-4 rotate-180 pointer-events-none" />
                  
                  <div className="space-y-4">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-slate-700 italic text-xs sm:text-sm leading-relaxed font-sans relative z-10">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-slate-100 flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-display font-bold text-slate-900 leading-none">{t.author}</h4>
                      <span className="text-[10px] text-slate-400 mt-1 block">📍 {t.location} • Verified Client</span>
                    </div>
                    <span className="bg-primary-50 text-primary-700 border border-primary-100 text-[10px] font-bold px-2.5 py-1 rounded-sm">
                      🛠️ {t.serviceTag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
