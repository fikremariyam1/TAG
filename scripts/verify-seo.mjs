import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

const titles = new Set();
const descs = new Set();
const canonicals = new Set();
const errors = [];

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (/^google[a-f0-9]+\.html$/i.test(rel)) {
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  const langMatch = html.match(/<html[^>]*\slang="([^"]+)"/);
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/);
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/);
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);

  if (h1Matches.length !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1Matches.length}`);
  if (!titleMatch) errors.push(`${rel}: missing <title>`);
  if (!descMatch) errors.push(`${rel}: missing meta description`);
  if (!canonicalMatch) errors.push(`${rel}: missing canonical`);
  if (rel === 'am/index.html' && langMatch?.[1] !== 'am') {
    errors.push(`${rel}: expected lang="am", got "${langMatch?.[1]}"`);
  }

  if (!is404) {
    if (!robotsMatch || !robotsMatch[1].includes('index, follow')) {
      errors.push(`${rel}: invalid robots ${robotsMatch?.[1]}`);
    }
    if (titles.has(titleMatch?.[1])) errors.push(`${rel}: duplicate title`);
    if (descs.has(descMatch?.[1])) errors.push(`${rel}: duplicate description`);
    if (canonicals.has(canonicalMatch?.[1])) errors.push(`${rel}: duplicate canonical`);
    titles.add(titleMatch?.[1]);
    descs.add(descMatch?.[1]);
    canonicals.add(canonicalMatch?.[1]);

    if (!jsonLdMatch) {
      errors.push(`${rel}: missing JSON-LD`);
    } else {
      try {
        const parsed = JSON.parse(jsonLdMatch[1]);
        const str = JSON.stringify(parsed);
        if (str.includes('AggregateRating') || str.includes('"@type":"Review"')) {
          errors.push(`${rel}: forbidden Review/AggregateRating schema`);
        }
        if (str.includes('facebook.com') || str.includes('instagram.com') || str.includes('t.me')) {
          errors.push(`${rel}: unverified social URL in schema`);
        }
      } catch (e) {
        errors.push(`${rel}: invalid JSON-LD: ${e.message}`);
      }
    }
  } else if (!robotsMatch || !robotsMatch[1].includes('noindex')) {
    errors.push('404.html: missing noindex');
  }

  // Verify local links and images exist in dist
  const attrRegex = /\b(?:href|src)="(\/[^"#?]*)"/g;
  let m;
  while ((m = attrRegex.exec(html)) !== null) {
    const target = m[1];
    if (target.startsWith('/#')) continue;
    let diskPath = path.join(distDir, target.slice(1));
    if (target.endsWith('/')) diskPath = path.join(diskPath, 'index.html');
    if (!fs.existsSync(diskPath)) {
      errors.push(`${rel}: broken local asset/link ${target}`);
    }
  }

  // Verify srcset entries exist in dist
  const srcsetRegex = /\b(?:srcSet|srcset|imagesrcset)="([^"]+)"/g;
  while ((m = srcsetRegex.exec(html)) !== null) {
    const parts = m[1].split(',').map((s) => s.trim().split(/\s+/)[0]);
    for (const p of parts) {
      if (!p.startsWith('/')) continue;
      const diskPath = path.join(distDir, p.slice(1));
      if (!fs.existsSync(diskPath)) {
        errors.push(`${rel}: broken srcset asset ${p}`);
      }
    }
  }
}

const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const u = new URL(loc);
  const disk =
    u.pathname === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, u.pathname.slice(1), 'index.html');
  if (!fs.existsSync(disk)) errors.push(`sitemap broken loc: ${loc}`);
}

const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
if (!robotsTxt.includes('Sitemap: https://tadessegarage.pro.et/sitemap.xml')) {
  errors.push('robots.txt missing sitemap line');
}

console.log(`Checked ${htmlFiles.length} HTML files, ${locs.length} sitemap URLs.`);
if (errors.length) {
  console.error('ERRORS:', errors);
  process.exit(1);
}
console.log('ALL SEO QA CHECKS PASSED!');
