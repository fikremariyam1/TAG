import React from 'react';
import { ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, ExternalLink, MapPin, MessageSquare, Phone, Wrench } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { getGuideBySlug, getServiceBySlug, SERVICE_PAGES } from '../data/seoData';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from '../components/OptimizedImage';

export default function ServiceDetailPage({ service, onBookService }) {
  const { navigate } = useRouter();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const relatedServices = (service.relatedServices || [])
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean);

  const relatedGuides = (service.relatedGuides || [])
    .map((slug) => getGuideBySlug(slug))
    .filter(Boolean);

  return (
    <article className="bg-garage-offwhite text-garage-charcoal">
      {/* Hero Banner */}
      <section className="bg-garage-dark text-white py-14 lg:py-20 border-b border-garage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-garage-silver mb-6">
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-garage-blue transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-garage-muted" />
            <a href="/services/" onClick={(e) => handleLinkClick(e, '/services/')} className="hover:text-garage-blue transition-colors">
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-garage-muted" />
            <span className="text-white font-semibold" aria-current="page">
              {service.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver text-xs font-semibold tracking-wider uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold italic uppercase tracking-tight text-white mb-5 leading-[1.08]">
                {service.h1}
              </h1>

              <p className="text-garage-silver text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                {service.lead}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={() => onBookService(service.bookingValue)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic text-base uppercase tracking-wide transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book {service.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${GARAGE_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-garage-surface hover:bg-garage-elevated text-white border border-garage-border hover:border-garage-blue font-heading font-bold italic text-base uppercase tracking-wide transition-colors"
                >
                  <Phone className="w-4 h-4 text-garage-blue" />
                  <span>Call {GARAGE_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded overflow-hidden border border-garage-border bg-garage-charcoal">
                <OptimizedImage
                  src={service.heroImage}
                  webp={service.heroWebp}
                  webp480={service.heroWebp480}
                  alt={service.heroAlt}
                  width={service.heroWidth}
                  height={service.heroHeight}
                  priority={true}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* What's Included */}
            <div className="bg-white rounded p-7 sm:p-9 border border-neutral-300">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase text-garage-charcoal mb-5">
                What This Service Includes
              </h2>
              <ul className="space-y-3.5">
                {service.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700">
                    <CheckCircle2 className="w-5 h-5 text-garage-blue flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Signs */}
            <div className="bg-white rounded p-7 sm:p-9 border border-neutral-300">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase text-garage-charcoal mb-5">
                Signs Your Vehicle Needs {service.name}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-neutral-700">
                {service.whenToVisit.map((sign, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Wrench className="w-4 h-4 text-garage-red flex-shrink-0 mt-1" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Local Context */}
            <div className="bg-garage-charcoal text-white rounded p-7 sm:p-9 border border-garage-border">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase text-white mb-4">
                Serving Drivers in Gondar &amp; Across Ethiopia
              </h2>
              <p className="text-garage-silver text-sm sm:text-base leading-relaxed mb-6">
                {service.localContext}
              </p>
              <p className="text-garage-silver text-sm leading-relaxed">
                Visit <strong className="text-white">{GARAGE_INFO.name}</strong> at{' '}
                <strong className="text-white">{GARAGE_INFO.fullAddress}</strong>, open every day from 8:00 AM to 6:00 PM.
              </p>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal mb-4">
                  Related Automotive Services in Gondar
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedServices.map((rel) => (
                    <a
                      key={rel.slug}
                      href={rel.path}
                      onClick={(e) => handleLinkClick(e, rel.path)}
                      className="p-5 rounded bg-white border border-neutral-300 hover:border-garage-blue transition-colors group"
                    >
                      <h3 className="font-heading font-bold italic text-lg uppercase text-garage-charcoal group-hover:text-garage-blue mb-1">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-neutral-600 line-clamp-2">{rel.metaDescription}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Related Guides */}
            {relatedGuides.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal mb-4">
                  Helpful Vehicle Care Guides
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedGuides.map((g) => (
                    <a
                      key={g.slug}
                      href={g.path}
                      onClick={(e) => handleLinkClick(e, g.path)}
                      className="p-5 rounded bg-white border border-neutral-300 hover:border-garage-blue transition-colors group"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-garage-blue">
                        {g.category}
                      </span>
                      <h3 className="font-heading font-bold italic text-lg uppercase text-garage-charcoal group-hover:text-garage-blue mt-1 mb-1">
                        {g.h1}
                      </h3>
                      <p className="text-xs text-neutral-600">{g.excerpt}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar NAP & CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-garage-charcoal text-white rounded p-7 border border-garage-border space-y-5 sticky top-24">
              <h2 className="font-heading text-2xl font-bold italic uppercase text-white">
                Visit Our Gondar Workshop
              </h2>

              <div className="space-y-4 text-sm text-garage-silver">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-garage-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">{GARAGE_INFO.name}</strong>
                    <span>{GARAGE_INFO.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-garage-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Phone</strong>
                    <a href={`tel:${GARAGE_INFO.phoneRaw}`} className="hover:text-garage-blue underline">
                      {GARAGE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-garage-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Opening Hours</strong>
                    <span>{GARAGE_INFO.hoursSchedule}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => onBookService(service.bookingValue)}
                  className="w-full py-3 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic uppercase tracking-wide text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Appointment</span>
                </button>

                <a
                  href={GARAGE_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold italic uppercase tracking-wide text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={GARAGE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded bg-garage-surface hover:bg-garage-elevated text-white border border-garage-border text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-garage-blue" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-garage-silver" />
                </a>
              </div>

              <div className="pt-4 border-t border-garage-border">
                <h3 className="text-xs font-bold uppercase tracking-wider text-garage-muted mb-2.5">
                  All Service Pages
                </h3>
                <ul className="space-y-1.5 text-xs">
                  {SERVICE_PAGES.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={item.path}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className={`block py-1 transition-colors ${
                          item.slug === service.slug
                            ? 'text-garage-blue font-bold'
                            : 'text-garage-silver hover:text-white'
                        }`}
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}
