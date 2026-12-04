import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '../ui/slider';
import { RotateCcw, Filter, Check, Tag, Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { formatCurrency } from '@/lib/utils/formatters';
import { useFlowerTypesQuery } from '@/hooks/useFlowerTypes';
import { useOccasionsQuery } from '@/hooks/useOccasions';
import { useProductsQuery } from '@/hooks/useProducts';

interface ProductFiltersProps {
  filters: {
    priceRange: [number, number];
    flowerType: string[];
    occasion: string[];
  };
  setFilters: (filters: any) => void;
  maxPrice: number;
}

const DEFAULT_VISIBLE_FLOWER_TYPES = 8;

const PRICE_PRESETS: { label: string; range: [number, number] }[] = [
  { label: '< 500k', range: [0, 500000] },
  { label: '500k - 1.5M', range: [500000, 1500000] },
  { label: '1.5M - 3M', range: [1500000, 3000000] },
  { label: '> 3M', range: [3000000, 5000000] },
];

export default function ProductFilters({ filters, setFilters, maxPrice }: ProductFiltersProps) {
  const { data: dbFlowerTypes = [] } = useFlowerTypesQuery();
  const { data: dbOccasions = [] } = useOccasionsQuery();
  const { data: products = [] } = useProductsQuery();

  const [flowerSearch, setFlowerSearch] = useState('');
  const [showAllFlowerTypes, setShowAllFlowerTypes] = useState(false);

  const flowerTypeOptions = useMemo(() => {
    const withCounts = dbFlowerTypes.map((ft) => {
      const count = products.filter(
        (p) => p.flowerType && (p.flowerType.includes(ft.id) || p.flowerType.includes(ft.name)),
      ).length;
      const isSelected = filters.flowerType.includes(ft.id) || filters.flowerType.includes(ft.name);
      return { ...ft, count, isSelected };
    });

    const filtered = withCounts.filter((ft) => ft.count > 0 || ft.isSelected);
    const listToUse = filtered.length > 0 ? filtered : withCounts;

    return listToUse.sort((a, b) => {
      if (a.isSelected !== b.isSelected) return a.isSelected ? -1 : 1;
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name, 'vi');
    });
  }, [dbFlowerTypes, products, filters.flowerType]);

  const searchedFlowerTypes = useMemo(() => {
    const query = flowerSearch.trim().toLowerCase();
    if (!query) return flowerTypeOptions;
    return flowerTypeOptions.filter((ft) => ft.name.toLowerCase().includes(query));
  }, [flowerTypeOptions, flowerSearch]);

  const visibleFlowerTypes = useMemo(() => {
    if (flowerSearch.trim() || showAllFlowerTypes) {
      return searchedFlowerTypes;
    }
    const minCount = Math.max(
      DEFAULT_VISIBLE_FLOWER_TYPES,
      searchedFlowerTypes.filter((ft) => ft.isSelected).length,
    );
    return searchedFlowerTypes.slice(0, minCount);
  }, [searchedFlowerTypes, flowerSearch, showAllFlowerTypes]);

  const remainingFlowerCount = Math.max(0, searchedFlowerTypes.length - visibleFlowerTypes.length);

  const occasionOptions = useMemo(() => {
    const withCounts = dbOccasions.map((occ) => {
      const count = products.filter(
        (p) => p.occasion && (p.occasion.includes(occ.id) || p.occasion.includes(occ.name)),
      ).length;
      const isSelected = filters.occasion.includes(occ.id) || filters.occasion.includes(occ.name);
      return { ...occ, count, isSelected };
    });

    const filtered = withCounts.filter((occ) => occ.count > 0 || occ.isSelected);
    const listToUse = filtered.length > 0 ? filtered : withCounts;

    return listToUse.sort((a, b) => {
      if (a.isSelected !== b.isSelected) return a.isSelected ? -1 : 1;
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name, 'vi');
    });
  }, [dbOccasions, products, filters.occasion]);

  const handleFlowerTypeToggle = (id: string) => {
    const next = filters.flowerType.includes(id)
      ? filters.flowerType.filter((t) => t !== id)
      : [...filters.flowerType, id];
    setFilters({ ...filters, flowerType: next });
  };

  const clearFlowerTypes = () => {
    setFilters({ ...filters, flowerType: [] });
  };

  const handleOccasionToggle = (id: string) => {
    const next = filters.occasion.includes(id)
      ? filters.occasion.filter((o) => o !== id)
      : [...filters.occasion, id];
    setFilters({ ...filters, occasion: next });
  };

  const clearOccasions = () => {
    setFilters({ ...filters, occasion: [] });
  };

  const handlePriceChange = (value: number[]) => {
    setFilters({ ...filters, priceRange: [value[0], value[1]] });
  };

  const applyPricePreset = (range: [number, number]) => {
    setFilters({ ...filters, priceRange: range });
  };

  const resetFilters = () => {
    setFilters({
      ...filters,
      priceRange: [0, maxPrice],
      flowerType: [],
      occasion: [],
    });
  };

  // Calculate active filter count
  const activeCount =
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0) +
    filters.flowerType.length +
    filters.occasion.length;

  return (
    <div className="p-1 rounded-[2.2rem] bg-white border border-border shadow-xl shadow-black/5">
      <div className="p-5 rounded-[calc(2.2rem-0.25rem)] bg-cream space-y-6">
        {/* Filter Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-primary-dark shadow-xs">
              <Filter size={15} />
            </span>
            <div>
              <h3 className="font-serif text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                Bộ Lọc
                {activeCount > 0 && (
                  <span className="text-[11px] font-sans font-bold bg-primary text-charcoal px-2 py-0.5 rounded-full">
                    {activeCount}
                  </span>
                )}
              </h3>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            disabled={activeCount === 0}
            className="text-xs text-primary-dark hover:text-foreground hover:bg-primary/20 gap-1 h-8 px-3 rounded-full font-medium transition-all disabled:opacity-40"
          >
            <RotateCcw size={12} />
            Đặt lại
          </Button>
        </div>

        {/* Filter Sections */}
        <Accordion
          type="multiple"
          defaultValue={['price', 'type', 'occasion']}
          className="w-full space-y-3"
        >
          {/* Price Range Section */}
          <AccordionItem
            value="price"
            className="border border-border/80 bg-white/90 rounded-2xl px-4 overflow-hidden"
          >
            <AccordionTrigger className="hover:no-underline py-3.5 text-sm font-semibold text-foreground">
              Khoảng Giá
            </AccordionTrigger>
            <AccordionContent className="pt-0 pb-5 space-y-4">
              {/* Quick Presets */}
              <div className="grid grid-cols-2 gap-1.5">
                {PRICE_PRESETS.map((preset) => {
                  const isActive =
                    filters.priceRange[0] === preset.range[0] &&
                    filters.priceRange[1] === preset.range[1];
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPricePreset(preset.range)}
                      className={`text-xs px-2.5 py-1.5 rounded-xl border transition-all font-medium text-center cursor-pointer ${
                        isActive
                          ? 'bg-primary text-charcoal border-primary-dark font-bold shadow-xs'
                          : 'bg-cream text-gray-600 border-gray-100 hover:border-primary/50 hover:bg-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Slider */}
              <div className="pt-2">
                <Slider
                  defaultValue={[0, maxPrice]}
                  value={[filters.priceRange[0], filters.priceRange[1]]}
                  max={maxPrice}
                  step={50000}
                  onValueChange={handlePriceChange}
                  className="py-2"
                />
              </div>

              {/* Price Range Display */}
              <div className="flex items-center justify-between text-xs font-semibold text-foreground bg-cream p-2.5 rounded-xl border border-gray-100 tabular-nums">
                <span>{formatCurrency(filters.priceRange[0])}</span>
                <span className="text-gray-300">-</span>
                <span>{formatCurrency(filters.priceRange[1])}</span>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Flower Type Chips (Searchable, Popular-first & Collapsible) */}
          <AccordionItem
            value="type"
            className="border border-border/80 bg-white/90 rounded-2xl px-4 overflow-hidden"
          >
            <AccordionTrigger className="hover:no-underline py-3.5 text-sm font-semibold text-foreground">
              <span className="flex items-center gap-2">
                <span>Loại Hoa</span>
                {filters.flowerType.length > 0 && (
                  <span className="text-[10px] font-bold bg-primary text-charcoal px-1.5 py-0.5 rounded-full leading-none">
                    {filters.flowerType.length}
                  </span>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-0 pb-4 space-y-3">
              {/* Quick Search */}
              {flowerTypeOptions.length > DEFAULT_VISIBLE_FLOWER_TYPES && (
                <div className="relative">
                  <Search
                    size={13}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                  <Input
                    value={flowerSearch}
                    onChange={(e) => setFlowerSearch(e.target.value)}
                    placeholder="Tìm loại hoa..."
                    className="h-8 pl-8 pr-7 text-xs rounded-xl bg-cream border-border/80 focus-visible:ring-1 focus-visible:ring-primary"
                  />
                  {flowerSearch && (
                    <button
                      type="button"
                      onClick={() => setFlowerSearch('')}
                      aria-label="Xóa tìm kiếm loại hoa"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-foreground cursor-pointer"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              )}

              {/* Selected Flower Types Quick Clear Bar */}
              {filters.flowerType.length > 0 && (
                <div className="flex items-center justify-between text-[11px] px-1">
                  <span className="text-muted-foreground">
                    Đã chọn <strong className="text-foreground">{filters.flowerType.length}</strong>{' '}
                    loại hoa
                  </span>
                  <button
                    type="button"
                    onClick={clearFlowerTypes}
                    className="text-primary-dark hover:text-destructive font-semibold hover:underline cursor-pointer transition-colors"
                  >
                    Bỏ chọn tất cả
                  </button>
                </div>
              )}

              {/* Chips Container */}
              {visibleFlowerTypes.length > 0 ? (
                <div
                  className={`flex flex-wrap gap-1.5 ${
                    showAllFlowerTypes || flowerSearch.trim() ? 'max-h-56 overflow-y-auto pr-1' : ''
                  }`}
                >
                  {visibleFlowerTypes.map((ft) => (
                    <button
                      key={ft.id}
                      type="button"
                      onClick={() => handleFlowerTypeToggle(ft.id)}
                      className={`text-xs px-2.5 py-1 rounded-full border transition-all flex items-center gap-1 cursor-pointer font-medium ${
                        ft.isSelected
                          ? 'bg-primary text-charcoal border-primary-dark font-bold shadow-xs'
                          : 'bg-cream text-gray-600 border-gray-100 hover:border-primary/50 hover:bg-white'
                      }`}
                    >
                      {ft.isSelected && <Check size={11} className="shrink-0" />}
                      <span>{ft.name}</span>
                      {ft.count > 0 && (
                        <span
                          className={`text-[10px] tabular-nums ${
                            ft.isSelected ? 'text-charcoal/80' : 'text-gray-400'
                          }`}
                        >
                          ({ft.count})
                        </span>
                      )}
                      {ft.isSelected && (
                        <X size={11} className="shrink-0 ml-0.5 text-charcoal/70" />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-2">
                  Không tìm thấy loại hoa &ldquo;{flowerSearch}&rdquo;
                </p>
              )}

              {/* Expand / Collapse Toggle */}
              {!flowerSearch.trim() &&
                searchedFlowerTypes.length > DEFAULT_VISIBLE_FLOWER_TYPES && (
                  <button
                    type="button"
                    onClick={() => setShowAllFlowerTypes((prev) => !prev)}
                    className="w-full pt-1 flex items-center justify-center gap-1 text-xs font-semibold text-primary-dark hover:underline cursor-pointer"
                  >
                    {showAllFlowerTypes ? (
                      <>
                        Thu gọn <ChevronUp size={13} />
                      </>
                    ) : (
                      <>
                        Xem thêm (+{remainingFlowerCount} loại) <ChevronDown size={13} />
                      </>
                    )}
                  </button>
                )}
            </AccordionContent>
          </AccordionItem>

          {/* Occasions Chips (Dynamic DB UUIDs) */}
          <AccordionItem
            value="occasion"
            className="border border-border/80 bg-white/90 rounded-2xl px-4 overflow-hidden"
          >
            <AccordionTrigger className="hover:no-underline py-3.5 text-sm font-semibold text-foreground">
              <span className="flex items-center gap-2">
                <span>Dịp Tặng</span>
                {filters.occasion.length > 0 && (
                  <span className="text-[10px] font-bold bg-secondary text-charcoal px-1.5 py-0.5 rounded-full leading-none">
                    {filters.occasion.length}
                  </span>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-0 pb-4 space-y-2.5">
              {filters.occasion.length > 0 && (
                <div className="flex items-center justify-between text-[11px] px-1">
                  <span className="text-muted-foreground">
                    Đã chọn <strong className="text-foreground">{filters.occasion.length}</strong>{' '}
                    dịp tặng
                  </span>
                  <button
                    type="button"
                    onClick={clearOccasions}
                    className="text-secondary-dark hover:text-destructive font-semibold hover:underline cursor-pointer transition-colors"
                  >
                    Bỏ chọn tất cả
                  </button>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {occasionOptions.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => handleOccasionToggle(occ.id)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all flex items-center gap-1 cursor-pointer font-medium ${
                      occ.isSelected
                        ? 'bg-secondary text-charcoal border-secondary-dark font-bold shadow-xs'
                        : 'bg-cream text-gray-600 border-gray-100 hover:border-secondary/50 hover:bg-white'
                    }`}
                  >
                    {occ.isSelected ? (
                      <Check size={11} className="shrink-0" />
                    ) : (
                      <Tag size={10} className="text-gray-400 shrink-0" />
                    )}
                    <span>{occ.name}</span>
                    {occ.count > 0 && (
                      <span
                        className={`text-[10px] tabular-nums ${
                          occ.isSelected ? 'text-charcoal/80' : 'text-gray-400'
                        }`}
                      >
                        ({occ.count})
                      </span>
                    )}
                    {occ.isSelected && <X size={11} className="shrink-0 ml-0.5 text-charcoal/70" />}
                  </button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
