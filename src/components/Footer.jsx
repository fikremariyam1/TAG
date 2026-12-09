import React from 'react';
import { GARAGE_INFO } from '../data/garageData';
import { GUIDE_ARTICLES, SERVICE_PAGES } from '../data/seoData';
import {
  Phone,
  MapPin,
  MessageSquare,
  ArrowUp,
  ShieldCheck,
  Clock,
  ExternalLink,
  Mail,
  Globe
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from './OptimizedImage';

export default function Footer({ onBookClick }) {
  const { language, t } = useLanguage();
  const { navigate } = useRouter();

  const homeBase = language === 'am' ? '/am/' : '/';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    navigate(target);
  };

  const navLinks = [
    { name: t.nav.home, href: homeBase },
    { name: t.nav.about, href: `${homeBase}#about` },
    { name: t.nav.services, href: '/services/' },
    { name: t.nav.workshop, href: `${homeBase}#workshop` },
    { name: language === 'am' ? 'መመሪያዎች' : 'Maintenance Guides', href: '/guides/' },
    { name: t.nav.contact, href: `${homeBase}#contact` }
  ];

  return (
    <footer className="bg-garage-dark text-white border-t border-garage-border relative">
      {/* Blue accent line across top of footer */}
      <div className="h-1 bg-gradient-to-r from-garage-blue via-garage-blue/70 to-garage-blueDark"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          {/* Brand Logo & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <a href={homeBase} onClick={(e) => handleLinkClick(e, homeBase)} className="inline-block focus:outline-none">
              <OptimizedImage
                src="/images/logo.png"
                webp="/images/logo.webp"
                alt="Tadesse Asfaw Getahun Garage logo"
                width={512}
                height={171}
                sizes="180px"
                className="h-14 w-auto object-contain block"
              />
            </a>

            <p className="text-garage-silver text-sm leading-relaxed">
              {t.footer.desc}
            </p>

            <div className="pt-2 text-xs text-garage-muted space-y-2">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-garage-blue flex-shrink-0" />
                <span>{t.footer.slogan}</span>
              </p>
              <div className="flex items-start gap-2 text-garage-silverLight font-medium">
                <Clock className="w-4 h-4 text-garage-blue flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-semibold">{t.footer.openingHoursTitle}</span>
                  <span className="text-garage-silver">{GARAGE_INFO.openingHoursDisplay}</span>
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={language === 'en' ? '/am/' : '/'}
                  onClick={(e) => handleLinkClick(e, language === 'en' ? '/am/' : '/')}
                  className="inline-flex items-center gap-1.5 text-garage-blue hover:underline font-medium"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'በአማርኛ ይመልከቱ (Amharic)' : 'View English Version'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold italic text-xl tracking-wider uppercase text-white border-b border-garage-border pb-2">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-garage-silver hover:text-garage-blue transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="font-heading font-bold italic text-base tracking-wider uppercase text-white pt-3 border-b border-garage-border pb-1.5">
              {language === 'am' ? 'ጠቃሚ መመሪያዎች' : 'Car Care Guides'}
            </h3>
            <ul className="space-y-1.5 text-xs">
              {GUIDE_ARTICLES.map((g) => (
                <li key={g.slug}>
                  <a
                    href={g.path}
                    onClick={(e) => handleLinkClick(e, g.path)}
                    className="text-garage-muted hover:text-garage-blue transition-colors block truncate"
                  >
                    {g.h1}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Service Pages (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-bold italic text-xl tracking-wider uppercase text-white border-b border-garage-border pb-2">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {SERVICE_PAGES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    onClick={(e) => handleLinkClick(e, service.path)}
                    className="text-garage-silver hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate">{service.name}</span>
                    <span className="text-[10px] text-garage-muted group-hover:text-garage-blue">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-bold italic text-xl tracking-wider uppercase text-white border-b border-garage-border pb-2">
              {t.footer.contactTitle}
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href={`tel:${GARAGE_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 text-white hover:text-garage-blue transition-colors font-medium group"
              >
                <Phone className="w-4 h-4 text-garage-blue flex-shrink-0" />
                <span className="group-hover:underline">{GARAGE_INFO.phone}</span>
              </a>

              <a
                href={GARAGE_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                <span>WhatsApp: {GARAGE_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${GARAGE_INFO.email}`}
                className="flex items-center gap-2.5 text-garage-silver hover:text-garage-blue transition-colors font-medium group"
              >
                <Mail className="w-4 h-4 text-garage-blue flex-shrink-0" />
                <span className="truncate group-hover:underline">{GARAGE_INFO.email}</span>
              </a>

              <a
                href={GARAGE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-garage-silver hover:text-white transition-colors group pt-1"
              >
                <MapPin className="w-4 h-4 text-garage-blue flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium group-hover:underline">
                    {GARAGE_INFO.fullAddress}
                  </span>
                  <span className="text-[11px] text-garage-silver flex items-center gap-1 mt-0.5">
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-garage-blue" />
                  </span>
                </div>
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={onBookClick}
                className="w-full py-2.5 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic text-base tracking-wider uppercase transition-all"
              >
                {t.footer.btnBook}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-garage-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-garage-muted">
          <div>
            © {new Date().getFullYear()} <strong>{GARAGE_INFO.name}</strong> • {GARAGE_INFO.fullAddress}. {t.footer.rights}
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-garage-muted">
              {GARAGE_INFO.openingHoursDisplay}
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded bg-garage-surface hover:bg-garage-charcoal text-garage-silver hover:text-garage-blue border border-garage-border transition-colors flex items-center gap-1.5"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="text-[11px]">{t.footer.top}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
