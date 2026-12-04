import {
  DEFAULT_OG_IMAGE_PATH,
  STORE_NAP,
  buildCanonicalUrl,
  getSiteUrl,
  toAbsoluteUrl,
} from '@/lib/constants/seo.constant';
import type { Product } from '@/types/product';
import type { IBreadcrumbItem, IGeoCoordinates, IJsonLdObject } from '@/types/seo';
import type { StoreContactConfig } from '@/types/store-setting';

const LEGACY_Q3_MAP_SIGNATURE = '0x31752900722c2fcf';

export function extractGeoFromMapIframeUrl(
  mapIframeUrl?: string,
  address?: string,
): IGeoCoordinates {
  const raw = (mapIframeUrl || '').trim();
  const isPhuNhuanAddress = (address || STORE_NAP.address).toLowerCase().includes('phú nhuận');

  if (!raw || (isPhuNhuanAddress && raw.includes(LEGACY_Q3_MAP_SIGNATURE))) {
    return STORE_NAP.defaultGeo;
  }

  const lngMatch = raw.match(/!2d(-?\d+(?:\.\d+)?)/);
  const latMatch = raw.match(/!3d(-?\d+(?:\.\d+)?)/);
  if (lngMatch && latMatch) {
    const latitude = Number(latMatch[1]);
    const longitude = Number(lngMatch[1]);
    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return { latitude, longitude };
    }
  }

  return STORE_NAP.defaultGeo;
}

export function normalizePhoneE164(phone?: string): string {
  const digits = (phone || STORE_NAP.phone).replace(/\D/g, '');
  if (!digits) return STORE_NAP.phoneE164;
  if (digits.startsWith('84')) return `+${digits}`;
  if (digits.startsWith('0')) return `+84${digits.slice(1)}`;
  return `+${digits}`;
}

export function buildWebSiteSchema(siteUrl: string = getSiteUrl()): IJsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: STORE_NAP.vietnameseName,
    alternateName: ['Sulley Bán Hoa', 'Sulleybanhoa', 'Tiệm Hoa Trên Mây'],
    url: `${siteUrl}/`,
    inLanguage: 'vi-VN',
  };
}

export function buildFloristSchema(
  contact?: Partial<StoreContactConfig>,
  siteUrl: string = getSiteUrl(),
): IJsonLdObject {
  const addressText = contact?.address?.trim() || STORE_NAP.address;
  const phone = normalizePhoneE164(contact?.phone);
  const email = contact?.email?.trim() || STORE_NAP.email;
  const geo = extractGeoFromMapIframeUrl(contact?.mapIframeUrl, addressText);
  const sameAs = Array.from(
    new Set([
      ...STORE_NAP.sameAs,
      ...(contact?.zaloUrl && /^https?:\/\//i.test(contact.zaloUrl)
        ? [contact.zaloUrl.trim()]
        : []),
    ]),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    '@id': `${siteUrl}/#florist`,
    name: STORE_NAP.vietnameseName,
    url: `${siteUrl}/`,
    image: toAbsoluteUrl(contact?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl),
    logo: toAbsoluteUrl('/apple-touch-icon.png', siteUrl),
    telephone: phone,
    email,
    priceRange: STORE_NAP.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: addressText,
      addressLocality: STORE_NAP.addressLocality,
      addressRegion: STORE_NAP.addressRegion,
      addressCountry: STORE_NAP.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHours: STORE_NAP.openingHoursSpec,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '21:00',
      },
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Phú Nhuận, TP. Hồ Chí Minh' },
      { '@type': 'City', name: 'TP. Hồ Chí Minh' },
    ],
    sameAs,
  };
}

export function buildProductSchema(
  product: Pick<Product, 'id' | 'name' | 'description' | 'price' | 'imageUrl' | 'images'>,
  categoryName: string,
  canonicalUrl: string,
  siteUrl: string = getSiteUrl(),
): IJsonLdObject {
  const rawImages =
    product.images && product.images.length > 0 ? product.images : [product.imageUrl];
  const absoluteImages = rawImages.filter(Boolean).map((img) => toAbsoluteUrl(img, siteUrl));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.id,
    category: categoryName || 'Hoa tươi',
    description:
      product.description?.trim() ||
      `${product.name} - Thiết kế hoa tươi phong cách Hàn Quốc tại ${STORE_NAP.vietnameseName}.`,
    image:
      absoluteImages.length > 0 ? absoluteImages : [toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, siteUrl)],
    brand: {
      '@type': 'Brand',
      name: STORE_NAP.brandName,
    },
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: 'VND',
      price: Math.round(Number(product.price) || 0),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Florist',
        '@id': `${siteUrl}/#florist`,
        name: STORE_NAP.vietnameseName,
      },
    },
  };
}

export function buildBreadcrumbSchema(
  items: IBreadcrumbItem[],
  siteUrl: string = getSiteUrl(),
): IJsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path, siteUrl),
    })),
  };
}

export function buildFaqSchema(items: Array<{ question: string; answer: string }>): IJsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items
      .filter((item) => item.question.trim() && item.answer.trim())
      .map((item) => ({
        '@type': 'Question',
        name: item.question.trim(),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer.trim(),
        },
      })),
  };
}
