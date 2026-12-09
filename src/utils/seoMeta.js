import {
  CANONICAL_ORIGIN,
  GUIDE_ARTICLES,
  GUIDES_HUB_SEO,
  HOME_SEO,
  NOT_FOUND_SEO,
  SERVICE_PAGES,
  SERVICES_HUB_SEO,
  getGuideBySlug,
  getServiceBySlug,
  normalizeRoutePath
} from '../data/seoData';
import { buildPageJsonLd } from './schema';

export function resolveRoute(rawPathname) {
  const path = normalizeRoutePath(rawPathname);

  if (path === '/') {
    return { type: 'home', lang: 'en', path: '/' };
  }
  if (path === '/am/') {
    return { type: 'home', lang: 'am', path: '/am/' };
  }
  if (path === '/services/') {
    return { type: 'services-hub', lang: 'en', path: '/services/' };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '').replace(/\/$/, '');
    const service = getServiceBySlug(slug);
    if (service) {
      return { type: 'service', lang: 'en', path: service.path, service };
    }
  }
  if (path === '/guides/') {
    return { type: 'guides-hub', lang: 'en', path: '/guides/' };
  }
  if (path.startsWith('/guides/')) {
    const slug = path.replace('/guides/', '').replace(/\/$/, '');
    const article = getGuideBySlug(slug);
    if (article) {
      return { type: 'guide', lang: 'en', path: article.path, article };
    }
  }

  return { type: 'not-found', lang: 'en', path: '/404.html' };
}

export function resolvePageMeta(rawPathname) {
  const route = resolveRoute(rawPathname);
  const defaultOgImage = `${CANONICAL_ORIGIN}/images/og-image.jpg`;

  if (route.type === 'home') {
    const seo = HOME_SEO[route.lang];
    return {
      ...seo,
      canonical: `${CANONICAL_ORIGIN}${seo.path}`,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogImage: defaultOgImage,
      hreflang: [
        { lang: 'en', href: `${CANONICAL_ORIGIN}/` },
        { lang: 'am', href: `${CANONICAL_ORIGIN}/am/` },
        { lang: 'x-default', href: `${CANONICAL_ORIGIN}/` }
      ],
      jsonLd: buildPageJsonLd({
        path: seo.path,
        title: seo.title,
        description: seo.description,
        lang: route.lang
      })
    };
  }

  if (route.type === 'services-hub') {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' }
    ];
    return {
      path: SERVICES_HUB_SEO.path,
      lang: 'en',
      title: SERVICES_HUB_SEO.title,
      description: SERVICES_HUB_SEO.metaDescription,
      keywords: SERVICES_HUB_SEO.keywords,
      canonical: `${CANONICAL_ORIGIN}${SERVICES_HUB_SEO.path}`,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: SERVICES_HUB_SEO.title,
      ogDescription: SERVICES_HUB_SEO.metaDescription,
      ogLocale: 'en_ET',
      ogImage: defaultOgImage,
      hreflang: [],
      jsonLd: buildPageJsonLd({
        path: SERVICES_HUB_SEO.path,
        title: SERVICES_HUB_SEO.title,
        description: SERVICES_HUB_SEO.metaDescription,
        lang: 'en',
        breadcrumbs
      })
    };
  }

  if (route.type === 'service') {
    const s = route.service;
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' },
      { name: s.name, path: s.path }
    ];
    return {
      path: s.path,
      lang: 'en',
      title: s.title,
      description: s.metaDescription,
      keywords: s.keywords,
      canonical: `${CANONICAL_ORIGIN}${s.path}`,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: s.title,
      ogDescription: s.metaDescription,
      ogLocale: 'en_ET',
      ogImage: `${CANONICAL_ORIGIN}${s.heroImage}`,
      hreflang: [],
      jsonLd: buildPageJsonLd({
        path: s.path,
        title: s.title,
        description: s.metaDescription,
        lang: 'en',
        breadcrumbs,
        service: s
      })
    };
  }

  if (route.type === 'guides-hub') {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Automotive Guides', path: '/guides/' }
    ];
    return {
      path: GUIDES_HUB_SEO.path,
      lang: 'en',
      title: GUIDES_HUB_SEO.title,
      description: GUIDES_HUB_SEO.metaDescription,
      keywords: GUIDES_HUB_SEO.keywords,
      canonical: `${CANONICAL_ORIGIN}${GUIDES_HUB_SEO.path}`,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'website',
      ogTitle: GUIDES_HUB_SEO.title,
      ogDescription: GUIDES_HUB_SEO.metaDescription,
      ogLocale: 'en_ET',
      ogImage: defaultOgImage,
      hreflang: [],
      jsonLd: buildPageJsonLd({
        path: GUIDES_HUB_SEO.path,
        title: GUIDES_HUB_SEO.title,
        description: GUIDES_HUB_SEO.metaDescription,
        lang: 'en',
        breadcrumbs
      })
    };
  }

  if (route.type === 'guide') {
    const a = route.article;
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Automotive Guides', path: '/guides/' },
      { name: a.h1, path: a.path }
    ];
    return {
      path: a.path,
      lang: 'en',
      title: a.title,
      description: a.metaDescription,
      keywords: a.keywords,
      canonical: `${CANONICAL_ORIGIN}${a.path}`,
      robots: 'index, follow, max-image-preview:large',
      ogType: 'article',
      ogTitle: a.title,
      ogDescription: a.metaDescription,
      ogLocale: 'en_ET',
      ogImage: `${CANONICAL_ORIGIN}${a.heroImage}`,
      hreflang: [],
      jsonLd: buildPageJsonLd({
        path: a.path,
        title: a.title,
        description: a.metaDescription,
        lang: 'en',
        breadcrumbs,
        article: a
      })
    };
  }

  return {
    path: NOT_FOUND_SEO.path,
    lang: 'en',
    title: NOT_FOUND_SEO.title,
    description: NOT_FOUND_SEO.metaDescription,
    keywords: '',
    canonical: `${CANONICAL_ORIGIN}/`,
    robots: 'noindex, follow',
    ogType: 'website',
    ogTitle: NOT_FOUND_SEO.title,
    ogDescription: NOT_FOUND_SEO.metaDescription,
    ogLocale: 'en_ET',
    ogImage: defaultOgImage,
    hreflang: [],
    jsonLd: null
  };
}

export function getAllIndexableRoutes() {
  return [
    '/',
    '/am/',
    '/services/',
    ...SERVICE_PAGES.map((s) => s.path),
    '/guides/',
    ...GUIDE_ARTICLES.map((g) => g.path)
  ];
}
