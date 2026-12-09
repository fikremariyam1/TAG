import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHeadHtml(meta) {
  const hreflangTags = (meta.hreflang || [])
    .map((h) => `<link rel="alternate" hreflang="${escapeHtmlAttr(h.lang)}" href="${escapeHtmlAttr(h.href)}" />`)
    .join('\n    ');

  const jsonLdScript = meta.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`
    : '';

  return `<title>${escapeHtmlText(meta.title)}</title>
    <meta name="description" content="${escapeHtmlAttr(meta.description)}" />
    ${meta.keywords ? `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />` : ''}
    <meta name="author" content="Tadesse Asfaw Getahun Garage" />
    <meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />
    <link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />
    ${hreflangTags}
    <meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />
    <meta property="og:locale" content="${escapeHtmlAttr(meta.ogLocale || 'en_ET')}" />
    <meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />
    <meta property="og:title" content="${escapeHtmlAttr(meta.ogTitle || meta.title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(meta.ogDescription || meta.description)}" />
    <meta property="og:site_name" content="Tadesse Asfaw Getahun Garage" />
    <meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(meta.ogTitle || meta.title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(meta.ogDescription || meta.description)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />
    ${jsonLdScript}`;
}

function buildSitemapXml(routes, origin = 'https://tadessegarage.pro.et') {
  const today = new Date().toISOString().split('T')[0];

  const urlNodes = routes.map((routePath) => {
    const loc = `${origin}${routePath}`;
    let priority = '0.7';
    let changefreq = 'monthly';

    if (routePath === '/' || routePath === '/am/') {
      priority = '1.0';
      changefreq = 'weekly';
    } else if (routePath === '/services/') {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (routePath.startsWith('/services/')) {
      priority = '0.9';
      changefreq = 'monthly';
    } else if (routePath === '/guides/') {
      priority = '0.8';
      changefreq = 'monthly';
    }

    const alternateLinks =
      routePath === '/' || routePath === '/am/'
        ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${origin}/" />\n    <xhtml:link rel="alternate" hreflang="am" href="${origin}/am/" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/" />`
        : '';

    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${alternateLinks}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes.join('\n')}
</urlset>
`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render, getAllIndexableRoutes } = await import(
    new URL(`file:///${serverEntryPath.replace(/\\/g, '/')}`).href
  );

  const indexableRoutes = getAllIndexableRoutes();
  const allRoutesToRender = [...indexableRoutes, '/404.html'];

  for (const routePath of allRoutesToRender) {
    const { appHtml, meta } = render(routePath);
    const seoHeadHtml = buildSeoHeadHtml(meta);

    let finalHtml = templateHtml
      .replace('<html lang="en"', `<html lang="${escapeHtmlAttr(meta.lang || 'en')}"`)
      .replace(/<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/, seoHeadHtml)
      .replace('<!--APP_HTML-->', appHtml);

    let outFile;
    if (routePath === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (routePath === '/404.html') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanRel = routePath.replace(/^\//, '').replace(/\/$/, '');
      outFile = path.join(distDir, cleanRel, 'index.html');
    }

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, finalHtml, 'utf-8');
    console.log(`Pre-rendered: ${routePath} -> ${path.relative(rootDir, outFile)}`);
  }

  const sitemapXml = buildSitemapXml(indexableRoutes);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('Generated: dist/sitemap.xml & public/sitemap.xml');

  if (fs.existsSync(ssrDir)) {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
