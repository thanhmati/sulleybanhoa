import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Product } from '@/types/product';
import { formatCurrency } from '@/lib/utils/formatters';
import { getProductPath } from '@/lib/utils/slug';
import { useFlowerTypesQuery } from '@/hooks/useFlowerTypes';
import { useOccasionsQuery } from '@/hooks/useOccasions';

interface ProductQuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductQuickViewModal({ product, isOpen, onClose }: ProductQuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isDescriptionClamped, setIsDescriptionClamped] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const { data: dbFlowerTypes = [] } = useFlowerTypesQuery();
  const { data: dbOccasions = [] } = useOccasionsQuery();

  useEffect(() => {
    if (product) {
      const images =
        product.images && product.images.length > 0 ? product.images : [product.imageUrl];
      setSelectedImage(images[0] || product.imageUrl);
      setIsDescriptionExpanded(false);
    }
  }, [product, isOpen]);

  useEffect(() => {
    if (!isOpen || !product?.description || isDescriptionExpanded) return;

    const frame = requestAnimationFrame(() => {
      const el = descriptionRef.current;
      if (el) {
        setIsDescriptionClamped(el.scrollHeight > el.clientHeight + 1);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [isOpen, product?.description, isDescriptionExpanded]);

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.imageUrl];
  const activeImage = selectedImage || product.imageUrl;
  const currentImageIndex = Math.max(
    0,
    images.findIndex((img) => img === activeImage),
  );

  const handlePrevImage = () => {
    const prevIdx = (currentImageIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIdx]);
  };

  const handleNextImage = () => {
    const nextIdx = (currentImageIndex + 1) % images.length;
    setSelectedImage(images[nextIdx]);
  };

  // Map flowerType UUIDs or Names to human readable names
  const flowerTypeNames = (product.flowerType || []).map(
    (val) => dbFlowerTypes.find((ft) => ft.id === val || ft.name === val)?.name || val,
  );

  // Map occasion UUIDs or Names to human readable names
  const occasionNames = (product.occasion || []).map(
    (val) => dbOccasions.find((occ) => occ.id === val || occ.name === val)?.name || val,
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-3xl sm:max-w-2xl md:max-w-3xl max-h-[90vh] p-0 overflow-y-auto md:overflow-hidden rounded-[2rem] bg-white border border-border gap-0">
        <div className="grid grid-cols-1 md:grid-cols-2 md:max-h-[90vh]">
          {/* Left Column: Image Gallery Preview */}
          <div className="bg-cream p-5 md:p-6 flex flex-col justify-center items-center relative">
            {/* Main Active Image */}
            <div className="relative aspect-[3/4] w-full max-w-[320px] md:max-w-none md:max-h-[62vh] rounded-2xl overflow-hidden shadow-xs bg-white">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 flex gap-1.5">
                {product.isBestSeller && (
                  <span className="bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-charcoal border border-white/60 flex items-center gap-1">
                    <Sparkles size={10} className="text-primary-dark" /> Bán chạy
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-primary text-charcoal px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    Mới
                  </span>
                )}
              </div>

              {/* Prev / Next Image Controls */}
              {images.length > 1 && (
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
                    {currentImageIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <div className="flex flex-wrap gap-2 justify-center w-full mt-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      activeImage === img
                        ? 'border-primary ring-2 ring-primary/30 scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details & Actions */}
          <div className="p-5 md:p-7 flex flex-col min-h-0 md:max-h-[90vh]">
            {/* Fixed Header: Eyebrow, Title & Price */}
            <div className="shrink-0 pr-6 pb-4 border-b border-gray-100">
              <DialogHeader className="p-0 text-left space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="eyebrow-tag text-[10px] px-2.5 py-0.5">Hàn Quốc Premium</span>
                </div>
                <DialogTitle className="font-serif text-xl md:text-2xl text-foreground font-bold leading-snug">
                  {product.name}
                </DialogTitle>
              </DialogHeader>

              {/* Price */}
              <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-2xl font-bold text-primary-dark font-serif tracking-tight tabular-nums whitespace-nowrap">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  Đã bao gồm VAT &amp; Giấy gói cao cấp
                </span>
              </div>
            </div>

            {/* Scrollable Body: Description & Flower Attributes */}
            <div className="flex-1 min-h-0 md:overflow-y-auto py-4 space-y-4 pr-1">
              {product.description && (
                <div className="space-y-1.5">
                  <p
                    ref={descriptionRef}
                    className={`text-sm text-gray-600 leading-relaxed whitespace-pre-line ${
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
                          Thu gọn <ChevronUp size={13} />
                        </>
                      ) : (
                        <>
                          Xem thêm <ChevronDown size={13} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {/* Flower Attributes */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                {flowerTypeNames.length > 0 && (
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-medium text-gray-400 w-24 shrink-0 pt-0.5">
                      Loại hoa:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {flowerTypeNames.map((t, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="rounded-full bg-cream text-charcoal font-medium text-[11px] border border-border"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {occasionNames.length > 0 && (
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-medium text-gray-400 w-24 shrink-0 pt-0.5">
                      Dịp thích hợp:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {occasionNames.map((o, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="rounded-full border-primary/40 text-primary-dark font-medium text-[11px]"
                        >
                          {o}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2 text-xs text-secondary-dark font-medium pt-1">
                  <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                  <span>Hoa tươi 100% nhập mới trong ngày • Giao hoa nhanh 2H</span>
                </div>
              </div>
            </div>

            {/* Pinned Modal Actions */}
            <div className="shrink-0 pt-4 border-t border-gray-100">
              <Link to={getProductPath(product)} onClick={onClose} className="block w-full">
                <Button className="w-full rounded-full bg-primary hover:bg-primary-dark text-charcoal hover:text-white font-semibold h-11 transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2">
                  <ShoppingBag size={16} />
                  Xem chi tiết &amp; Đặt hoa
                  <ArrowRight size={15} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
