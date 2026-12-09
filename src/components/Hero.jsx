import React from 'react';
import { ArrowRight, Calendar, MapPin, MessageSquare } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';

export default function Hero({ onBookClick }) {
  const { language, t } = useLanguage();

  const heroAlt =
    language === 'am'
      ? 'ታደሰ አስፋው ጌታሁን ጋራዥ በጎንደር ቀበሌ 15 የተሽከርካሪ ጥገና እና ሰርቪስ ግቢ'
      : 'Tadesse Asfaw Getahun Garage automotive workshop in Kebele 15, Gondar, Ethiopia';

  return (
    <section id="home" className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center bg-garage-dark overflow-hidden">
      {/* Background Photography from /images/hero.webp with dark overlay */}
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          src="/images/hero.jpg"
          webp="/images/hero.webp"
          webp480="/images/hero-480w.webp"
          alt={heroAlt}
          width={768}
          height={1024}
          priority={true}
          sizes="100vw"
          className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.1] scale-105"
        />
        {/* Darkening overlays for high contrast text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-garage-dark via-garage-dark/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-garage-dark via-transparent to-garage-dark/70"></div>
        <div className="absolute inset-0 bg-carbon-mesh opacity-25"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="max-w-3xl">
          {/* Local Location Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface/90 border border-garage-border text-garage-silver text-xs font-semibold tracking-wider uppercase mb-5">
            <MapPin className="w-3.5 h-3.5 text-garage-blue flex-shrink-0" />
            <span>{t.hero.eyebrow}</span>
          </div>

          {/* Main Headline (Single H1 per page) */}
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold italic tracking-tight text-white uppercase leading-[1.1] sm:leading-[1.04] mb-6">
            <span className="block sm:inline">{t.hero.headlinePart1}</span>{' '}
            <span className="text-garage-blue block sm:inline">
              <span className="block sm:inline">{t.hero.headlinePart2A}</span>{' '}
              <span className="block sm:inline">{t.hero.headlinePart2B}</span>
            </span>
          </h1>

          {/* Supporting Paragraph */}
          <p className="text-base sm:text-xl text-garage-silver leading-relaxed max-w-2xl mb-10 font-normal">
            {t.hero.paragraph}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded bg-garage-red text-white font-heading font-bold italic text-lg uppercase tracking-wide hover:bg-garage-redDark active:scale-95 transition-all"
            >
              <Calendar className="w-5 h-5 text-white/90" />
              <span>{t.hero.btnBook}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={GARAGE_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-garage-surface/90 hover:bg-garage-surface text-garage-silver hover:text-garage-blue font-heading font-bold italic text-lg uppercase tracking-wide border border-garage-border hover:border-garage-blue transition-all"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>{t.hero.btnWhatsApp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative electric blue bottom accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-garage-blue via-garage-blue/60 to-transparent"></div>
    </section>
  );
}
