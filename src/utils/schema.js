import { GARAGE_INFO } from '../data/garageData';
import { CANONICAL_ORIGIN, SERVICE_PAGES } from '../data/seoData';

const AUTO_REPAIR_ID = `${CANONICAL_ORIGIN}/#autorepair`;
const WEBSITE_ID = `${CANONICAL_ORIGIN}/#website`;

export function buildAutoRepairEntity(lang = 'en') {
  return {
    '@type': 'AutoRepair',
    '@id': AUTO_REPAIR_ID,
    name: GARAGE_INFO.name,
    alternateName: lang === 'am' ? 'ታደሰ አስፋው ጌታሁን ጋራዥ' : GARAGE_INFO.shortName,
    url: `${CANONICAL_ORIGIN}/`,
    logo: `${CANONICAL_ORIGIN}/favicon-512x512.png`,
    image: [
      `${CANONICAL_ORIGIN}/images/compound_view.jpg`,
      `${CANONICAL_ORIGIN}/images/service_bay.jpg`,
      `${CANONICAL_ORIGIN}/images/facility_entrance.jpg`,
      `${CANONICAL_ORIGIN}/images/workshop_yard.jpg`
    ],
    telephone: GARAGE_INFO.phoneRaw,
    email: GARAGE_INFO.email,
    hasMap: GARAGE_INFO.googleMapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: GARAGE_INFO.streetAddress,
      addressLocality: GARAGE_INFO.locality,
      addressRegion: GARAGE_INFO.region,
      addressCountry: GARAGE_INFO.countryCode
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GARAGE_INFO.coordinates.lat,
      longitude: GARAGE_INFO.coordinates.lng
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '08:00',
        closes: '18:00'
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'Gondar' },
      { '@type': 'AdministrativeArea', name: 'Amhara Region' },
      { '@type': 'Country', name: 'Ethiopia' }
    ],
    description:
      lang === 'am'
        ? 'ታደሰ አስፋው ጌታሁን ጋራዥ በጎንደር ቀበሌ 15 የሚገኝ የተሟላ የመኪና ጥገና፣ የኮምፒውተር ዲያግኖስቲክስ እና የሰርቪስ ማዕከል ነው።'
        : 'Tadesse Asfaw Getahun Garage is a full-service automotive repair and maintenance center in Kebele 15, Gondar, Ethiopia, offering car repair, computer diagnostics, engine repair, brake service, suspension repair, and electrical diagnostics for all makes and models.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Automotive Repair & Maintenance Services',
      itemListElement: SERVICE_PAGES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          url: `${CANONICAL_ORIGIN}${s.path}`
        }
      }))
    }
  };
}

export function buildWebSiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${CANONICAL_ORIGIN}/`,
    name: GARAGE_INFO.name,
    alternateName: [GARAGE_INFO.shortName, 'ታደሰ አስፋው ጌታሁን ጋራዥ'],
    inLanguage: ['en', 'am'],
    publisher: {
      '@id': AUTO_REPAIR_ID
    }
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${CANONICAL_ORIGIN}${item.path}`
    }))
  };
}

export function buildPageJsonLd({
  path,
  title,
  description,
  lang = 'en',
  breadcrumbs = null,
  service = null,
  article = null
}) {
  const canonicalUrl = `${CANONICAL_ORIGIN}${path}`;
  const graph = [
    buildAutoRepairEntity(lang),
    buildWebSiteEntity(),
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': AUTO_REPAIR_ID }
    }
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: service.name,
      serviceType: service.name,
      description: service.metaDescription,
      url: canonicalUrl,
      provider: { '@id': AUTO_REPAIR_ID },
      areaServed: {
        '@type': 'City',
        name: 'Gondar'
      }
    });
  }

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: article.h1,
      description: article.metaDescription,
      image: `${CANONICAL_ORIGIN}${article.heroImage}`,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      author: { '@id': AUTO_REPAIR_ID },
      publisher: { '@id': AUTO_REPAIR_ID },
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}
