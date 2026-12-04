import {
  buildSitemapXml,
  fetchSupabaseTable,
  getProductSlug,
  resolveSiteUrl,
  sendResponse,
} from './_seo.js';

function toIsoDate(value) {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export function getStaticSitemapEntries(siteUrl) {
  return [
    { loc: `${siteUrl}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${siteUrl}/shop`, changefreq: 'daily', priority: '0.9' },
    { loc: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteUrl}/contact`, changefreq: 'monthly', priority: '0.7' },
  ];
}

export async function generateSitemapEntries(siteUrl, fetchImpl = fetch) {
  const staticPages = getStaticSitemapEntries(siteUrl);

  const products = await fetchSupabaseTable(
    'products',
    'select=id,name,updated_at,created_at&order=updated_at.desc',
    fetchImpl,
  );

  const seenSlugs = new Set();
  const productEntries = [];

  for (const product of products) {
    if (!product?.id || !product?.name) continue;
    const slug = getProductSlug(product);
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    productEntries.push({
      loc: `${siteUrl}/product/${encodeURIComponent(slug)}`,
      lastmod: toIsoDate(product.updated_at || product.created_at),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  return [...staticPages, ...productEntries];
}

export default async function handler(req, res) {
  const siteUrl = resolveSiteUrl(req);
  let entries;

  try {
    entries = await generateSitemapEntries(siteUrl);
  } catch {
    entries = getStaticSitemapEntries(siteUrl);
  }

  const xml = buildSitemapXml(entries);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  sendResponse(res, 200, xml);
}
