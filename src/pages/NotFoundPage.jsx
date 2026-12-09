import React from 'react';
import { ArrowLeft, Home, Phone, Wrench } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';
import { useRouter } from '../context/RouterContext';

export default function NotFoundPage() {
  const { navigate } = useRouter();

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-garage-offwhite text-garage-charcoal py-20 px-4">
      <div className="max-w-xl w-full bg-white rounded p-8 sm:p-10 border border-neutral-300 text-center space-y-6">
        <div className="inline-flex items-center justify-center px-3 py-1 rounded bg-garage-dark text-garage-blue font-heading font-bold italic text-sm tracking-widest uppercase">
          404 • Page Not Found
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold italic uppercase text-garage-charcoal">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          The page you requested may have moved or the URL may be typed incorrectly. You can return to {GARAGE_INFO.name} in Kebele 15, Gondar, Ethiopia or browse our automotive services below.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic uppercase text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
          </a>
          <a
            href="/services/"
            onClick={(e) => go(e, '/services/')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-garage-charcoal hover:bg-garage-dark text-white font-heading font-bold italic uppercase text-sm transition-colors"
          >
            <Wrench className="w-4 h-4 text-garage-blue" />
            <span>Explore Services</span>
          </a>
          <a
            href={`tel:${GARAGE_INFO.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-neutral-300 hover:border-garage-blue text-garage-charcoal text-sm font-semibold"
          >
            <Phone className="w-4 h-4 text-garage-blue" />
            <span>{GARAGE_INFO.phone}</span>
          </a>
        </div>
        <div className="pt-2">
          <a
            href="/guides/"
            onClick={(e) => go(e, '/guides/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-garage-blue hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Read Vehicle Maintenance Guides</span>
          </a>
        </div>
      </div>
    </section>
  );
}
