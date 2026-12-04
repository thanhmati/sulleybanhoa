import type { IGeoCoordinates } from '@/types/seo';

export const DEFAULT_SITE_FALLBACK_URL = 'https://sulleybanhoa.vercel.app';

export const DEFAULT_OG_IMAGE_PATH = '/og-default.jpg';

export const DEFAULT_SEO_DESCRIPTION =
  'Sulley Floral Studio - Tiệm hoa trên mây tại Phú Nhuận, TP.HCM. Thiết kế hoa tươi phong cách Hàn Quốc tinh tế, giao nhanh 2H nội thành.';

export const STORE_NAP = {
  brandName: 'Sulley Floral Studio',
  vietnameseName: 'Sulley Floral Studio - Tiệm Hoa Trên Mây',
  phone: '034 908 1629',
  phoneE164: '+84349081629',
  email: 'dotanthanhvlog@gmail.com',
  address: '171bis Trần Huy Liệu, Phú Nhuận, TPHCM',
  streetAddress: '171bis Trần Huy Liệu',
  addressLocality: 'Phú Nhuận',
  addressRegion: 'TP. Hồ Chí Minh',
  addressCountry: 'VN',
  zaloUrl: 'https://zalo.me/0349081629',
  openHours: '08:00 - 21:00 hàng ngày',
  openingHoursSpec: 'Mo-Su 08:00-21:00',
  priceRange: '250.000₫ - 5.000.000₫',
  defaultGeo: {
    latitude: 10.7966,
    longitude: 106.6787,
  } satisfies IGeoCoordinates,
  sameAs: [
    'https://www.instagram.com/sulleybanhoa/',
    'https://www.facebook.com/profile.php?id=100071601660594',
    'https://zalo.me/0349081629',
  ],
} as const;

export function getSiteUrl(): string {
  const configured = (import.meta.env?.VITE_SITE_URL as string | undefined)?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_FALLBACK_URL;
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleanPath = pathname.split(/[?#]/)[0] || '/';
  const withLeadingSlash = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : '/';
}

export function toAbsoluteUrl(pathOrUrl: string, siteUrl: string = getSiteUrl()): string {
  const value = (pathOrUrl || '').trim();
  if (!value) return `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(value)) return value;
  const normalized = value.startsWith('/') ? value : `/${value}`;
  return `${siteUrl}${normalized}`;
}

export function buildCanonicalUrl(pathname: string, siteUrl: string = getSiteUrl()): string {
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? `${siteUrl}/` : `${siteUrl}${normalized}`;
}
