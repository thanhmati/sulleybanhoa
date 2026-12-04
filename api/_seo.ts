export interface ApiRequestLike {
  method?: string;
  url?: string;
  query?: Record<string, string | string[] | undefined>;
  headers: Record<string, string | string[] | undefined>;
}

export interface ApiResponseLike {
  status(code: number): ApiResponseLike;
  setHeader(name: string, value: string): ApiResponseLike | void;
  send(body: string): ApiResponseLike | void;
  end?(body?: string): ApiResponseLike | void;
}

export interface SupabaseProductRow {
  id: string;
  name: string;
  price: number;
  description?: string | null;
  image_url: string;
  images?: string[] | null;
  category?: string | null;
  flower_type?: string[] | null;
  occasion?: string[] | null;
  updated_at?: string | null;
  created_at?: string | null;
}

export interface SupabaseSettingRow {
  key: string;
  value: Record<string, unknown>;
  updated_at?: string | null;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

export const DEFAULT_SITE_URL = 'https://sulleybanhoa.vercel.app';
export const DEFAULT_OG_IMAGE_PATH = '/og-default.jpg';

export const STORE_NAP_SERVER = {
  brandName: 'Sulley Floral Studio',
  vietnameseName: 'Sulley Floral Studio - Tiệm Hoa Trên Mây',
  phone: '034 908 1629',
  phoneE164: '+84349081629',
  email: 'dotanthanhvlog@gmail.com',
  address: '171bis Trần Huy Liệu, Phú Nhuận, TPHCM',
  addressLocality: 'Phú Nhuận',
  addressRegion: 'TP. Hồ Chí Minh',
  addressCountry: 'VN',
  zaloUrl: 'https://zalo.me/0349081629',
  openHours: '08:00 - 21:00 hàng ngày',
  openingHoursSpec: 'Mo-Su 08:00-21:00',
  priceRange: '250.000₫ - 5.000.000₫',
  latitude: 10.7966,
  longitude: 106.6787,
  sameAs: [
    'https://www.instagram.com/sulleybanhoa/',
    'https://www.facebook.com/profile.php?id=100071601660594',
    'https://zalo.me/0349081629',
  ],
} as const;

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

export function toSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProductSlug(product: { id: string; name: string }): string {
  const slug = toSlug(product.name || '');
  return slug || product.id;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function resolveSiteUrl(req?: ApiRequestLike): string {
  const configured = (process.env.VITE_SITE_URL || process.env.SITE_URL || '').trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const forwardedHost = req?.headers['x-forwarded-host'] || req?.headers.host;
  const rawHost = Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost;
  if (rawHost && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost.trim())) {
    const protoHeader = req?.headers['x-forwarded-proto'];
    const proto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader) || 'https';
    return `${proto === 'http' ? 'http' : 'https'}://${rawHost.trim()}`;
  }

  return DEFAULT_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl: string, siteUrl: string): string {
  const value = (pathOrUrl || '').trim();
  if (!value) return `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(value)) return value;
  const normalized = value.startsWith('/') ? value : `/${value}`;
  return `${siteUrl}${normalized}`;
}

export function formatVnd(amount: number): string {
  return `${Math.round(Number(amount) || 0).toLocaleString('vi-VN')} đ`;
}

export function buildSitemapXml(entries: SitemapUrlEntry[]): string {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const entry of entries) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }
    if (entry.changefreq) {
      lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    }
    if (entry.priority) {
      lines.push(`    <priority>${entry.priority}</priority>`);
    }
    lines.push('  </url>');
  }

  lines.push('</urlset>');
  return lines.join('\n');
}

export async function fetchSupabaseTable<T>(
  table: string,
  query: string,
  fetchImpl: typeof fetch = fetch,
): Promise<T[]> {
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const supabaseKey = (
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    ''
  ).trim();

  if (!supabaseUrl || !supabaseKey) {
    return [];
  }

  try {
    const response = await fetchImpl(`${supabaseUrl}/rest/v1/${table}?${query}`, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as unknown;
    return Array.isArray(data) ? (data as T[]) : [];
  } catch {
    return [];
  }
}

export function buildBotHtmlDocument(options: {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl: string;
  ogType?: 'website' | 'product';
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
  bodyHtml: string;
}): string {
  const title = escapeHtml(options.title);
  const description = escapeHtml(options.description);
  const canonicalUrl = escapeHtml(options.canonicalUrl);
  const imageUrl = escapeHtml(options.imageUrl);
  const ogType = options.ogType || 'website';

  const robotsOrCanonical = options.noindex
    ? '<meta name="robots" content="noindex, nofollow" />'
    : `<link rel="canonical" href="${canonicalUrl}" />`;

  const jsonLdScripts = (options.jsonLd || [])
    .map(
      (schema) => `    <script type="application/ld+json">${safeJsonLdStringify(schema)}</script>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    ${robotsOrCanonical}
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${escapeHtml(STORE_NAP_SERVER.brandName)}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${imageUrl}" />
${jsonLdScripts}
  </head>
  <body>
    <main>
      ${options.bodyHtml}
    </main>
  </body>
</html>`;
}
