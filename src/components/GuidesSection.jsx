import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/seoData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

export default function GuidesSection() {
  const { language } = useLanguage();
  const { navigate } = useRouter();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <section id="guides" className="py-16 lg:py-24 bg-garage-dark text-white border-t border-garage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver font-semibold text-xs tracking-wider uppercase mb-3">
              <BookOpen className="w-3.5 h-3.5 text-garage-blue" />
              <span>{language === 'am' ? 'የተሽከርካሪ እንክብካቤ መመሪያዎች' : 'Driver Resources & Guides'}</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold italic tracking-tight uppercase text-white">
              {language === 'am' ? 'ጠቃሚ የመኪና' : 'Helpful Vehicle'}{' '}
              <span className="text-garage-blue">{language === 'am' ? 'ምክሮች።' : 'Care Guides.'}</span>
            </h2>
          </div>

          <a
            href="/guides/"
            onClick={(e) => handleLinkClick(e, '/guides/')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-garage-blue hover:underline"
          >
            <span>{language === 'am' ? 'ሁሉንም መመሪያዎች ይመልከቱ' : 'View All Automotive Guides'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUIDE_ARTICLES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-garage-charcoal rounded p-6 border border-garage-border hover:border-garage-blue transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-garage-muted mb-3">
                  <span className="font-semibold uppercase tracking-wider text-garage-blue">{guide.category}</span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="font-heading font-bold italic text-xl uppercase text-white group-hover:text-garage-blue transition-colors mb-2">
                  <a href={guide.path} onClick={(e) => handleLinkClick(e, guide.path)}>
                    {guide.h1}
                  </a>
                </h3>
                <p className="text-xs text-garage-silver leading-relaxed mb-4">
                  {guide.excerpt}
                </p>
              </div>
              <a
                href={guide.path}
                onClick={(e) => handleLinkClick(e, guide.path)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-garage-silver group-hover:text-garage-blue transition-colors pt-3 border-t border-garage-border"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
