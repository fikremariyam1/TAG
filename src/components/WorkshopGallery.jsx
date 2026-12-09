import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/garageData';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import OptimizedImage from './OptimizedImage';

export default function WorkshopGallery() {
  const { language, t } = useLanguage();
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories =
    language === 'am'
      ? ['ሁሉም', 'ጋራዥ', 'ህንፃና መግቢያ', 'የመኪና ማቆሚያ']
      : ['All', 'Workshop Facility', 'Facility', 'Yard & Compound'];

  const amharicGallery = [
    {
      id: 1,
      title: 'የሰርቪስ ክፍል',
      category: 'ጋራዥ',
      description: 'የሃይድሮሊክ ማንሻ ሰርቪስ'
    },
    {
      id: 2,
      title: 'የጋራዥ ግቢ',
      category: 'ጋራዥ',
      description: 'የተሽከርካሪ መስሪያ ግቢ'
    },
    {
      id: 3,
      title: 'የጋራዥ ውጫዊ ገጽታ',
      category: 'ጋራዥ',
      description: 'ከመንገድ የሚታይ ህንፃ'
    },
    {
      id: 4,
      title: 'ዋናው መግቢያ',
      category: 'ህንፃና መግቢያ',
      description: 'የጋራዥ መግቢያና መቀበያ'
    },
    {
      id: 5,
      title: 'የጋራዥ ቢሮ',
      category: 'ህንፃና መግቢያ',
      description: 'የደንበኞች መቀበያ ቢሮ'
    },
    {
      id: 6,
      title: 'የአናት እይታ',
      category: 'የመኪና ማቆሚያ',
      description: 'አጠቃላይ የግቢው እይታ'
    }
  ];

  const getImageData = (img, index) => {
    if (language === 'am' && amharicGallery[index]) {
      return {
        ...img,
        title: amharicGallery[index].title,
        category: amharicGallery[index].category,
        description: amharicGallery[index].description,
        resolvedAlt: img.altAm || img.alt
      };
    }
    return {
      ...img,
      resolvedAlt: img.alt || img.title
    };
  };

  const processedImages = GALLERY_IMAGES.map(getImageData);

  const filteredImages = processedImages.filter((img) => {
    if (activeFilter === 'All' || activeFilter === 'ሁሉም') return true;
    return img.category === activeFilter;
  });

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section id="workshop" className="py-20 lg:py-28 bg-garage-offwhite text-garage-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-silver/20 text-garage-charcoal font-semibold text-xs tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
              {t.workshop.tag}
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-garage-charcoal">
              {t.workshop.headingPart1} <br className="hidden sm:block" />
              <span className="text-garage-blue">{t.workshop.headingPart2}</span>
            </h2>
          </div>

          <p className="text-neutral-600 text-sm sm:text-base max-w-md">
            {t.workshop.subhead}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-garage-charcoal text-white'
                  : 'bg-white text-neutral-600 hover:text-garage-blue border border-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean, Gap-Free Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded overflow-hidden cursor-pointer bg-garage-dark border border-garage-border hover:border-garage-blue transition-all duration-300 h-72 sm:h-80"
            >
              <OptimizedImage
                src={image.src}
                webp={image.webp}
                webp480={image.webp480}
                alt={image.resolvedAlt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-garage-dark/90 via-garage-dark/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>

              {/* Hover Zoom Icon */}
              <div className="absolute top-4 right-4 p-2 rounded bg-garage-charcoal/80 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-white/20">
                <Maximize2 className="w-4 h-4 text-garage-blue" />
              </div>

              {/* Text Information Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-garage-blue text-white mb-2">
                  {image.category}
                </span>
                <h3 className="font-heading font-bold italic text-xl text-white mb-1 group-hover:text-garage-blue transition-colors uppercase tracking-wide">
                  {image.title}
                </h3>
                <p className="text-xs text-garage-silver line-clamp-2">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-3 rounded bg-garage-surface text-white hover:text-garage-blue border border-garage-border transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded bg-garage-surface/80 hover:bg-garage-surface text-white border border-garage-border transition-all z-50 hover:text-garage-blue"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded bg-garage-surface/80 hover:bg-garage-surface text-white border border-garage-border transition-all z-50 hover:text-garage-blue"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-garage-charcoal rounded overflow-hidden border border-garage-border flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] max-h-[70vh] overflow-hidden">
              <OptimizedImage
                src={filteredImages[selectedImageIndex].src}
                webp={filteredImages[selectedImageIndex].webp}
                alt={filteredImages[selectedImageIndex].resolvedAlt}
                width={filteredImages[selectedImageIndex].width}
                height={filteredImages[selectedImageIndex].height}
                priority={true}
                sizes="90vw"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-garage-surface border-t border-garage-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-garage-blue text-white">
                    {filteredImages[selectedImageIndex].category}
                  </span>
                  <span className="text-xs text-garage-muted">
                    Photo {selectedImageIndex + 1} of {filteredImages.length}
                  </span>
                </div>
                <h3 className="font-heading font-bold italic text-xl text-white uppercase tracking-wider">
                  {filteredImages[selectedImageIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-garage-silver mt-1">
                  {filteredImages[selectedImageIndex].description}
                </p>
              </div>

              <button
                onClick={closeLightbox}
                className="px-4 py-2 rounded bg-garage-dark hover:bg-garage-charcoal text-xs font-semibold text-garage-silver hover:text-white border border-garage-border transition-colors self-end sm:self-auto"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
