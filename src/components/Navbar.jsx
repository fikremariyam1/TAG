import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Clock, Globe } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from './OptimizedImage';

export default function Navbar({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { route, navigate } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const homeBase = language === 'am' ? '/am/' : '/';
  const isHome = route.type === 'home';

  const navLinks = [
    { name: t.nav.home, href: homeBase, target: homeBase },
    { name: t.nav.about, href: `${homeBase}#about`, target: `${homeBase}#about` },
    { name: t.nav.services, href: isHome ? '#services' : '/services/', target: isHome ? `${homeBase}#services` : '/services/' },
    { name: t.nav.workshop, href: `${homeBase}#workshop`, target: `${homeBase}#workshop` },
    { name: language === 'am' ? 'መመሪያዎች' : 'Guides', href: '/guides/', target: '/guides/' },
    { name: t.nav.contact, href: `${homeBase}#contact`, target: `${homeBase}#contact` }
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(link.target);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(homeBase);
  };

  const handleLangClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    toggleLanguage();
  };

  const alternateLangHref = language === 'en' ? '/am/' : '/';

  return (
    <>
      {/* Top bar */}
      <div className="bg-garage-dark text-garage-silver text-xs py-2 px-4 border-b border-garage-border hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center whitespace-nowrap">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-garage-silver">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {t.topAnnouncement}
            </span>
            <span className="text-neutral-600">|</span>
            <span className="flex items-center gap-1.5 text-garage-silverLight font-medium">
              <Clock className="w-3.5 h-3.5 text-garage-blue" />
              <span>{t.openingHours}</span>
            </span>
          </div>
          <span className="text-garage-silverLight font-medium">
            {GARAGE_INFO.fullAddress}
          </span>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-garage-charcoal/95 backdrop-blur-md py-2.5 border-b border-garage-border'
            : 'bg-garage-charcoal py-3.5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <a
              href={homeBase}
              onClick={handleLogoClick}
              className="flex items-center flex-shrink-0 focus:outline-none"
              aria-label="Tadesse Asfaw Getahun Garage Home"
            >
              <OptimizedImage
                src="/images/logo.png"
                webp="/images/logo.webp"
                alt="Tadesse Asfaw Getahun Garage logo"
                width={512}
                height={171}
                priority={true}
                sizes="180px"
                className="h-12 sm:h-14 w-auto object-contain block"
              />
            </a>

            {/* Desktop Navigation Links */}
            <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 lg:gap-6 flex-shrink-0">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className="whitespace-nowrap text-sm font-medium text-garage-silver hover:text-garage-blue transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-garage-blue transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
              <a
                href={alternateLangHref}
                onClick={handleLangClick}
                hrefLang={language === 'en' ? 'am' : 'en'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-garage-surface hover:bg-garage-elevated text-garage-silver hover:text-white text-xs font-semibold tracking-wide border border-garage-border hover:border-garage-blue/50 transition-all"
                aria-label="Switch language between English and Amharic"
              >
                <Globe className="w-3.5 h-3.5 text-garage-blue" />
                <span>{language === 'en' ? 'አማርኛ' : 'EN'}</span>
              </a>

              <a
                href={`tel:${GARAGE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-garage-surface hover:bg-garage-elevated text-garage-silver hover:text-garage-blue text-xs font-semibold tracking-wide border border-garage-border hover:border-garage-blue/50 transition-all"
                title={`Call ${GARAGE_INFO.phone}`}
              >
                <Phone className="w-3.5 h-3.5 text-garage-blue" />
                <span className="whitespace-nowrap">{t.call}</span>
              </a>

              <button
                onClick={onBookClick}
                className="relative inline-flex items-center justify-center gap-2 px-5 py-2 rounded bg-garage-red text-white text-xs font-semibold tracking-wide hover:bg-garage-redDark active:scale-95 transition-all focus:outline-none"
              >
                <Calendar className="w-4 h-4" />
                <span className="whitespace-nowrap">{t.bookAppointment}</span>
              </button>
            </div>

            {/* Mobile / Tablet (< 1280px) Controls */}
            <div className="flex xl:hidden items-center gap-2">
              <a
                href={alternateLangHref}
                onClick={handleLangClick}
                hrefLang={language === 'en' ? 'am' : 'en'}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-garage-surface border border-garage-border text-xs font-semibold text-garage-silver hover:text-white"
                aria-label="Switch language"
              >
                <Globe className="w-3.5 h-3.5 text-garage-blue" />
                <span>{language === 'en' ? 'አማ' : 'EN'}</span>
              </a>

              <a
                href={`tel:${GARAGE_INFO.phoneRaw}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-garage-surface border border-garage-border text-xs font-semibold text-garage-silver hover:text-garage-blue"
                aria-label="Call Garage"
              >
                <Phone className="w-3.5 h-3.5 text-garage-blue" />
                <span>{t.call}</span>
              </a>

              <button
                onClick={onBookClick}
                className="px-3 py-1.5 rounded bg-garage-red text-white text-xs font-semibold"
              >
                {t.bookAppointment.split(' ')[0]}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded bg-garage-surface text-garage-silver hover:text-white border border-garage-border focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-garage-dark/98 backdrop-blur-xl border-b border-garage-border px-4 pt-3 pb-6 space-y-3 mt-3 animate-fade-in">
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-garage-surface border border-garage-border text-xs text-garage-silverLight">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-garage-blue flex-shrink-0" />
                <span>{t.openingHours}</span>
              </span>

              <a
                href={alternateLangHref}
                onClick={handleLangClick}
                className="px-2 py-0.5 rounded bg-garage-charcoal border border-garage-border text-[11px] font-bold text-garage-blue"
              >
                {language === 'en' ? 'አማርኛ' : 'English'}
              </a>
            </div>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className="px-3 py-2.5 rounded text-base font-medium text-garage-silver hover:text-garage-blue hover:bg-garage-surface transition-colors whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-garage-border space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded bg-garage-red text-white font-semibold text-sm"
              >
                <Calendar className="w-4 h-4" />
                {t.bookAppointment}
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`tel:${GARAGE_INFO.phoneRaw}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded bg-garage-surface text-white border border-garage-border hover:text-garage-blue"
                >
                  <Phone className="w-3.5 h-3.5 text-garage-blue" />
                  {t.call}
                </a>
                <a
                  href={GARAGE_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/40 font-semibold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
