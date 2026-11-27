import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ServiceProcess({ onBookClick }) {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-20 lg:py-28 bg-garage-charcoal text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver font-semibold text-xs tracking-wider uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
            {t.process.tag}
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-white mb-4">
            {t.process.headingPart1} <span className="text-garage-blue">{t.process.headingPart2}</span>
          </h2>

          <p className="text-garage-silver text-base sm:text-lg leading-relaxed">
            {t.process.subhead}
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative">
          
          {/* Horizontal Connecting Track for Desktop */}
          <div className="hidden lg:block absolute top-28 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-garage-border via-garage-blue/70 to-garage-border z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.process.steps.map((step) => {
              return (
                <div
                  key={step.step}
                  className="group relative bg-garage-surface rounded p-7 border border-garage-border hover:border-garage-blue transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Step number badge */}
                  {/* Step Header */}
                  <div className="mb-6">
                    <span className="font-heading font-bold italic text-5xl text-garage-silver/30 group-hover:text-garage-blue transition-colors">
                      {step.step}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div>
                    <h3 className="font-heading font-bold italic text-xl text-white group-hover:text-garage-blue transition-colors mb-2.5 uppercase tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-garage-silver text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Process CTA: Primary button stays red */}
        <div className="mt-14 text-center">
          <button
            onClick={onBookClick}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic text-base transition-all group"
          >
            <span>{t.process.btnStart}</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
