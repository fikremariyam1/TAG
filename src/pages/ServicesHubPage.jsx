import React from 'react';
import { ArrowRight, Calendar, ChevronRight, Phone } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { GUIDE_ARTICLES, SERVICE_PAGES, SERVICES_HUB_SEO } from '../data/seoData';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from '../components/OptimizedImage';

export default function ServicesHubPage({ onBookService }) {
  const { navigate } = useRouter();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="bg-garage-offwhite text-garage-charcoal">
      <section className="bg-garage-dark text-white py-14 lg:py-20 border-b border-garage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-garage-silver mb-6">
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-garage-blue transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-garage-muted" />
            <span className="text-white font-semibold" aria-current="page">
              Services
            </span>
          </nav>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold italic uppercase tracking-tight text-white mb-4 max-w-4xl">
            {SERVICES_HUB_SEO.h1}
          </h1>
          <p className="text-garage-silver text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            Visit {GARAGE_INFO.name} at {GARAGE_INFO.fullAddress} for honest, thorough automotive repairs, computerized diagnostics, and preventive maintenance across all vehicle makes and models.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onBookService('General Vehicle Maintenance')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic uppercase text-sm tracking-wide transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </button>
            <a
              href={`tel:${GARAGE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-garage-surface border border-garage-border hover:border-garage-blue text-white font-heading font-bold italic uppercase text-sm tracking-wide transition-colors"
            >
              <Phone className="w-4 h-4 text-garage-blue" />
              <span>{GARAGE_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PAGES.map((s) => (
              <article
                key={s.slug}
                className="bg-white rounded border border-neutral-300 overflow-hidden flex flex-col justify-between hover:border-garage-blue transition-colors group"
              >
                <div>
                  <a href={s.path} onClick={(e) => handleLinkClick(e, s.path)} className="block h-52 overflow-hidden bg-garage-dark">
                    <OptimizedImage
                      src={s.heroImage}
                      webp={s.heroWebp}
                      webp480={s.heroWebp480}
                      alt={s.heroAlt}
                      width={s.heroWidth}
                      height={s.heroHeight}
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-garage-blue">
                      Kebele 15, Gondar
                    </span>
                    <h2 className="font-heading text-2xl font-bold italic uppercase text-garage-charcoal group-hover:text-garage-blue mt-1 mb-2">
                      <a href={s.path} onClick={(e) => handleLinkClick(e, s.path)}>
                        {s.name}
                      </a>
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">{s.metaDescription}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-neutral-200 flex items-center justify-between">
                  <a
                    href={s.path}
                    onClick={(e) => handleLinkClick(e, s.path)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-garage-blue hover:underline"
                  >
                    <span>Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => onBookService(s.bookingValue)}
                    className="text-xs font-bold text-garage-red hover:underline"
                  >
                    Book Now
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 bg-garage-charcoal text-white rounded p-8 border border-garage-border">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase mb-3">
              Helpful Vehicle Maintenance &amp; Troubleshooting Guides
            </h2>
            <p className="text-sm text-garage-silver mb-6">
              Read practical automotive advice tailored to driving conditions in Gondar and Ethiopia.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GUIDE_ARTICLES.map((g) => (
                <a
                  key={g.slug}
                  href={g.path}
                  onClick={(e) => handleLinkClick(e, g.path)}
                  className="p-4 rounded bg-garage-surface border border-garage-border hover:border-garage-blue transition-colors"
                >
                  <span className="text-[11px] font-semibold uppercase text-garage-blue">{g.category}</span>
                  <h3 className="font-heading font-bold italic text-base uppercase text-white mt-1">{g.h1}</h3>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
