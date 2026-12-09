import React, { useState } from 'react';
import { Wrench, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';

export default function About({ onBookClick }) {
  const { language, t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const aboutAlt =
    language === 'am'
      ? 'በጎንደር ቀበሌ 15 የሚገኘው የታደሰ አስፋው ጌታሁን ጋራዥ የተሽከርካሪ ጥገና አገልግሎት'
      : 'Service bay with hydraulic lift at Tadesse Asfaw Getahun Garage in Kebele 15, Gondar, Ethiopia';

  return (
    <section id="about" className="py-20 lg:py-28 bg-garage-offwhite text-garage-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Screen Grid or Full Width if Image Missing */}
        <div className={`grid grid-cols-1 ${!imageError ? 'lg:grid-cols-12' : 'max-w-4xl mx-auto'} gap-12 lg:gap-16 items-center`}>
          {/* Left Column: Workshop Photography & Visual Badge */}
          {!imageError && (
            <div className="lg:col-span-5 relative">
              <div className="relative rounded overflow-hidden border-2 border-white bg-garage-charcoal">
                <OptimizedImage
                  src="/images/about.jpg"
                  webp="/images/about.webp"
                  webp480="/images/about-480w.webp"
                  alt={aboutAlt}
                  width={768}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  onError={() => setImageError(true)}
                  className="w-full h-[450px] sm:h-[520px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-garage-dark/80 via-transparent to-transparent"></div>

                {/* Inset floating badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-garage-charcoal/95 border border-garage-border text-white backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-garage-blue text-white flex-shrink-0">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold italic text-base text-white uppercase tracking-wider">{t.about.floatingBadgeTitle}</h3>
                      <p className="text-xs text-garage-silver">{t.about.floatingBadgeDesc}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner Decorative Element */}
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-garage-blue rounded-tl pointer-events-none hidden sm:block"></div>
            </div>
          )}

          {/* Right Column: Text & Commitments */}
          <div className={!imageError ? 'lg:col-span-7' : 'w-full'}>
            {/* Category tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-silver/20 text-garage-charcoal font-semibold text-xs tracking-wider uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
              {t.about.tag}
            </div>

            {/* Section Headline */}
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight text-garage-charcoal mb-6 uppercase">
              {t.about.headingPart1} <br className="hidden sm:block" />
              <span className="text-garage-blue">{t.about.headingPart2}</span>
            </h2>

            {/* Intro paragraphs */}
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-6 font-normal">
              {t.about.p1}
            </p>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8">
              {t.about.p2}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-garage-red text-white font-heading font-bold italic text-base hover:bg-garage-redDark transition-all group"
              >
                <span>{t.about.btnSchedule}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-white text-neutral-800 font-heading font-bold italic text-base border border-neutral-300 hover:border-garage-blue hover:text-garage-blue transition-colors"
              >
                {t.about.btnViewServices}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
