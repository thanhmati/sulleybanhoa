import {
  DEFAULT_OG_IMAGE_PATH,
  STORE_NAP_SERVER,
  buildBotHtmlDocument,
  escapeHtml,
  fetchSupabaseTable,
  formatVnd,
  getProductSlug,
  isUuid,
  resolveSiteUrl,
  toAbsoluteUrl,
  toSlug,
  type ApiRequestLike,
  type ApiResponseLike,
  type SupabaseProductRow,
  type SupabaseSettingRow,
} from './_seo.ts';

interface ContactSettingValue {
  phone?: string;
  email?: string;
  address?: string;
  zaloUrl?: string;
  openHours?: string;
  bannerImageUrl?: string;
}

interface HeroSettingValue {
  title?: string;
  subtitle?: string;
  heroImageUrl?: string;
  bannerImageUrl?: string;
  storyImageUrl?: string;
}

function buildFloristJsonLd(
  siteUrl: string,
  contact?: ContactSettingValue,
): Record<string, unknown> {
  const address = contact?.address?.trim() || STORE_NAP_SERVER.address;
  const email = contact?.email?.trim() || STORE_NAP_SERVER.email;
  const phoneDigits = (contact?.phone || STORE_NAP_SERVER.phone).replace(/\D/g, '');
  const phoneE164 = phoneDigits
    ? phoneDigits.startsWith('84')
      ? `+${phoneDigits}`
      : phoneDigits.startsWith('0')
        ? `+84${phoneDigits.slice(1)}`
        : `+${phoneDigits}`
    : STORE_NAP_SERVER.phoneE164;

  return {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    '@id': `${siteUrl}/#florist`,
    name: STORE_NAP_SERVER.vietnameseName,
    url: `${siteUrl}/`,
    image: toAbsoluteUrl(contact?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl),
    telephone: phoneE164,
    email,
    priceRange: STORE_NAP_SERVER.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address,
      addressLocality: STORE_NAP_SERVER.addressLocality,
      addressRegion: STORE_NAP_SERVER.addressRegion,
      addressCountry: STORE_NAP_SERVER.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: STORE_NAP_SERVER.latitude,
      longitude: STORE_NAP_SERVER.longitude,
    },
    openingHours: STORE_NAP_SERVER.openingHoursSpec,
    sameAs: STORE_NAP_SERVER.sameAs,
  };
}

