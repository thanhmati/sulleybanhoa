import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSitemapXml, resolveSiteUrl, safeJsonLdStringify, toSlug } from './_seo.js';
import sitemapHandler, { generateSitemapEntries } from './sitemap.js';
import botMetaHandler, { renderBotPage } from './bot-meta.js';

function createMockFetch(routes) {
  return async (input) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    for (const [key, payload] of Object.entries(routes)) {
      if (url.includes(key)) {
        return new Response(JSON.stringify(payload), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
}

function createMockRes() {
  const headers = {};
  let statusCode = 200;
  let body = '';
  const res = {
    status(code) {
      statusCode = code;
      return res;
    },
    setHeader(name, value) {
      headers[name.toLowerCase()] = value;
      return res;
    },
    send(content) {
      body = content;
      return res;
    },
  };
  return {
    res,
    get statusCode() {
      return statusCode;
    },
    get body() {
      return body;
    },
    headers,
  };
}

test('toSlug normalizes Vietnamese diacritics and đ/Đ consistently', () => {
  assert.equal(toSlug('Bó Hoa Đêm Trắng'), 'bo-hoa-dem-trang');
  assert.equal(toSlug('Sương Mai'), 'suong-mai');
});

test('safeJsonLdStringify escapes HTML-sensitive characters to prevent XSS breakout', () => {
  const serialized = safeJsonLdStringify({ name: '</script><script>alert(1)</script>&' });
  assert.equal(serialized.includes('</script>'), false);
  assert.equal(serialized.includes('\\u003c/script\\u003e'), true);
});

test('resolveSiteUrl prefers VITE_SITE_URL and falls back cleanly to forwarded host', () => {
  const prevSiteUrl = process.env.VITE_SITE_URL;
  try {
    process.env.VITE_SITE_URL = 'https://sulleybanhoa.vercel.app/';
    assert.equal(resolveSiteUrl(), 'https://sulleybanhoa.vercel.app');

    delete process.env.VITE_SITE_URL;
    const req = {
      headers: {
        'x-forwarded-host': 'preview-sulleybanhoa.vercel.app',
        'x-forwarded-proto': 'https',
      },
    };
    assert.equal(resolveSiteUrl(req), 'https://preview-sulleybanhoa.vercel.app');
  } finally {
    if (prevSiteUrl !== undefined) {
      process.env.VITE_SITE_URL = prevSiteUrl;
    } else {
      delete process.env.VITE_SITE_URL;
    }
  }
});

test('generateSitemapEntries & buildSitemapXml produce valid XML with deduplicated product slugs', async () => {
  const prevUrl = process.env.VITE_SUPABASE_URL;
  const prevKey = process.env.VITE_SUPABASE_ANON_KEY;
  process.env.VITE_SUPABASE_URL = 'https://example.supabase.co';
  process.env.VITE_SUPABASE_ANON_KEY = 'anon_test_key';

  try {
    const mockFetch = createMockFetch({
      '/rest/v1/products': [
        {
          id: '11111111-1111-4111-a111-111111111101',
          name: 'Sương Mai',
          updated_at: '2026-12-01T10:00:00Z',
        },
        {
          id: '11111111-1111-4111-a111-111111111102',
          name: 'Sương Mai',
          updated_at: '2026-12-01T11:00:00Z',
        },
        {
          id: '11111111-1111-4111-a111-111111111103',
          name: 'Hồng & Cẩm Tú Cầu',
          updated_at: '2026-12-02T09:00:00Z',
        },
      ],
    });

    const entries = await generateSitemapEntries('https://sulleybanhoa.vercel.app', mockFetch);
    assert.equal(entries.length, 6);
    assert.equal(entries[4].loc, 'https://sulleybanhoa.vercel.app/product/suong-mai');
    assert.equal(entries[5].loc, 'https://sulleybanhoa.vercel.app/product/hong-cam-tu-cau');

    const xml = buildSitemapXml(entries);
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(xml, /<loc>https:\/\/sulleybanhoa\.vercel\.app\/product\/suong-mai<\/loc>/);
    assert.match(xml, /<lastmod>2026-12-01T10:00:00\.000Z<\/lastmod>/);
  } finally {
    if (prevUrl !== undefined) process.env.VITE_SUPABASE_URL = prevUrl;
    else delete process.env.VITE_SUPABASE_URL;
    if (prevKey !== undefined) process.env.VITE_SUPABASE_ANON_KEY = prevKey;
    else delete process.env.VITE_SUPABASE_ANON_KEY;
  }
});

test('renderBotPage renders Product + Breadcrumb JSON-LD and OG tags for product slug', async () => {
  const prevUrl = process.env.VITE_SUPABASE_URL;
  const prevKey = process.env.VITE_SUPABASE_ANON_KEY;
  process.env.VITE_SUPABASE_URL = 'https://example.supabase.co';
  process.env.VITE_SUPABASE_ANON_KEY = 'anon_test_key';

  try {
    const mockFetch = createMockFetch({
      '/rest/v1/store_settings': [
        {
          key: 'store_contact',
          value: {
            phone: '034 908 1629',
            email: 'dotanthanhvlog@gmail.com',
            address: '171bis Trần Huy Liệu, Phú Nhuận, TPHCM',
            openHours: '08:00 - 21:00 hàng ngày',
          },
        },
      ],
      '/rest/v1/products': [
        {
          id: '11111111-1111-4111-a111-111111111101',
          name: 'Sương Mai',
          price: 450000,
          description: 'Bó hoa hồng trắng tinh khôi.',
          image_url: 'https://cdn.example.com/suong-mai.webp',
          images: ['https://cdn.example.com/suong-mai.webp'],
        },
      ],
    });

    const found = await renderBotPage(
      '/product/suong-mai',
      'https://sulleybanhoa.vercel.app',
      mockFetch,
    );
    assert.equal(found.status, 200);
    assert.match(found.html, /<html lang="vi">/);
    assert.match(
      found.html,
      /<link rel="canonical" href="https:\/\/sulleybanhoa\.vercel\.app\/product\/suong-mai" \/>/,
    );
    assert.match(
      found.html,
      /<meta property="og:image" content="https:\/\/cdn\.example\.com\/suong-mai\.webp" \/>/,
    );
    assert.match(found.html, /"@type":"Product"/);
    assert.match(found.html, /"priceCurrency":"VND"/);
    assert.match(found.html, /"price":450000/);

    const missing = await renderBotPage(
      '/product/khong-ton-tai',
      'https://sulleybanhoa.vercel.app',
      mockFetch,
    );
    assert.equal(missing.status, 404);
    assert.match(missing.html, /<meta name="robots" content="noindex, nofollow" \/>/);
  } finally {
    if (prevUrl !== undefined) process.env.VITE_SUPABASE_URL = prevUrl;
    else delete process.env.VITE_SUPABASE_URL;
    if (prevKey !== undefined) process.env.VITE_SUPABASE_ANON_KEY = prevKey;
    else delete process.env.VITE_SUPABASE_ANON_KEY;
  }
});

test('renderBotPage renders Florist JSON-LD, product links, and Content Parity on homepage & /shop', async () => {
  const prevUrl = process.env.VITE_SUPABASE_URL;
  const prevKey = process.env.VITE_SUPABASE_ANON_KEY;
  process.env.VITE_SUPABASE_URL = 'https://example.supabase.co';
  process.env.VITE_SUPABASE_ANON_KEY = 'anon_test_key';

  try {
    const mockFetch = createMockFetch({
      '/rest/v1/store_settings': [],
      '/rest/v1/categories': [{ id: 'cat-1', key: 'bouquet', name: 'Hoa bó Hàn Quốc' }],
      '/rest/v1/occasions': [{ id: 'occ-1', name: 'Sinh nhật', description: 'Hoa tặng sinh nhật' }],
      '/rest/v1/flower_types': [{ id: 'fl-1', name: 'Hoa Tulip' }],
      '/rest/v1/products': [
        {
          id: '11111111-1111-4111-a111-111111111101',
          name: 'Sương Mai',
          price: 450000,
          description: 'Bó hoa tulip trắng tinh khôi.',
          image_url: 'https://cdn.example.com/suong-mai.webp',
          category: 'bouquet',
          flower_type: ['fl-1'],
          occasion: ['occ-1'],
          is_best_seller: true,
        },
      ],
    });

    const home = await renderBotPage('/', 'https://sulleybanhoa.vercel.app', mockFetch);
    assert.equal(home.status, 200);
    assert.match(
      home.html,
      /<meta name="google-site-verification" content="B6hetkIN6sIQSFBNXGr895c7F5Ea76LKzzFlwoOgT44" \/>/,
    );
    assert.match(home.html, /"@type":"Florist"/);
    assert.match(home.html, /"@type":"ItemList"/);
    assert.match(home.html, /href="https:\/\/sulleybanhoa\.vercel\.app\/product\/suong-mai"/);
    assert.match(home.html, /171bis Trần Huy Liệu, Phú Nhuận, TPHCM/);
    assert.match(home.html, /dotanthanhvlog@gmail\.com/);
    assert.match(home.html, /\+84349081629/);

    const shop = await renderBotPage('/shop', 'https://sulleybanhoa.vercel.app', mockFetch);
    assert.equal(shop.status, 200);
    assert.match(shop.html, /"@type":"CollectionPage"/);
    assert.match(shop.html, /Hoa bó Hàn Quốc/);
    assert.match(shop.html, /Hoa Tulip/);
    assert.match(shop.html, /href="https:\/\/sulleybanhoa\.vercel\.app\/product\/suong-mai"/);
  } finally {
    if (prevUrl !== undefined) process.env.VITE_SUPABASE_URL = prevUrl;
    else delete process.env.VITE_SUPABASE_URL;
    if (prevKey !== undefined) process.env.VITE_SUPABASE_ANON_KEY = prevKey;
    else delete process.env.VITE_SUPABASE_ANON_KEY;
  }
});

test('sitemapHandler & botMetaHandler emit expected headers and support raw Node ServerResponse', async () => {
  const prevUrl = process.env.VITE_SUPABASE_URL;
  const prevKey = process.env.VITE_SUPABASE_ANON_KEY;
  delete process.env.VITE_SUPABASE_URL;
  delete process.env.VITE_SUPABASE_ANON_KEY;

  try {
    const req = {
      headers: { host: 'sulleybanhoa.vercel.app' },
      url: '/api/bot-meta?path=/contact',
    };

    const sitemapMock = createMockRes();
    await sitemapHandler(req, sitemapMock.res);
    assert.equal(sitemapMock.statusCode, 200);
    assert.match(sitemapMock.headers['content-type'], /application\/xml/);
    assert.match(sitemapMock.headers['cache-control'], /s-maxage=3600/);

    const botMock = createMockRes();
    await botMetaHandler(req, botMock.res);
    assert.equal(botMock.statusCode, 200);
    assert.match(botMock.headers['content-type'], /text\/html/);
    assert.equal(botMock.headers['vary'], 'User-Agent');
    assert.match(botMock.body, /Liên hệ/);

    // Verify raw Node ServerResponse fallback (no .status()/.send())
    let rawEnded = '';
    const rawRes = {
      statusCode: 0,
      setHeader() {},
      end(body) {
        rawEnded = body;
      },
    };
    await sitemapHandler(req, rawRes);
    assert.equal(rawRes.statusCode, 200);
    assert.match(rawEnded, /<urlset/);
  } finally {
    if (prevUrl !== undefined) process.env.VITE_SUPABASE_URL = prevUrl;
    if (prevKey !== undefined) process.env.VITE_SUPABASE_ANON_KEY = prevKey;
  }
});
