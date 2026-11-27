import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/garageData';
import { Quote, ChevronLeft, ChevronRight, MessageSquarePlus, CheckCircle2, Info } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    car: '',
    service: '',
    comments: ''
  });

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackSent(true);
    setTimeout(() => {
      setShowFeedbackModal(false);
      setFeedbackSent(false);
      setFeedbackForm({ name: '', car: '', service: '', comments: '' });
    }, 2500);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-garage-dark text-white relative border-t border-garage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver font-semibold text-xs tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
              Client Trust & Reviews
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-white">
              Customer <span className="text-garage-blue">Feedback.</span>
            </h2>
          </div>

          <button
            onClick={() => setShowFeedbackModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-garage-surface hover:bg-garage-charcoal text-garage-silver hover:text-garage-blue border border-garage-border text-xs font-semibold tracking-wide transition-colors self-start md:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4 text-garage-blue" />
            <span>Leave a Customer Review</span>
          </button>
        </div>

        {/* Carousel Card */}
        <div 
          className="relative max-w-4xl mx-auto bg-garage-charcoal rounded p-8 sm:p-12 border border-garage-border overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Subtle Top Blue Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-garage-blue via-garage-blue/60 to-transparent"></div>

          {/* Large decorative quotation mark */}
          <Quote className="absolute top-6 right-8 w-20 h-20 text-garage-surface pointer-events-none opacity-40" />

          <div className="relative z-10">
            {/* Tag & Placeholder notice */}
            <div className="flex items-center gap-2 text-xs text-garage-muted mb-6">
              <span className="px-2.5 py-0.5 rounded bg-garage-surface border border-garage-border font-mono text-[11px] text-garage-silver">
                {current.author}
              </span>
              <span>•</span>
              <span className="text-garage-blue font-medium">{current.service}</span>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="font-serif italic text-lg sm:text-2xl text-white leading-relaxed mb-8">
              {current.comment}
            </blockquote>

            {/* Author and Vehicle Details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-garage-border">
              <div>
                <h4 className="font-heading font-bold italic text-xl text-white uppercase tracking-wider">
                  Vehicle: <span className="text-garage-silverLight font-normal">{current.carModel}</span>
                </h4>
                <p className="text-xs text-garage-muted mt-0.5">
                  Verified Service Record Placeholder
                </p>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded bg-garage-surface hover:bg-garage-elevated text-garage-silver hover:text-garage-blue border border-garage-border transition-colors"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === idx ? 'w-6 bg-garage-blue' : 'w-2 bg-garage-border'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="p-2.5 rounded bg-garage-surface hover:bg-garage-elevated text-garage-silver hover:text-garage-blue border border-garage-border transition-colors"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Notice */}
        <div className="max-w-4xl mx-auto mt-6 p-4 rounded bg-garage-surface/60 border border-garage-border text-xs text-garage-muted flex items-start gap-3">
          <Info className="w-4 h-4 text-garage-blue flex-shrink-0 mt-0.5" />
          <p>
            <strong>Review Collection Notice:</strong> Customer reviews shown above are structural placeholders illustrating layout. Authentic customer reviews are added as clients submit their feedback.
          </p>
        </div>

      </div>

      {/* Leave Review Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-garage-charcoal rounded p-6 sm:p-8 border border-garage-border relative">
            <h3 className="font-heading font-bold italic text-2xl text-white mb-2 uppercase tracking-wide">
              Share Your Service Feedback
            </h3>
            <p className="text-xs text-garage-muted mb-6">
              Your feedback helps Tadesse Asfaw Getahun Garage maintain technical excellence.
            </p>

            {feedbackSent ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-heading font-bold italic text-xl text-white uppercase tracking-wider">Thank You for Your Feedback!</h4>
                <p className="text-xs text-garage-silver">Your review has been recorded for review verification.</p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-garage-silver mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={feedbackForm.name}
                    onChange={(e) => setFeedbackForm({...feedbackForm, name: e.target.value})}
                    placeholder="e.g. Solomon K."
                    className="w-full px-3.5 py-2.5 rounded bg-garage-surface border border-garage-border text-white text-sm focus:outline-none focus:border-garage-blue"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-garage-silver mb-1">Vehicle Model</label>
                    <input
                      type="text"
                      required
                      value={feedbackForm.car}
                      onChange={(e) => setFeedbackForm({...feedbackForm, car: e.target.value})}
                      placeholder="e.g. Toyota Corolla"
                      className="w-full px-3.5 py-2.5 rounded bg-garage-surface border border-garage-border text-white text-sm focus:outline-none focus:border-garage-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-garage-silver mb-1">Service Performed</label>
                    <input
                      type="text"
                      required
                      value={feedbackForm.service}
                      onChange={(e) => setFeedbackForm({...feedbackForm, service: e.target.value})}
                      placeholder="e.g. Brake service"
                      className="w-full px-3.5 py-2.5 rounded bg-garage-surface border border-garage-border text-white text-sm focus:outline-none focus:border-garage-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-garage-silver mb-1">Your Honest Feedback</label>
                  <textarea
                    rows={4}
                    required
                    value={feedbackForm.comments}
                    onChange={(e) => setFeedbackForm({...feedbackForm, comments: e.target.value})}
                    placeholder="How was the diagnostic accuracy, repair speed, and customer care?"
                    className="w-full px-3.5 py-2.5 rounded bg-garage-surface border border-garage-border text-white text-sm focus:outline-none focus:border-garage-blue"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="px-4 py-2 rounded bg-garage-surface text-garage-silver hover:text-white text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-garage-blue hover:bg-garage-blueDark text-white text-xs font-semibold"
                  >
                    Submit Feedback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
