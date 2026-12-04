import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_SEO_DESCRIPTION,
  STORE_NAP,
  buildCanonicalUrl,
  getSiteUrl,
  toAbsoluteUrl,
} from '@/lib/constants/seo.constant';
import type { ISEOProps } from '@/types/seo';

export const SEO = ({
  title,
  description,
  name = STORE_NAP.brandName,
  type = 'website',
  image,
  url,
  canonicalPath,
  noindex = false,
  jsonLd,
}: ISEOProps) => {
  const location = useLocation();
  const siteUrl = getSiteUrl();

  const siteTitle = title.includes(STORE_NAP.brandName)
    ? title
    : `${title} | ${STORE_NAP.vietnameseName}`;
  const metaDescription = description?.trim() || DEFAULT_SEO_DESCRIPTION;
  const metaImage = toAbsoluteUrl(image || DEFAULT_OG_IMAGE_PATH, siteUrl);
  const canonicalUrl = url
    ? toAbsoluteUrl(url, siteUrl)
    : buildCanonicalUrl(canonicalPath ?? location.pathname, siteUrl);

  const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <html lang="vi" />
      <title>{siteTitle}</title>
      <meta name="description" content={metaDescription} />

      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <link rel="canonical" href={canonicalUrl} />
      )}

      {/* Open Graph / Facebook / Zalo */}
      <meta property="og:locale" content="vi_VN" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={name} />

      {/* Twitter / X */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Structured Data JSON-LD */}
      {jsonLdList.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};
