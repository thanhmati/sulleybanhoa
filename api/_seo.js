export const DEFAULT_SITE_URL = 'https://sulleybanhoa.vercel.app';
export const DEFAULT_OG_IMAGE_PATH = '/og-default.jpg';
export const GOOGLE_SITE_VERIFICATION = 'B6hetkIN6sIQSFBNXGr895c7F5Ea76LKzzFlwoOgT44';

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
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value) {
  return UUID_REGEX.test(String(value || '').trim());
}

export function toSlug(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProductSlug(product) {
  const slug = toSlug(product?.name || '');
  return slug || String(product?.id || '');
}

export function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLdStringify(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function resolveSiteUrl(req) {
  const configured = (process.env.VITE_SITE_URL || process.env.SITE_URL || '').trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const headers = req?.headers || {};
  const forwardedHost = headers['x-forwarded-host'] || headers.host;
  const rawHost = Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost;
  if (rawHost && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost.trim())) {
    const protoHeader = headers['x-forwarded-proto'];
    const proto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader) || 'https';
    return `${proto === 'http' ? 'http' : 'https'}://${rawHost.trim()}`;
  }

  return DEFAULT_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl, siteUrl) {
  const value = String(pathOrUrl || '').trim();
  if (!value) return `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(value)) return value;
  const normalized = value.startsWith('/') ? value : `/${value}`;
  return `${siteUrl}${normalized}`;
}

export function formatVnd(amount) {
  return `${Math.round(Number(amount) || 0).toLocaleString('vi-VN')} đ`;
}

export function sendResponse(res, statusCode, body) {
  if (typeof res.status === 'function' && typeof res.send === 'function') {
    res.status(statusCode).send(body);
    return;
  }
  res.statusCode = statusCode;
  if (typeof res.end === 'function') {
    res.end(body);
  }
}

export function buildSitemapXml(entries) {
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

export async function fetchSupabaseTable(table, query, fetchImpl = fetch) {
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

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function buildBotHtmlDocument(options) {
  const siteUrl = options.siteUrl || DEFAULT_SITE_URL;
  const title = escapeHtml(options.title);
  const description = escapeHtml(options.description);
  const canonicalUrl = escapeHtml(options.canonicalUrl);
  const imageUrl = escapeHtml(options.imageUrl);
  const ogType = options.ogType || 'website';
  const contact = options.contact || {};
  const address = escapeHtml(contact.address || STORE_NAP_SERVER.address);
  const phone = escapeHtml(contact.phone || STORE_NAP_SERVER.phone);
  const phoneDigits =
    String(contact.phone || STORE_NAP_SERVER.phone).replace(/\D/g, '') || '0349081629';
  const email = escapeHtml(contact.email || STORE_NAP_SERVER.email);
  const openHours = escapeHtml(contact.openHours || STORE_NAP_SERVER.openHours);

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
    <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />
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
    <header>
      <a href="${escapeHtml(siteUrl)}/">${escapeHtml(STORE_NAP_SERVER.vietnameseName)}</a>
      <nav aria-label="Điều hướng chính">
        <a href="${escapeHtml(siteUrl)}/">Trang chủ</a>
        <a href="${escapeHtml(siteUrl)}/shop">Cửa hàng</a>
        <a href="${escapeHtml(siteUrl)}/about">Về chúng tôi</a>
        <a href="${escapeHtml(siteUrl)}/contact">Liên hệ</a>
      </nav>
    </header>
    <main>
      ${options.bodyHtml}
    </main>
    <footer>
      <address>
        <p>${escapeHtml(STORE_NAP_SERVER.vietnameseName)}</p>
        <p>Địa chỉ: ${address}</p>
        <p>Hotline: <a href="tel:${escapeHtml(phoneDigits)}">${phone}</a></p>
        <p>Email: <a href="mailto:${email}">${email}</a></p>
        <p>Giờ mở cửa: ${openHours}</p>
      </address>
    </footer>
  </body>
</html>`;
}
