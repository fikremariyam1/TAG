import React from 'react';
import { VALUES } from '../data/garageData';
import { ShieldAlert, Car, Crosshair, Clock, Users, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhyChooseUs({ onBookClick }) {
  const { language, t } = useLanguage();

  const iconMap = {
    ShieldAlert: ShieldAlert,
    Car: Car,
    Crosshair: Crosshair,
    Clock: Clock,
    Users: Users,
    Award: Award
  };

  const amharicValues = [
    {
      title: "ሙያዊ የተሽከርካሪ አገልግሎት",
      description: "በዘመናዊ የዲያግኖስቲክስ መሣሪያዎች እና በፋብሪካ የጥገና መመሪያዎች መሠረት በባለሙያዎች የሚከናወን አስተማማኝ አገልግሎት።"
    },
    {
      title: "ለሁሉም የመኪና ብራንዶች",
      description: "የጃፓን፣ አውሮፓ፣ አሜሪካ እንዲሁም የንግድና የቤት መኪኖችን በእኩል ደረጃ ለመጠገን የተሟላ አቅም አለን።"
    },
    {
      title: "ልዩ የጥራት ትኩረት",
      description: "እያንዳንዱ ቦልት፣ የቶርክ መለኪያ፣ ፈሳሽ እና የኤሌክትሮኒክስ ግንኙነት በጥንቃቄ ይፈተሻል።"
    },
    {
      title: "አስተማማኝ ሰርቪስ",
      description: "የመኪናዎን ዕድሜ ለማራዘም እና ድንገተኛ የመንገድ ላይ ብልሽቶችን ለማስቀረት በታማኝነት እንሰራለን።"
    },
    {
      title: "የደንበኞች ቅድሚያ",
      description: "ግልጽ የዋጋ ዝርዝር፣ ቀጥተኛ የሜካኒክ ምክክር እና የተከናወነውን ሥራ በግልጽ ማስረዳት።"
    },
    {
      title: "ለጥራት ቁርጠኝነት",
      description: "ኦሪጅናል የመለዋወጫ ዕቃዎችን እና ደረጃቸውን የጠበቁ ሲንቴቲክ ዘይቶችን በመጠቀም እርግጠኛ ሆነው እንዲያሽከረክሩ እናደርጋለን።"
    }
  ];

  const valuesList = VALUES.map((v, i) => {
    if (language === 'am' && amharicValues[i]) {
      return {
        ...v,
        title: amharicValues[i].title,
        description: amharicValues[i].description
      };
    }
    return v;
  });

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-garage-dark text-white relative border-y border-garage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-surface border border-garage-border text-garage-silver font-semibold text-xs tracking-wider uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
            {t.whyUs.tag}
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-white mb-4">
            {t.whyUs.headingPart1} <span className="text-garage-blue">{t.whyUs.headingPart2}</span>
          </h2>

          <p className="text-garage-silver text-base sm:text-lg leading-relaxed">
            {t.whyUs.subhead}
          </p>
        </div>

        {/* 6 Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valuesList.map((val, idx) => {
            const IconComp = iconMap[val.icon] || Award;
            return (
              <div
                key={idx}
                className="group relative bg-garage-charcoal rounded p-8 border border-garage-border hover:border-garage-blue transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top blue indicator dot */}
                <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-garage-silver/20 group-hover:bg-garage-blue transition-colors"></div>

                <div>
                  <div className="w-14 h-14 rounded bg-garage-surface border border-garage-border group-hover:border-garage-blue/40 flex items-center justify-center text-garage-blue mb-6 transition-all duration-300">
                    <IconComp className="w-7 h-7" />
                  </div>

                  <h3 className="font-heading font-bold italic text-2xl text-white group-hover:text-garage-blue transition-colors mb-3 uppercase tracking-wide">
                    {val.title}
                  </h3>

                  <p className="text-garage-silver text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>

                {/* Bottom subtle accent line */}
                <div className="w-8 h-0.5 bg-garage-border group-hover:w-16 group-hover:bg-garage-blue transition-all duration-300 mt-6"></div>
              </div>
            );
          })}
        </div>

        {/* Commitment Banner */}
        <div className="mt-16 bg-garage-surface rounded p-8 border border-garage-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-heading font-bold italic text-xl text-white uppercase tracking-wider">{t.whyUs.calloutTitle}</h4>
            <p className="text-garage-muted text-sm">{t.whyUs.calloutDesc}</p>
          </div>

          <button
            onClick={onBookClick}
            className="px-6 py-3 rounded bg-garage-red hover:bg-garage-redDark text-white text-xs font-heading font-bold italic uppercase tracking-wider transition-all flex-shrink-0"
          >
            {t.whyUs.btnCallout}
          </button>
        </div>

      </div>
    </section>
  );
}
