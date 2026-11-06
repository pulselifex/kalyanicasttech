const fs = require('fs');
const path = require('path');

const CANONICAL_DOMAIN = 'https://kalyanicasttech.com';
const TODAY = new Date().toISOString().split('T')[0];

const canonicalPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about-us', priority: '0.9', changefreq: 'monthly' },
  { path: '/our-journey', priority: '0.8', changefreq: 'monthly' },
  { path: '/leadership', priority: '0.8', changefreq: 'monthly' },
  { path: '/manufacturing', priority: '0.9', changefreq: 'monthly' },
  { path: '/facilities', priority: '0.9', changefreq: 'monthly' },
  { path: '/products-applications', priority: '0.9', changefreq: 'weekly' },
  { path: '/innovation', priority: '0.8', changefreq: 'monthly' },
  { path: '/engineering-quality', priority: '0.8', changefreq: 'monthly' },
  { path: '/investor-relations', priority: '0.8', changefreq: 'weekly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/shivlakha-rail-logistics', priority: '0.8', changefreq: 'weekly' },
  { path: '/shivlakha-rail-logistics/gati-shakti-terminal', priority: '0.8', changefreq: 'weekly' },
  { path: '/shivlakha-rail-logistics/inland-container-terminal', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/resources', priority: '0.7', changefreq: 'monthly' },
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

for (const p of canonicalPages) {
  const loc = p.path === '/' ? `${CANONICAL_DOMAIN}/` : `${CANONICAL_DOMAIN}${p.path}`;
  xml += `  <url>\n`;
  xml += `    <loc>${loc}</loc>\n`;
  xml += `    <lastmod>${TODAY}</lastmod>\n`;
  xml += `    <changefreq>${p.changefreq}</changefreq>\n`;
  xml += `    <priority>${p.priority}</priority>\n`;
  xml += `  </url>\n`;
}

xml += `</urlset>\n`;

const sitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, xml, 'utf8');
console.log(`Generated canonical sitemap at ${sitemapPath} with ${canonicalPages.length} indexable URLs.`);