function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  siteUrl: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${siteUrl}/` : `${siteUrl}${item.path}`,
    })),
  };
}

export async function renderBotPage(
  rawPath: string,
  siteUrl: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ status: number; html: string }> {
  const cleanPath = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';

  const settingsRows = await fetchSupabaseTable<SupabaseSettingRow>(
    'store_settings',
    'select=key,value',
    fetchImpl,
  );
  const settingsMap = new Map<string, Record<string, unknown>>(
    settingsRows.map((row) => [row.key, row.value || {}]),
  );

  const contact = settingsMap.get('store_contact') as ContactSettingValue | undefined;
  const floristSchema = buildFloristJsonLd(siteUrl, contact);

  // Product Detail Route: /product/:slug
  if (cleanPath.startsWith('/product/')) {
    const rawSlug = decodeURIComponent(cleanPath.slice('/product/'.length)).trim();
    const products = await fetchSupabaseTable<SupabaseProductRow>(
      'products',
      'select=id,name,price,description,image_url,images,category,flower_type,occasion&order=created_at.desc',
      fetchImpl,
    );

    const normalizedTarget = toSlug(rawSlug);
    const matched = products.find((p) =>
      isUuid(rawSlug)
        ? p.id === rawSlug
        : getProductSlug(p) === normalizedTarget || p.id === rawSlug,
    );

    if (!matched) {
      return {
        status: 404,
        html: buildBotHtmlDocument({
          title: `Không tìm thấy sản phẩm | ${STORE_NAP_SERVER.vietnameseName}`,
          description: 'Sản phẩm bạn đang tìm kiếm có thể đã tạm ngưng hoặc không tồn tại.',
          canonicalUrl: `${siteUrl}${cleanPath}`,
          imageUrl: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, siteUrl),
          noindex: true,
          bodyHtml: `<h1>Không tìm thấy sản phẩm</h1><p><a href="${escapeHtml(siteUrl)}/shop">Xem toàn bộ mẫu hoa tại Sulley</a></p>`,
        }),
      };
    }

    const canonicalSlug = getProductSlug(matched);
    const canonicalPath = `/product/${canonicalSlug}`;
    const canonicalUrl = `${siteUrl}${canonicalPath}`;
    const imageUrl = toAbsoluteUrl(matched.image_url || DEFAULT_OG_IMAGE_PATH, siteUrl);
    const allImages = (
      matched.images && matched.images.length > 0 ? matched.images : [matched.image_url]
    )
      .filter(Boolean)
      .map((img) => toAbsoluteUrl(img, siteUrl));
    const description =
      matched.description?.trim() ||
      `${matched.name} giá ${formatVnd(matched.price)} - Thiết kế hoa tươi phong cách Hàn Quốc tại ${STORE_NAP_SERVER.vietnameseName}, giao nhanh 2H TP.HCM.`;

    const productSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: matched.name,
      sku: matched.id,
      description,
      image: allImages.length > 0 ? allImages : [imageUrl],
      brand: { '@type': 'Brand', name: STORE_NAP_SERVER.brandName },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'VND',
        price: Math.round(Number(matched.price) || 0),
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Florist',
          '@id': `${siteUrl}/#florist`,
          name: STORE_NAP_SERVER.vietnameseName,
        },
      },
    };

    return {
      status: 200,
      html: buildBotHtmlDocument({
        title: `${matched.name} | ${STORE_NAP_SERVER.vietnameseName}`,
        description,
        canonicalUrl,
        imageUrl,
        ogType: 'product',
        jsonLd: [
          productSchema,
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Cửa hàng', path: '/shop' },
              { name: matched.name, path: canonicalPath },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `
          <h1>${escapeHtml(matched.name)}</h1>
          <p>Giá: ${escapeHtml(formatVnd(matched.price))}</p>
          <p>${escapeHtml(description)}</p>
          <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(matched.name)}" />
          <p>Địa chỉ: ${escapeHtml(contact?.address || STORE_NAP_SERVER.address)} | Hotline: ${escapeHtml(contact?.phone || STORE_NAP_SERVER.phone)}</p>
        `,
      }),
    };
  }

  // Static public pages: /, /shop, /about, /contact
  if (cleanPath === '/shop') {
    const shopHero = settingsMap.get('shop_hero') as HeroSettingValue | undefined;
    const title = `${shopHero?.title || 'Bộ Sưu Tập Hoa Tươi Hàn Quốc'} | ${STORE_NAP_SERVER.vietnameseName}`;
    const description =
      shopHero?.subtitle ||
      'Khám phá các thiết kế hoa bó, giỏ hoa và hộp hoa tươi phong cách Hàn Quốc tại Phú Nhuận, TP.HCM. Giao nhanh 2H nội thành.';
    const imageUrl = toAbsoluteUrl(shopHero?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    return {
      status: 200,
      html: buildBotHtmlDocument({
        title,
        description,
        canonicalUrl: `${siteUrl}/shop`,
        imageUrl,
        jsonLd: [
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Cửa hàng', path: '/shop' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `<h1>${escapeHtml(shopHero?.title || 'Bộ Sưu Tập Hoa Tươi')}</h1><p>${escapeHtml(description)}</p>`,
      }),
    };
  }

  if (cleanPath === '/about') {
    const about = settingsMap.get('about_page') as HeroSettingValue | undefined;
    const description =
      'Câu chuyện của Sulley Floral Studio - Tiệm hoa trên mây tại Phú Nhuận, TP.HCM với những thiết kế hoa tươi phong cách Hàn Quốc tối giản và tinh tế.';
    const imageUrl = toAbsoluteUrl(about?.storyImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    return {
      status: 200,
      html: buildBotHtmlDocument({
        title: `Về chúng tôi | ${STORE_NAP_SERVER.vietnameseName}`,
        description,
        canonicalUrl: `${siteUrl}/about`,
        imageUrl,
        jsonLd: [
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Về chúng tôi', path: '/about' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `<h1>Về Sulley Floral Studio</h1><p>${escapeHtml(description)}</p>`,
      }),
    };
  }

  if (cleanPath === '/contact') {
    const address = contact?.address || STORE_NAP_SERVER.address;
    const phone = contact?.phone || STORE_NAP_SERVER.phone;
    const email = contact?.email || STORE_NAP_SERVER.email;
    const openHours = contact?.openHours || STORE_NAP_SERVER.openHours;
    const description = `Liên hệ Sulley Floral Studio tại ${address} để tư vấn thiết kế hoa tươi phong cách Hàn Quốc. Hotline: ${phone}.`;
    const imageUrl = toAbsoluteUrl(contact?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    return {
      status: 200,
      html: buildBotHtmlDocument({
        title: `Liên hệ | ${STORE_NAP_SERVER.vietnameseName}`,
        description,
        canonicalUrl: `${siteUrl}/contact`,
        imageUrl,
        jsonLd: [
          floristSchema,
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Liên hệ', path: '/contact' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `<h1>Liên hệ Sulley Floral Studio</h1><p>${escapeHtml(address)} - ${escapeHtml(phone)} - ${escapeHtml(email)} - ${escapeHtml(openHours)}</p>`,
      }),
    };
  }

  // Homepage (/)
  const hero = settingsMap.get('landing_hero') as HeroSettingValue | undefined;
  const homeTitle = 'Sulley Floral Studio - Tiệm Hoa Tươi Hàn Quốc Phú Nhuận, TP.HCM';
  const homeDesc =
    hero?.subtitle ||
    `Sulley Floral Studio - Tiệm hoa trên mây tại ${STORE_NAP_SERVER.address}. Thiết kế hoa tươi phong cách Hàn Quốc tinh tế, giao nhanh 2H nội thành.`;
  const homeImage = toAbsoluteUrl(hero?.heroImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);
  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: STORE_NAP_SERVER.vietnameseName,
    url: `${siteUrl}/`,
    inLanguage: 'vi-VN',
  };

  return {
    status: 200,
    html: buildBotHtmlDocument({
      title: homeTitle,
      description: homeDesc,
      canonicalUrl: `${siteUrl}/`,
      imageUrl: homeImage,
      jsonLd: [websiteSchema, floristSchema],
      bodyHtml: `<h1>${escapeHtml(homeTitle)}</h1><p>${escapeHtml(homeDesc)}</p><nav><a href="${escapeHtml(siteUrl)}/shop">Cửa hàng hoa tươi</a> | <a href="${escapeHtml(siteUrl)}/about">Về chúng tôi</a> | <a href="${escapeHtml(siteUrl)}/contact">Liên hệ</a></nav>`,
    }),
  };
}

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  const siteUrl = resolveSiteUrl(req);
  const pathParam = req.query?.path;
  const rawPath = Array.isArray(pathParam) ? pathParam[0] : pathParam || '/';

  const { status, html } = await renderBotPage(rawPath, siteUrl);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Vary', 'User-Agent');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  res.status(status).send(html);
}
