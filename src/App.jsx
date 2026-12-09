import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WorkshopGallery from './components/WorkshopGallery';
import ServiceProcess from './components/ServiceProcess';
import GuidesSection from './components/GuidesSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServicesHubPage from './pages/ServicesHubPage';
import GuidesHubPage from './pages/GuidesHubPage';
import GuideDetailPage from './pages/GuideDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { MessageSquare, Phone, Calendar, MapPin } from 'lucide-react';
import { GARAGE_INFO } from './data/garageData';
import { useLanguage } from './context/LanguageContext';
import { useRouter } from './context/RouterContext';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const { language, t } = useLanguage();
  const { route, navigate } = useRouter();

  const homeBase = language === 'am' ? '/am/' : '/';

  const scrollToBooking = (serviceName = '') => {
    if (serviceName) {
      setSelectedService(serviceName);
    }

    if (route.type !== 'home') {
      navigate('/#contact');
      return;
    }

    const element = document.getElementById('contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const renderContent = () => {
    switch (route.type) {
      case 'home':
        return (
          <>
            <Hero onBookClick={() => scrollToBooking()} />
            <About onBookClick={() => scrollToBooking('Vehicle Inspection')} />
            <Services onSelectService={(serviceTitle) => scrollToBooking(serviceTitle)} />
            <WorkshopGallery />
            <ServiceProcess onBookClick={() => scrollToBooking()} />
            <GuidesSection />
            <BookingSection preselectedService={selectedService} />
          </>
        );
      case 'services-hub':
        return <ServicesHubPage onBookService={(serviceTitle) => scrollToBooking(serviceTitle)} />;
      case 'service':
        return <ServiceDetailPage service={route.service} onBookService={(serviceTitle) => scrollToBooking(serviceTitle)} />;
      case 'guides-hub':
        return <GuidesHubPage />;
      case 'guide':
        return <GuideDetailPage article={route.article} onBookService={(serviceTitle) => scrollToBooking(serviceTitle)} />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-garage-offwhite text-garage-charcoal selection:bg-garage-blue selection:text-white pb-16 sm:pb-0">
      {/* Navigation */}
      <Navbar onBookClick={() => scrollToBooking()} />

      {/* Main Content */}
      <main className="flex-grow">{renderContent()}</main>

      {/* Footer */}
      <Footer onBookClick={() => scrollToBooking()} />

      {/* Floating Sticky WhatsApp Button (Desktop & Tablet) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-auto">
        <a
          href={GARAGE_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3 rounded bg-emerald-600 hover:bg-emerald-500 text-white transform hover:-translate-y-1 transition-all duration-200 group border border-emerald-400/40"
          aria-label="Direct WhatsApp Message"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
          <span className="text-xs font-bold tracking-wide">WhatsApp: {GARAGE_INFO.phone}</span>
        </a>
      </div>

      {/* Mobile-Friendly Sticky Bottom Contact & Booking CTA Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-garage-dark/95 backdrop-blur-lg border-t border-garage-border px-3 py-2 flex items-center justify-between gap-2">
        <a
          href={`tel:${GARAGE_INFO.phoneRaw}`}
          className="flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded bg-garage-surface border border-garage-border text-white active:bg-garage-charcoal"
          aria-label="Call Garage"
        >
          <Phone className="w-4 h-4 text-garage-blue mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">{t.mobileBar.call}</span>
        </a>

        <a
          href={GARAGE_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 active:bg-emerald-900"
          aria-label="WhatsApp"
        >
          <MessageSquare className="w-4 h-4 text-emerald-400 mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">{t.mobileBar.whatsApp}</span>
        </a>

        <a
          href={GARAGE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded bg-garage-surface border border-garage-border text-white active:bg-garage-charcoal"
          aria-label="Google Maps"
        >
          <MapPin className="w-4 h-4 text-garage-blue mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">{t.mobileBar.map}</span>
        </a>

        <button
          onClick={() => (route.type === 'home' ? scrollToBooking() : navigate(`${homeBase}#contact`))}
          className="flex-[1.5] flex items-center justify-center gap-1 py-2 px-2 rounded bg-garage-red text-white font-bold text-xs active:bg-garage-redDark"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{t.mobileBar.bookNow}</span>
        </button>
      </div>
    </div>
  );
}
