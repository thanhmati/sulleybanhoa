import {
  buildSitemapXml,
  fetchSupabaseTable,
  getProductSlug,
  resolveSiteUrl,
  type ApiRequestLike,
  type ApiResponseLike,
  type SitemapUrlEntry,
  type SupabaseProductRow,
} from './_seo.ts';

function toIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export async function generateSitemapEntries(
  siteUrl: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SitemapUrlEntry[]> {
  const staticPages: SitemapUrlEntry[] = [
    { loc: `${siteUrl}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${siteUrl}/shop`, changefreq: 'daily', priority: '0.9' },
    { loc: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteUrl}/contact`, changefreq: 'monthly', priority: '0.7' },
  ];

  const products = await fetchSupabaseTable<SupabaseProductRow>(
    'products',
    'select=id,name,updated_at,created_at&order=updated_at.desc',
    fetchImpl,
  );

  const seenSlugs = new Set<string>();
  const productEntries: SitemapUrlEntry[] = [];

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

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  const siteUrl = resolveSiteUrl(req);
  const entries = await generateSitemapEntries(siteUrl);
  const xml = buildSitemapXml(entries);

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
