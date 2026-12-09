import React from 'react';
import { Calendar, ChevronRight, Clock, MapPin, MessageSquare, Phone } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { getServiceBySlug, GUIDE_ARTICLES } from '../data/seoData';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from '../components/OptimizedImage';

export default function GuideDetailPage({ article, onBookService }) {
  const { navigate } = useRouter();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const relatedServices = (article.relatedServiceSlugs || [])
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean);

  return (
    <article className="bg-garage-offwhite text-garage-charcoal">
      <section className="bg-garage-dark text-white py-14 lg:py-20 border-b border-garage-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-garage-silver mb-6">
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-garage-blue transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-garage-muted" />
            <a href="/guides/" onClick={(e) => handleLinkClick(e, '/guides/')} className="hover:text-garage-blue transition-colors">
              Guides
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-garage-muted" />
            <span className="text-white font-semibold" aria-current="page">
              {article.h1}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-garage-silver mb-4">
            <span className="px-2.5 py-1 rounded bg-garage-surface border border-garage-border text-garage-blue font-semibold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-garage-blue" />
              {article.readTime}
            </span>
            <span>•</span>
            <span>{GARAGE_INFO.name}, Gondar</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold italic uppercase tracking-tight text-white mb-5 leading-[1.1]">
            {article.h1}
          </h1>
          <p className="text-garage-silver text-base sm:text-lg leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded overflow-hidden border border-neutral-300 bg-garage-dark">
            <OptimizedImage
              src={article.heroImage}
              webp={article.heroWebp}
              webp480={article.heroWebp480}
              alt={article.heroAlt}
              width={article.heroWidth}
              height={article.heroHeight}
              priority={true}
              sizes="(max-width: 768px) 100vw, 800px"
              className="w-full h-72 sm:h-96 object-cover object-center"
            />
          </div>

          <div className="bg-white rounded p-7 sm:p-10 border border-neutral-300 space-y-8">
            {article.sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal mb-2.5">
                  {sec.heading}
                </h2>
                <p className="text-neutral-700 text-base leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* CTA Box */}
          <div className="bg-garage-charcoal text-white rounded p-7 sm:p-9 border border-garage-border">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase mb-3">
              Need an Inspection in Gondar?
            </h2>
            <p className="text-garage-silver text-sm sm:text-base mb-6">
              Visit <strong className="text-white">{GARAGE_INFO.name}</strong> at {GARAGE_INFO.fullAddress}. Open every day 8:00 AM – 6:00 PM.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onBookService('General Vehicle Maintenance')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic uppercase text-sm transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Vehicle Inspection</span>
              </button>
              <a
                href={`tel:${GARAGE_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-garage-surface border border-garage-border hover:border-garage-blue text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4 text-garage-blue" />
                <span>{GARAGE_INFO.phone}</span>
              </a>
              <a
                href={GARAGE_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={GARAGE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-garage-surface border border-garage-border text-garage-silver hover:text-white text-sm font-semibold"
              >
                <MapPin className="w-4 h-4 text-garage-blue" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div>
              <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal mb-4">
                Related Garage Services in Gondar
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedServices.map((s) => (
                  <a
                    key={s.slug}
                    href={s.path}
                    onClick={(e) => handleLinkClick(e, s.path)}
                    className="p-5 rounded bg-white border border-neutral-300 hover:border-garage-blue transition-colors"
                  >
                    <h3 className="font-heading font-bold italic text-lg uppercase text-garage-charcoal hover:text-garage-blue mb-1">
                      {s.name}
                    </h3>
                    <p className="text-xs text-neutral-600 line-clamp-2">{s.metaDescription}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* More Guides */}
          <div>
            <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal mb-4">
              More Automotive Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GUIDE_ARTICLES.filter((g) => g.slug !== article.slug).map((g) => (
                <a
                  key={g.slug}
                  href={g.path}
                  onClick={(e) => handleLinkClick(e, g.path)}
                  className="p-4 rounded bg-white border border-neutral-300 hover:border-garage-blue transition-colors"
                >
                  <span className="text-[11px] font-semibold uppercase text-garage-blue">{g.category}</span>
                  <h3 className="font-heading font-bold italic text-lg uppercase text-garage-charcoal mt-1">{g.h1}</h3>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
