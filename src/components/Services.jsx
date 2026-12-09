import React, { useState } from 'react';
import { SERVICES } from '../data/garageData';
import { SERVICE_PAGES } from '../data/seoData';
import Icon from './Icon';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

const SERVICE_ID_TO_PAGE_PATH = {
  'general-maintenance': '/services/vehicle-maintenance/',
  'engine-diagnostics': '/services/automotive-diagnostics/',
  'engine-repair': '/services/engine-repair/',
  'transmission-repair': '/services/general-car-repair/',
  'brake-system': '/services/brake-system-repair/',
  'electrical-diagnostics': '/services/electrical-system-repair/',
  'suspension-steering': '/services/suspension-and-steering-repair/',
  'cooling-ac': '/services/general-car-repair/'
};

export default function Services({ onSelectService }) {
  const { language, t } = useLanguage();
  const { navigate } = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories =
    language === 'am'
      ? ['ሁሉም', 'ሰርቪስ', 'ዲያግኖስቲክስ', 'ሜካኒካል', 'ደህንነት', 'ማቀዝቀዣ']
      : ['All', 'Maintenance', 'Diagnostics', 'Mechanical', 'Safety', 'Climate & Cooling'];

  const amharicServices = {
    'general-maintenance': {
      title: 'ጠቅላላ የተሽከርካሪ ሰርቪስ',
      desc: 'መደበኛ የፍተሻ ሰርቪስ፣ የዘይትና ፈሳሽ ቅየራ፣ የካቢን ፊልተር፣ የቀበቶዎች እና ስፓርክ ፕላግ ፍተሻ።',
      category: 'ሰርቪስ'
    },
    'engine-diagnostics': {
      title: 'በኮምፒውተር የታገዘ የሞተር ምርመራ',
      desc: 'ዘመናዊ የኦቢዲ ስካነር በመጠቀም የቼክ ኢንጅን መብራቶችና የሴንሰር መረጃዎችን በጥልቀት መመርመር።',
      category: 'ዲያግኖስቲክስ'
    },
    'engine-repair': {
      title: 'የሞተር ጥገናና ኦቨርሆል',
      desc: 'የታይሚንግ ቤልት፣ ጋስኬት፣ የቫልቭ ጥገና እና ሙሉ የሞተር መፍታትና ማደስ ሥራ።',
      category: 'ሜካኒካል'
    },
    'transmission-repair': {
      title: 'የትራንስሚሽንና ፍሪሲዮን ጥገና',
      desc: 'የማኑዋል፣ አውቶማቲክ እና ሲቪቲ ማርሽ ሳጥን ጥገና፣ የዘይት ቅየራ እና የፍሪሲዮን ዲስክ መቀየር።',
      category: 'ሜካኒካል'
    },
    'brake-system': {
      title: 'የፍሬን ሲስተም ፍተሻና ጥገና',
      desc: 'የፍሬን ፓድ፣ ዲስክ፣ የኤቢኤስ (ABS) ሲስተም ፍተሻ እና የፍሬን ዘይት ቅየራ።',
      category: 'ደህንነት'
    },
    'electrical-diagnostics': {
      title: 'የኤሌክትሪክና ዳሳሽ ምርመራ',
      desc: 'የሽቦ ዝርጋታ፣ የፊውዝ ቦርድ፣ የአልተርኔተር እና የባትሪ ፍሳሽ ቆጣሪ ፍተሻ።',
      category: 'ዲያግኖስቲክስ'
    },
    'suspension-steering': {
      title: 'የሳስፔንሽንና መሪ ጥገና',
      desc: 'የአሞርቲዛተር፣ የቦል ጆይንት፣ የታይሮድ እና የስቲሪንግ ራክ ጥገና።',
      category: 'ሜካኒካል'
    },
    'cooling-ac': {
      title: 'የኤሲና ማቀዝቀዣ ሲስተም',
      desc: 'የኤሲ ጋዝ መሙላት፣ የራዲያተር ማጠብ፣ የቴርሞስታት እና የኮምፕረሰር ጥገና።',
      category: 'ማቀዝቀዣ'
    }
  };

  const getServiceData = (service) => {
    if (language === 'am' && amharicServices[service.id]) {
      return {
        ...service,
        title: amharicServices[service.id].title,
        shortDesc: amharicServices[service.id].desc,
        category: amharicServices[service.id].category
      };
    }
    return service;
  };

  const filteredServices = SERVICES.map(getServiceData).filter((s) => {
    if (activeCategory === 'All' || activeCategory === 'ሁሉም') return true;
    return s.category.toLowerCase().includes(activeCategory.toLowerCase());
  });

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-garage-charcoal text-white relative">
      <div className="absolute inset-0 bg-carbon-mesh opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver font-semibold text-xs tracking-wider uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
            {t.services.tag}
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-white mb-4">
            {t.services.headingPart1} <span className="text-garage-blue">{t.services.headingPart2}</span>
          </h2>

          <p className="text-garage-silver text-base sm:text-lg leading-relaxed">
            {t.services.subhead}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-garage-blue text-white'
                    : 'bg-garage-surface text-garage-silver hover:text-white border border-garage-border hover:border-garage-blue/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const detailPath = SERVICE_ID_TO_PAGE_PATH[service.id] || '/services/';
            return (
              <div
                key={service.id}
                className="group relative bg-garage-surface rounded p-7 border border-garage-border hover:border-garage-blue transition-all duration-300 flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-garage-blue/0 to-transparent group-hover:via-garage-blue transition-all duration-500 rounded-t"></div>

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded bg-garage-dark border border-garage-border group-hover:border-garage-blue/50 flex items-center justify-center text-garage-blue transition-colors">
                      <Icon name={service.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded bg-garage-dark text-garage-muted border border-garage-border">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold italic text-2xl text-white group-hover:text-garage-blue transition-colors mb-3 uppercase tracking-wide">
                    <a href={detailPath} onClick={(e) => handleLinkClick(e, detailPath)}>
                      {service.title}
                    </a>
                  </h3>

                  <p className="text-garage-silver text-sm leading-relaxed mb-6 font-sans">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-garage-border flex items-center justify-between gap-4">
                  <a
                    href={detailPath}
                    onClick={(e) => handleLinkClick(e, detailPath)}
                    className="text-xs font-semibold text-garage-muted hover:text-white transition-colors"
                  >
                    {language === 'am' ? 'ዝርዝር ይመልከቱ' : 'Learn more'}
                  </a>
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-garage-silver group-hover:text-garage-blue transition-colors"
                  >
                    <span>{t.services.btnBookService}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Service Pages Directory Strip */}
        <div className="mt-10 p-5 rounded bg-garage-surface/60 border border-garage-border flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-garage-muted">
            {language === 'am' ? 'ዋና ዋና የአገልግሎት ገጾች፡' : 'Dedicated Service Pages:'}
          </span>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {SERVICE_PAGES.map((sp) => (
              <a
                key={sp.slug}
                href={sp.path}
                onClick={(e) => handleLinkClick(e, sp.path)}
                className="text-garage-silver hover:text-garage-blue transition-colors underline decoration-garage-border underline-offset-4"
              >
                {sp.name}
              </a>
            ))}
          </div>
        </div>

        {/* Supporting Bottom Callout */}
        <div className="mt-10 p-6 sm:p-8 rounded bg-garage-dark border border-garage-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded bg-garage-blue text-white flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold italic text-xl text-white uppercase tracking-wider">{t.services.calloutTitle}</h3>
              <p className="text-garage-muted text-sm mt-0.5">{t.services.calloutDesc}</p>
            </div>
          </div>

          <button
            onClick={() => onSelectService('Vehicle Inspection')}
            className="flex-shrink-0 px-6 py-3 rounded bg-garage-red hover:bg-garage-redDark text-white text-xs font-heading font-bold italic uppercase tracking-wider transition-all"
          >
            {t.services.btnCallout}
          </button>
        </div>
      </div>
    </section>
  );
}
