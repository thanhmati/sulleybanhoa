import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useProductDetailQuery, useProductsQuery } from '@/hooks/useProducts';
import { useCategoriesQuery } from '@/hooks/useCategories';
import { useFlowerTypesQuery } from '@/hooks/useFlowerTypes';
import { useOccasionsQuery } from '@/hooks/useOccasions';
import { useStoreSettingsQuery } from '@/hooks/useStoreSettings';
import { formatCurrency } from '@/lib/utils/formatters';
import { getProductPath, isUuid } from '@/lib/utils/slug';
import {
  ArrowLeft,
  Camera,
  ShieldCheck,
  Phone,
  ArrowUpRight,
  Loader2,
  Tag,
  Sparkles,
  Heart,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { ProductCard } from '@/components/shop/ProductCard';
import { STORE_NAP, buildCanonicalUrl } from '@/lib/constants/seo.constant';
import { buildBreadcrumbSchema, buildProductSchema } from '@/lib/utils/schema-org';

export default function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading } = useProductDetailQuery(slug);
  const { data: allProducts = [] } = useProductsQuery();
  const { data: categories = [] } = useCategoriesQuery();
  const { data: dbFlowerTypes = [] } = useFlowerTypesQuery();
  const { data: dbOccasions = [] } = useOccasionsQuery();
  const { data: settings } = useStoreSettingsQuery();
  const [activeImage, setActiveImage] = useState<string>('');
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isDescriptionClamped, setIsDescriptionClamped] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (product) {
      setActiveImage(product.imageUrl);
      setIsDescriptionExpanded(false);

      // Canonicalize legacy UUID URLs to pretty product slug URLs
      if (isUuid(slug)) {
        const canonicalPath = getProductPath(product);
        if (canonicalPath !== `/product/${slug}`) {
          navigate(canonicalPath, { replace: true });
        }
      }
    }
  }, [product, slug, navigate]);

  useEffect(() => {
    if (!product?.description || isDescriptionExpanded) return;

    const frame = requestAnimationFrame(() => {
      const el = descriptionRef.current;
      if (el) {
        setIsDescriptionClamped(el.scrollHeight > el.clientHeight + 1);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [product?.description, isDescriptionExpanded]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-32 text-center flex flex-col items-center justify-center space-y-3">
        <Loader2 size={32} className="animate-spin text-primary-dark" />
        <p className="text-sm text-gray-500 font-serif">Đang tải thông tin hoa tươi...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-lg space-y-4">
        <SEO
          title="Không tìm thấy sản phẩm"
          description="Sản phẩm bạn đang tìm kiếm có thể đã tạm ngưng hoặc không tồn tại."
          noindex
        />
        <h2 className="text-3xl font-serif text-foreground">Không tìm thấy sản phẩm</h2>
        <p className="text-gray-500 text-sm">
          Sản phẩm bạn đang tìm kiếm có thể đã tạm ngưng hoặc không tồn tại.
        </p>
        <Link to="/shop">
          <Button className="rounded-full bg-brand-dark text-white hover:bg-[#333] px-6">
            Quay lại cửa hàng
          </Button>
        </Link>
      </div>
    );
  }

  // Map category name
  const categoryObj = categories.find(
    (c) =>
      c.key === product.category ||
      c.id === product.category ||
      c.id === (product as any).categoryId,
  );
  const categoryName = categoryObj?.name || product.category || 'Hoa tươi';

  // Map flowerType UUIDs or names
  const flowerTypeNames = (product.flowerType || [])
    .map((val) => dbFlowerTypes.find((ft) => ft.id === val || ft.name === val)?.name || val)
    .filter(Boolean);

  // Map occasion UUIDs or names
  const occasionNames = (product.occasion || [])
    .map((val) => dbOccasions.find((occ) => occ.id === val || occ.name === val)?.name || val)
    .filter(Boolean);

  // Get related products
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.imageUrl];
  const currentImageIndex = Math.max(
    0,
    galleryImages.findIndex((img) => img === (activeImage || product.imageUrl)),
  );
  const handlePrevImage = () => {
    const prevIdx = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    setActiveImage(galleryImages[prevIdx]);
  };
  const handleNextImage = () => {
    const nextIdx = (currentImageIndex + 1) % galleryImages.length;
    setActiveImage(galleryImages[nextIdx]);
  };

  const contactPhone = settings?.store_contact?.phone || STORE_NAP.phone;
  const contactPhoneDigits = contactPhone.replace(/\D/g, '') || '0349081629';
  const contactPhoneHref = `tel:${contactPhoneDigits}`;
  const rawZaloUrl = (settings?.store_contact?.zaloUrl || '').trim();
  const isBareZaloHome = /^https?:\/\/(www\.)?zalo\.me\/?$/i.test(rawZaloUrl);
  const contactZaloUrl =
    rawZaloUrl && !isBareZaloHome ? rawZaloUrl : `https://zalo.me/${contactPhoneDigits}`;
  const canonicalPath = getProductPath(product);
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const productSeoDescription =
    product.description?.trim() ||
    `${product.name} (${categoryName}) giá ${formatCurrency(product.price)} - Thiết kế hoa tươi Hàn Quốc tại ${STORE_NAP.vietnameseName}, giao nhanh 2H TP.HCM.`;

  return (
    <div className="relative overflow-hidden bg-dot-pattern min-h-screen">
      {/* Ambient background blur orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-[130px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl py-5 md:py-6">
        <SEO
          title={product.name}
          description={productSeoDescription}
          type="product"
          image={product.imageUrl}
          canonicalPath={canonicalPath}
          jsonLd={[
            buildProductSchema(product, categoryName, canonicalUrl),
            buildBreadcrumbSchema([
              { name: 'Trang chủ', path: '/' },
              { name: 'Cửa hàng', path: '/shop' },
              { name: product.name, path: canonicalPath },
            ]),
          ]}
        />

        {/* Back Navigation Pill */}
        <div className="mb-4 md:mb-5">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-border text-xs font-medium text-foreground hover:bg-primary/10 transition-colors shadow-xs"
          >
            <ArrowLeft size={14} className="text-primary-dark" />
            Quay lại danh sách sản phẩm
          </Link>
        </div>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-10 items-start mb-20">
          {/* Left Gallery (Doppelrand Frame) */}
          <div className="md:col-span-5 space-y-3 md:sticky md:top-24">
            <div className="p-2 rounded-[2rem] bg-white border border-border shadow-xl shadow-primary/10">
              <div className="relative aspect-[4/5] max-h-[440px] lg:max-h-[480px] w-full rounded-[calc(2rem-0.5rem)] overflow-hidden bg-cream">
                <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                  {product.isBestSeller && (
                    <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-foreground shadow-sm border border-white/50">
                      Bán chạy
                    </div>
                  )}
                  {product.isNew && (
                    <div className="bg-primary px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
                      Mới
                    </div>
                  )}
                </div>

                <img
                  src={activeImage || product.imageUrl}
                  alt={product.name}
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Quick Prev / Next Image Controls */}
                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Ảnh trước"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm border border-border/80 text-foreground hover:bg-white shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Ảnh tiếp theo"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm border border-border/80 text-foreground hover:bg-white shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                    <span className="absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-white text-[11px] font-medium tabular-nums">
                      {currentImageIndex + 1} / {galleryImages.length}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Thumbnails Strip */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`relative w-15 h-15 rounded-xl overflow-hidden shrink-0 border-2 transition-all p-0.5 bg-white cursor-pointer ${
                      (activeImage || product.imageUrl) === img
                        ? 'border-primary shadow-sm ring-2 ring-primary/25'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      width={60}
                      height={60}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-[10px]"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details Column */}
          <div className="md:col-span-7 space-y-5 text-left">
            <div className="space-y-3">
              <div className="eyebrow-tag text-[10px] px-3 py-1">THIẾT KẾ HOA THỦ CÔNG</div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-foreground leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xl sm:text-2xl font-bold font-serif text-primary-dark bg-primary/20 px-4 py-1 rounded-full tabular-nums">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  Đã bao gồm VAT &amp; Giấy gói cao cấp
                </span>
              </div>

              {/* Product Category & Attributes Info Box */}
              <div className="p-3.5 rounded-2xl bg-white border border-border/80 shadow-xs space-y-2.5">
                {/* Category */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-muted-foreground w-28 shrink-0 flex items-center gap-1.5 whitespace-nowrap">
                    <Tag size={13} className="text-primary-dark shrink-0" /> Danh mục:
                  </span>
                  <span className="font-bold text-foreground bg-primary/20 px-2.5 py-0.5 rounded-full text-xs">
                    {categoryName}
                  </span>
                </div>

                {/* Flower Types */}
                {flowerTypeNames.length > 0 && (
                  <div className="flex items-start gap-2 text-xs pt-2 border-t border-border/60">
                    <span className="font-semibold text-muted-foreground w-28 shrink-0 flex items-center gap-1.5 pt-0.5 whitespace-nowrap">
                      <Sparkles size={13} className="text-primary-dark shrink-0" /> Thành phần:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {flowerTypeNames.map((name, i) => (
                        <span
                          key={i}
                          className="bg-cream border border-border/80 text-foreground px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Occasions */}
                {occasionNames.length > 0 && (
                  <div className="flex items-start gap-2 text-xs pt-2 border-t border-border/60">
                    <span className="font-semibold text-muted-foreground w-28 shrink-0 flex items-center gap-1.5 pt-0.5 whitespace-nowrap">
                      <Heart size={13} className="text-secondary-dark shrink-0" /> Dịp tặng:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {occasionNames.map((name, i) => (
                        <span
                          key={i}
                          className="bg-secondary/20 border border-secondary/40 text-secondary-dark px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {product.description && (
                <div className="space-y-1.5 pt-1">
                  <p
                    ref={descriptionRef}
                    className={`text-gray-600 text-sm leading-relaxed whitespace-pre-line ${
                      isDescriptionExpanded ? '' : 'line-clamp-3'
                    }`}
                  >
                    {product.description}
                  </p>
                  {(isDescriptionClamped || isDescriptionExpanded) && (
                    <button
                      type="button"
                      onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary-dark hover:underline cursor-pointer"
                    >
                      {isDescriptionExpanded ? (
                        <>
                          Thu gọn <ChevronUp size={14} />
                        </>
                      ) : (
                        <>
                          Xem thêm <ChevronDown size={14} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Button-in-Button Consultation Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a href={contactZaloUrl} target="_blank" rel="noreferrer" className="flex-1">
                <Button className="w-full h-12 rounded-full bg-[#0068FF] hover:bg-[#0057D9] text-white text-sm font-semibold shadow-md shadow-[#0068FF]/25 hover:shadow-lg hover:shadow-[#0068FF]/35 transition-all hover:scale-[1.01] active:scale-[0.99] group flex items-center justify-center gap-2.5 cursor-pointer">
                  <span className="w-6 h-6 rounded-full bg-white text-[#0068FF] flex items-center justify-center shadow-xs shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.03 2 11c0 2.55 1.18 4.85 3.08 6.49-.16 1.2-.65 2.54-1.37 3.53-.13.18 0 .43.22.41 1.68-.16 3.51-.83 4.66-1.57 1.07.3 2.22.47 3.41.47 5.52 0 10-4.03 10-9S17.52 2 12 2zm3.45 12.15H8.78a.65.65 0 0 1-.52-1.04l4.79-6.06H8.95a.65.65 0 1 1 0-1.3h6.35a.65.65 0 0 1 .51 1.05l-4.78 6.05h4.42a.65.65 0 1 1 0 1.3z" />
                    </svg>
                  </span>
                  <span>Tư vấn qua Zalo</span>
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:rotate-45 transition-transform">
                    <ArrowUpRight size={13} />
                  </span>
                </Button>
              </a>

              <a href={contactPhoneHref} className="flex-1">
                <Button
                  variant="outline"
                  className="w-full h-12 rounded-full border-2 border-foreground/20 bg-white hover:bg-foreground text-foreground hover:text-white text-sm font-medium transition-all duration-300 group flex items-center justify-center gap-2.5"
                >
                  <Phone size={17} />
                  <span>{contactPhone}</span>
                  <span className="w-6 h-6 rounded-full bg-foreground/10 group-hover:bg-white/20 flex items-center justify-center text-foreground group-hover:text-white transition-colors">
                    <ArrowUpRight size={13} />
                  </span>
                </Button>
              </a>
            </div>

            {/* Doppelrand Trust Badges Grid */}
            <div className="p-1 rounded-[1.75rem] bg-white border border-border shadow-xs">
              <div className="p-4 rounded-[calc(1.75rem-0.25rem)] bg-cream grid grid-cols-2 gap-3">
                <div className="flex gap-2.5 items-center">
                  <div className="w-9 h-9 rounded-full bg-primary/30 flex items-center justify-center text-primary-dark shrink-0">
                    <Camera size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-foreground">
                      Chụp ảnh trước khi giao
                    </h4>
                    <p className="text-[11px] text-gray-500">Gửi ảnh duyệt trước khi ship</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-center">
                  <div className="w-9 h-9 rounded-full bg-primary/30 flex items-center justify-center text-primary-dark shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-foreground">Đảm bảo độ tươi</h4>
                    <p className="text-[11px] text-gray-500">Cam kết 3-5 ngày tươi</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Care Guide */}
            <div className="space-y-2 pt-1">
              <h3 className="font-serif text-base font-bold text-foreground">Hướng dẫn bảo quản</h3>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-600 leading-relaxed">
                <li>Đặt hoa ở nơi thoáng mát, tránh ánh nắng trực tiếp và luồng gió máy lạnh.</li>
                <li>Thay nước sạch hàng ngày và cắt bớt cành hoa 1cm theo góc nghiêng 45 độ.</li>
                <li>Tặng kèm thiệp chúc mừng thiết kế riêng theo yêu cầu.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-border">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
              <h2 className="text-3xl font-serif text-foreground">Có Thể Bạn Sẽ Thích</h2>
              <p className="text-xs text-gray-500">Những thiết kế hoa cùng phong cách tinh tế</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
