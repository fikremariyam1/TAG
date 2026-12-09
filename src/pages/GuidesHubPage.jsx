import React from 'react';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { GUIDE_ARTICLES, GUIDES_HUB_SEO } from '../data/seoData';
import { useRouter } from '../context/RouterContext';
import OptimizedImage from '../components/OptimizedImage';

export default function GuidesHubPage() {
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
              Automotive Guides
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5 text-garage-blue" />
            <span>{GARAGE_INFO.name} • Gondar, Ethiopia</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold italic uppercase tracking-tight text-white mb-4">
            {GUIDES_HUB_SEO.h1}
          </h1>
          <p className="text-garage-silver text-base sm:text-lg max-w-3xl leading-relaxed">
            Practical, accurate automotive guides written for drivers in Gondar and across Ethiopia—covering routine maintenance, warning signs, service schedules, and everyday troubleshooting.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {GUIDE_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded border border-neutral-300 overflow-hidden flex flex-col justify-between hover:border-garage-blue transition-colors group"
            >
              <div>
                <a href={article.path} onClick={(e) => handleLinkClick(e, article.path)} className="block h-56 overflow-hidden bg-garage-dark">
                  <OptimizedImage
                    src={article.heroImage}
                    webp={article.heroWebp}
                    webp480={article.heroWebp480}
                    alt={article.heroAlt}
                    width={article.heroWidth}
                    height={article.heroHeight}
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
                <div className="p-7">
                  <div className="flex items-center gap-3 text-xs text-neutral-500 mb-2">
                    <span className="font-semibold uppercase tracking-wider text-garage-blue">{article.category}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold italic uppercase text-garage-charcoal group-hover:text-garage-blue mb-3">
                    <a href={article.path} onClick={(e) => handleLinkClick(e, article.path)}>
                      {article.h1}
                    </a>
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-7 pb-6 pt-3 border-t border-neutral-200">
                <a
                  href={article.path}
                  onClick={(e) => handleLinkClick(e, article.path)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-garage-blue hover:underline"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
