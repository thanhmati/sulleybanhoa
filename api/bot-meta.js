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
  sendResponse,
  toAbsoluteUrl,
  toSlug,
} from './_seo.js';

function resolveCategoryName(product, categories) {
  const matched = categories.find(
    (c) => c.key === product.category || c.id === product.category || c.id === product.category_id,
  );
  return matched?.name || product.category || 'Hoa tươi';
}

function resolveMetadataNames(values, lookupList) {
  if (!Array.isArray(values)) return [];
  return values
    .map((val) => lookupList.find((item) => item.id === val || item.name === val)?.name || val)
    .filter(Boolean);
}

function renderProductCardHtml(
  product,
  siteUrl,
  categories,
  flowerTypes,
  occasions,
  headingTag = 'h3',
) {
  const slug = getProductSlug(product);
  const href = `${siteUrl}/product/${encodeURIComponent(slug)}`;
  const img = toAbsoluteUrl(product.image_url || DEFAULT_OG_IMAGE_PATH, siteUrl);
  const categoryName = resolveCategoryName(product, categories);
  const flowers = resolveMetadataNames(product.flower_type, flowerTypes);
  const occasionList = resolveMetadataNames(product.occasion, occasions);

  return `
    <article>
      <a href="${escapeHtml(href)}">
        <img src="${escapeHtml(img)}" alt="${escapeHtml(product.name)}" />
        <${headingTag}>${escapeHtml(product.name)}</${headingTag}>
      </a>
      <p>Giá: ${escapeHtml(formatVnd(product.price))} | Danh mục: ${escapeHtml(categoryName)}</p>
      ${product.description ? `<p>${escapeHtml(product.description)}</p>` : ''}
      ${flowers.length > 0 ? `<p>Thành phần: ${escapeHtml(flowers.join(', '))}</p>` : ''}
      ${occasionList.length > 0 ? `<p>Dịp tặng: ${escapeHtml(occasionList.join(', '))}</p>` : ''}
    </article>`;
}

function buildItemListJsonLd(products, siteUrl, listName) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: `${siteUrl}/product/${encodeURIComponent(getProductSlug(product))}`,
    })),
  };
}

function buildFloristJsonLd(siteUrl, contact) {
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
    logo: toAbsoluteUrl('/apple-touch-icon.png', siteUrl),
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
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Phú Nhuận, TP. Hồ Chí Minh' },
      { '@type': 'City', name: 'TP. Hồ Chí Minh' },
    ],
    sameAs: STORE_NAP_SERVER.sameAs,
  };
}

function buildBreadcrumbJsonLd(items, siteUrl) {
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

export async function renderBotPage(rawPath, siteUrl, fetchImpl = fetch) {
  const cleanPath =
    String(rawPath || '/')
      .split('?')[0]
      .replace(/\/+$/, '') || '/';
  const needsCatalog =
    cleanPath === '/' || cleanPath === '/shop' || cleanPath.startsWith('/product/');

  const [settingsRows, products, categories, occasions, flowerTypes] = await Promise.all([
    fetchSupabaseTable('store_settings', 'select=key,value', fetchImpl),
    needsCatalog
      ? fetchSupabaseTable(
          'products',
          'select=id,name,price,description,image_url,images,category,category_id,flower_type,occasion,is_best_seller,is_new&order=created_at.desc',
          fetchImpl,
        )
      : Promise.resolve([]),
    needsCatalog
      ? fetchSupabaseTable('categories', 'select=id,key,name,description', fetchImpl)
      : Promise.resolve([]),
    needsCatalog
      ? fetchSupabaseTable('occasions', 'select=id,name,description', fetchImpl)
      : Promise.resolve([]),
    needsCatalog
      ? fetchSupabaseTable('flower_types', 'select=id,name,description', fetchImpl)
      : Promise.resolve([]),
  ]);

  const settingsMap = new Map(settingsRows.map((row) => [row.key, row.value || {}]));
  const contact = settingsMap.get('store_contact');
  const floristSchema = buildFloristJsonLd(siteUrl, contact);

  // 1. Product Detail Route: /product/:slug
  if (cleanPath.startsWith('/product/')) {
    const rawSlug = decodeURIComponent(cleanPath.slice('/product/'.length)).trim();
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
          siteUrl,
          contact,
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
    const categoryName = resolveCategoryName(matched, categories);
    const flowerNames = resolveMetadataNames(matched.flower_type, flowerTypes);
    const occasionNames = resolveMetadataNames(matched.occasion, occasions);
    const imageUrl = toAbsoluteUrl(matched.image_url || DEFAULT_OG_IMAGE_PATH, siteUrl);
    const allImages = (
      matched.images && matched.images.length > 0 ? matched.images : [matched.image_url]
    )
      .filter(Boolean)
      .map((img) => toAbsoluteUrl(img, siteUrl));
    const description =
      matched.description?.trim() ||
      `${matched.name} (${categoryName}) giá ${formatVnd(matched.price)} - Thiết kế hoa tươi phong cách Hàn Quốc tại ${STORE_NAP_SERVER.vietnameseName}, giao nhanh 2H TP.HCM.`;

    const related = products
      .filter((p) => p.id !== matched.id && p.category === matched.category)
      .slice(0, 3);
    const relatedFallback =
      related.length > 0 ? related : products.filter((p) => p.id !== matched.id).slice(0, 3);

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: matched.name,
      sku: matched.id,
      category: categoryName,
      description,
      image: allImages.length > 0 ? allImages : [imageUrl],
      brand: { '@type': 'Brand', name: STORE_NAP_SERVER.brandName },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'VND',
        price: Math.round(Number(matched.price) || 0),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Florist',
          '@id': `${siteUrl}/#florist`,
          name: STORE_NAP_SERVER.vietnameseName,
        },
      },
    };

    const contactPhone = contact?.phone || STORE_NAP_SERVER.phone;
    const contactDigits = contactPhone.replace(/\D/g, '') || '0349081629';
    const zaloHref = contact?.zaloUrl || `https://zalo.me/${contactDigits}`;

    return {
      status: 200,
      html: buildBotHtmlDocument({
        siteUrl,
        contact,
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
          <nav aria-label="Breadcrumb">
            <a href="${escapeHtml(siteUrl)}/">Trang chủ</a> &gt;
            <a href="${escapeHtml(siteUrl)}/shop">Cửa hàng</a> &gt;
            <span>${escapeHtml(matched.name)}</span>
          </nav>
          <article>
            <h1>${escapeHtml(matched.name)}</h1>
            <p><strong>${escapeHtml(formatVnd(matched.price))}</strong> — Đã bao gồm VAT &amp; giấy gói cao cấp</p>
            <p>Danh mục: ${escapeHtml(categoryName)}</p>
            ${flowerNames.length > 0 ? `<p>Thành phần hoa: ${escapeHtml(flowerNames.join(', '))}</p>` : ''}
            ${occasionNames.length > 0 ? `<p>Dịp tặng phù hợp: ${escapeHtml(occasionNames.join(', '))}</p>` : ''}
            <p>${escapeHtml(description)}</p>
            <div>
              ${allImages.map((img, i) => `<img src="${escapeHtml(img)}" alt="${escapeHtml(matched.name)} - Ảnh ${i + 1}" />`).join('\n')}
            </div>
            <p>
              <a href="${escapeHtml(zaloHref)}">Tư vấn đặt hoa qua Zalo</a> |
              <a href="tel:${escapeHtml(contactDigits)}">Gọi hotline ${escapeHtml(contactPhone)}</a>
            </p>
            <section>
              <h2>Hướng dẫn bảo quản hoa tươi</h2>
              <ul>
                <li>Đặt hoa ở nơi thoáng mát, tránh ánh nắng trực tiếp và luồng gió máy lạnh.</li>
                <li>Thay nước sạch hàng ngày và cắt bớt cành hoa 1cm theo góc nghiêng 45 độ.</li>
                <li>Tặng kèm thiệp chúc mừng thiết kế riêng theo yêu cầu. Chụp ảnh duyệt trước khi giao, cam kết tươi 3-5 ngày.</li>
              </ul>
            </section>
          </article>
          ${
            relatedFallback.length > 0
              ? `<section>
                  <h2>Có Thể Bạn Sẽ Thích</h2>
                  ${relatedFallback.map((p) => renderProductCardHtml(p, siteUrl, categories, flowerTypes, occasions, 'h3')).join('\n')}
                </section>`
              : ''
          }
        `,
      }),
    };
  }

  // 2. Shop Catalog Route: /shop
  if (cleanPath === '/shop') {
    const shopHero = settingsMap.get('shop_hero');
    const heading = shopHero?.title || 'Bộ Sưu Tập Hoa Tươi Hàn Quốc';
    const title = `${heading} | ${STORE_NAP_SERVER.vietnameseName}`;
    const description =
      shopHero?.subtitle ||
      'Khám phá các thiết kế hoa bó, giỏ hoa và hộp hoa tươi phong cách Hàn Quốc tại Phú Nhuận, TP.HCM. Giao nhanh 2H nội thành.';
    const imageUrl = toAbsoluteUrl(shopHero?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    const collectionSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: heading,
      description,
      url: `${siteUrl}/shop`,
      mainEntity: buildItemListJsonLd(products, siteUrl, heading),
    };

    const categoriesHtml =
      categories.length > 0
        ? `<section><h2>Danh mục hoa tươi</h2><ul>${categories
            .map(
              (c) =>
                `<li>${escapeHtml(c.name)}${c.description ? ` — ${escapeHtml(c.description)}` : ''}</li>`,
            )
            .join('')}</ul></section>`
        : '';

    const catalogHtml =
      products.length > 0
        ? `<section>
            <h2>Tất cả thiết kế hoa (${products.length} mẫu)</h2>
            ${products.map((p) => renderProductCardHtml(p, siteUrl, categories, flowerTypes, occasions, 'h3')).join('\n')}
          </section>`
        : '';

    return {
      status: 200,
      html: buildBotHtmlDocument({
        siteUrl,
        contact,
        title,
        description,
        canonicalUrl: `${siteUrl}/shop`,
        imageUrl,
        jsonLd: [
          collectionSchema,
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Cửa hàng', path: '/shop' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `
          <h1>${escapeHtml(heading)}</h1>
          <p>${escapeHtml(description)}</p>
          <ul>
            <li>${escapeHtml(shopHero?.badge1 || 'Hoa nhập tươi trong ngày')}</li>
            <li>${escapeHtml(shopHero?.badge2 || 'Giao hoa 2H nội thành')}</li>
            <li>${escapeHtml(shopHero?.badge3 || 'Đảm bảo hài lòng 100%')}</li>
          </ul>
          ${categoriesHtml}
          ${catalogHtml}
        `,
      }),
    };
  }

  // 3. About Route: /about
  if (cleanPath === '/about') {
    const about = settingsMap.get('about_page');
    const storyTitle = String(about?.storyTitle || 'Hơn cả những bông hoa đẹp.').replace(
      /[{}]/g,
      '',
    );
    const p1 =
      about?.storyParagraph1 ||
      'Sulley được thành lập với niềm tin rằng hoa không chỉ là món đồ trang trí vô tri, mà là phương tiện để truyền tải cảm xúc, kết nối con người và mang thiên nhiên vào không gian sống.';
    const p2 =
      about?.storyParagraph2 ||
      'Mỗi thiết kế của chúng tôi đều mang đậm phong cách tối giản Hàn Quốc, tôn vinh vẻ đẹp tự nhiên của từng nhành hoa, chiếc lá với góc nhìn tinh tế và giàu cảm xúc.';
    const description =
      'Câu chuyện của Sulley Floral Studio - Tiệm hoa trên mây tại Phú Nhuận, TP.HCM với những thiết kế hoa tươi phong cách Hàn Quốc tối giản và tinh tế.';
    const imageUrl = toAbsoluteUrl(about?.storyImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    return {
      status: 200,
      html: buildBotHtmlDocument({
        siteUrl,
        contact,
        title: `Về chúng tôi | ${STORE_NAP_SERVER.vietnameseName}`,
        description,
        canonicalUrl: `${siteUrl}/about`,
        imageUrl,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: `Về chúng tôi | ${STORE_NAP_SERVER.vietnameseName}`,
            url: `${siteUrl}/about`,
            description,
          },
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Về chúng tôi', path: '/about' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `
          <h1>${escapeHtml(storyTitle)}</h1>
          <p>${escapeHtml(p1)}</p>
          <p>${escapeHtml(p2)}</p>
          <img src="${escapeHtml(imageUrl)}" alt="Câu chuyện thương hiệu Sulley Floral Studio" />
          <section>
            <h2>${escapeHtml(about?.valuesTitle || 'Giá Trị Cốt Lõi')}</h2>
            <ul>
              <li><strong>${escapeHtml(about?.value1Title || 'Tươi Mới Mỗi Ngày')}:</strong> ${escapeHtml(about?.value1Desc || 'Hoa được tuyển chọn mới mỗi sáng, đảm bảo độ tươi từ 3-5 ngày khi đến tay người nhận.')}</li>
              <li><strong>${escapeHtml(about?.value2Title || 'Nghệ Thuật Tối Giản')}:</strong> ${escapeHtml(about?.value2Desc || 'Phong cách cắm hoa Hàn Quốc hiện đại, không cầu kỳ rườm rà nhưng luôn đầy cuốn hút.')}</li>
              <li><strong>${escapeHtml(about?.value3Title || 'Tận Tâm Phục Vụ')}:</strong> ${escapeHtml(about?.value3Desc || 'Tư vấn kỹ lưỡng, giao hàng chu đáo. Niềm vui của quý khách là động lực lớn nhất của chúng tôi.')}</li>
            </ul>
          </section>
          <section>
            <h2>${escapeHtml(`${about?.teamTitleMain || 'Đội ngũ'} ${about?.teamTitleItalic || 'nghệ nhân cắm hoa'}`)}</h2>
            <p>${escapeHtml(about?.teamParagraph || 'Tại Sulley, mỗi florist không chỉ là người thợ cắm hoa, mà là những người yêu cái đẹp thực thụ. Với đôi bàn tay khéo léo và tâm hồn nhạy cảm, chúng tôi biến những cành hoa thành các tác phẩm nghệ thuật đong đầy cảm xúc.')}</p>
          </section>
        `,
      }),
    };
  }

  // 4. Contact Route: /contact
  if (cleanPath === '/contact') {
    const address = contact?.address || STORE_NAP_SERVER.address;
    const phone = contact?.phone || STORE_NAP_SERVER.phone;
    const email = contact?.email || STORE_NAP_SERVER.email;
    const openHours = contact?.openHours || STORE_NAP_SERVER.openHours;
    const zaloUrl = contact?.zaloUrl || STORE_NAP_SERVER.zaloUrl;
    const description = `Liên hệ Sulley Floral Studio tại ${address} để tư vấn thiết kế hoa tươi phong cách Hàn Quốc. Hotline: ${phone}.`;
    const imageUrl = toAbsoluteUrl(contact?.bannerImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

    return {
      status: 200,
      html: buildBotHtmlDocument({
        siteUrl,
        contact,
        title: `Liên hệ | ${STORE_NAP_SERVER.vietnameseName}`,
        description,
        canonicalUrl: `${siteUrl}/contact`,
        imageUrl,
        jsonLd: [
          floristSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: `Liên hệ | ${STORE_NAP_SERVER.vietnameseName}`,
            url: `${siteUrl}/contact`,
            description,
          },
          buildBreadcrumbJsonLd(
            [
              { name: 'Trang chủ', path: '/' },
              { name: 'Liên hệ', path: '/contact' },
            ],
            siteUrl,
          ),
        ],
        bodyHtml: `
          <h1>${escapeHtml(contact?.title || 'Liên Hệ Với Sulley Floral Studio')}</h1>
          <p>${escapeHtml(contact?.subtitle || description)}</p>
          <section>
            <h2>Thông tin tiệm hoa</h2>
            <ul>
              <li>Địa chỉ: ${escapeHtml(address)}</li>
              <li>Hotline: ${escapeHtml(phone)}</li>
              <li>Email: ${escapeHtml(email)}</li>
              <li>Zalo tư vấn: <a href="${escapeHtml(zaloUrl)}">${escapeHtml(zaloUrl)}</a></li>
              <li>Giờ mở cửa: ${escapeHtml(openHours)}</li>
            </ul>
          </section>
        `,
      }),
    };
  }

  // 5. Homepage (/)
  const hero = settingsMap.get('landing_hero');
  const featured = settingsMap.get('landing_featured');
  const philosophy = settingsMap.get('landing_philosophy');
  const pillars = settingsMap.get('landing_pillars');

  const homeTitle = 'Sulley Floral Studio - Tiệm Hoa Tươi Hàn Quốc Phú Nhuận, TP.HCM';
  const heroHeading =
    hero?.title ||
    (hero?.titlePrefix || hero?.titleHighlight || hero?.titleSuffix
      ? `${hero?.titlePrefix || ''} ${hero?.titleHighlight || ''} ${hero?.titleSuffix || ''}`.trim()
      : 'Tô điểm khoảnh khắc cùng thiên nhiên.');
  const homeDesc =
    hero?.subtitle ||
    `Sulley Floral Studio - Tiệm hoa trên mây tại ${STORE_NAP_SERVER.address}. Thiết kế hoa tươi phong cách Hàn Quốc tinh tế, giao nhanh 2H nội thành.`;
  const homeImage = toAbsoluteUrl(hero?.heroImageUrl || DEFAULT_OG_IMAGE_PATH, siteUrl);

  const featuredProducts = (() => {
    const bestSellers = products.filter((p) => p.is_best_seller);
    const merged = [...bestSellers, ...products.filter((p) => !p.is_best_seller)];
    return merged.slice(0, 6);
  })();

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: STORE_NAP_SERVER.vietnameseName,
    alternateName: ['Sulley Bán Hoa', 'Sulleybanhoa', 'Tiệm Hoa Trên Mây'],
    url: `${siteUrl}/`,
    inLanguage: 'vi-VN',
  };

  const homeJsonLd = [
    websiteSchema,
    floristSchema,
    ...(featuredProducts.length > 0
      ? [
          buildItemListJsonLd(
            featuredProducts,
            siteUrl,
            featured?.title || 'Thiết Kế Được Yêu Thích',
          ),
        ]
      : []),
  ];

  const valuePillars =
    Array.isArray(pillars?.pillars) && pillars.pillars.length > 0
      ? pillars.pillars
      : [
          {
            title: 'Hoa Tươi Nhập Mới',
            desc: 'Tuyển chọn từng cành hoa nhập khẩu mỗi sáng, đảm bảo độ tươi từ 3-5 ngày.',
          },
          {
            title: 'Nghệ Thuật Hàn Quốc',
            desc: 'Thiết kế chú trọng sự tĩnh tại, khoảng trống nghệ thuật và đường nét tinh tế.',
          },
          {
            title: 'Giao Hàng Tận Nơi',
            desc: 'Vận chuyển chuyên nghiệp giữ phom dáng hoa hoàn hảo đến tay người nhận.',
          },
          {
            title: 'Thiết Kế Độc Bản',
            desc: 'Tùy chỉnh tone màu, loại hoa và thiệp viết tay theo câu chuyện riêng của bạn.',
          },
        ];

  return {
    status: 200,
    html: buildBotHtmlDocument({
      siteUrl,
      contact,
      title: homeTitle,
      description: homeDesc,
      canonicalUrl: `${siteUrl}/`,
      imageUrl: homeImage,
      jsonLd: homeJsonLd,
      bodyHtml: `
        <section>
          <h1>${escapeHtml(heroHeading)}</h1>
          <p>${escapeHtml(homeDesc)}</p>
          <ul>
            <li>${escapeHtml(hero?.badge1 || 'Hoa nhập tươi trong ngày')}</li>
            <li>${escapeHtml(hero?.badge2 || 'Giao hoa 2H nội thành')}</li>
            <li>${escapeHtml(hero?.badge3 || 'Đảm bảo hài lòng 100%')}</li>
          </ul>
          <img src="${escapeHtml(homeImage)}" alt="Hoa tươi Hàn Quốc Sulley Floral Studio Phú Nhuận" />
        </section>
        ${
          featuredProducts.length > 0
            ? `<section>
                <h2>${escapeHtml(featured?.title || 'Thiết Kế Được Yêu Thích')}</h2>
                ${featuredProducts.map((p) => renderProductCardHtml(p, siteUrl, categories, flowerTypes, occasions, 'h3')).join('\n')}
                <p><a href="${escapeHtml(siteUrl)}/shop">Xem tất cả mẫu hoa tươi tại Sulley</a></p>
              </section>`
            : ''
        }
        ${
          occasions.length > 0
            ? `<section>
                <h2>Hoa Tươi Theo Dịp Tặng</h2>
                <ul>
                  ${occasions.map((occ) => `<li><strong>${escapeHtml(occ.name)}</strong>${occ.description ? `: ${escapeHtml(occ.description)}` : ''}</li>`).join('\n')}
                </ul>
              </section>`
            : ''
        }
        <section>
          <h2>${escapeHtml(`${philosophy?.titleMain || 'Triết lý của'} ${philosophy?.titleItalic || 'sự tối giản & tinh tế'}`)}</h2>
          <p>${escapeHtml(philosophy?.paragraph1 || 'Chúng tôi tin rằng hoa không chỉ là vật trang trí, mà là cuộc trò chuyện giữa thiên nhiên và không gian sống của bạn. Mỗi thiết kế đều tuân theo nguyên tắc của nghệ thuật cắm hoa Hàn Quốc - chú trọng vào đường nét, khoảng trống và sự hài hòa.')}</p>
          <p>${escapeHtml(philosophy?.paragraph2 || 'Từng nhành hoa được đặt để có chủ đích, tạo nên sự tĩnh tại và thanh lịch, nâng niu từng khoảnh khắc đời thường.')}</p>
        </section>
        <section>
          <h2>${escapeHtml(pillars?.sectionTitle || 'Cam Kết Từ Sulley')}</h2>
          <ul>
            ${valuePillars.map((item) => `<li><strong>${escapeHtml(item.title)}</strong>: ${escapeHtml(item.desc)}</li>`).join('\n')}
          </ul>
        </section>
      `,
    }),
  };
}

function extractRequestPath(req) {
  const pathParam = req?.query?.path;
  if (pathParam) {
    return Array.isArray(pathParam) ? pathParam[0] : pathParam;
  }
  try {
    const parsed = new URL(req?.url || '/', 'https://sulleybanhoa.vercel.app');
    return parsed.searchParams.get('path') || '/';
  } catch {
    return '/';
  }
}

export default async function handler(req, res) {
  const siteUrl = resolveSiteUrl(req);
  const rawPath = extractRequestPath(req);

  let result;
  try {
    result = await renderBotPage(rawPath, siteUrl);
  } catch {
    result = {
      status: 200,
      html: buildBotHtmlDocument({
        siteUrl,
        title: STORE_NAP_SERVER.vietnameseName,
        description: `Tiệm hoa tươi Hàn Quốc tại ${STORE_NAP_SERVER.address}. Hotline: ${STORE_NAP_SERVER.phone}.`,
        canonicalUrl: `${siteUrl}/`,
        imageUrl: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, siteUrl),
        bodyHtml: `<h1>${escapeHtml(STORE_NAP_SERVER.vietnameseName)}</h1>`,
      }),
    };
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Vary', 'User-Agent');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  sendResponse(res, result.status, result.html);
}
