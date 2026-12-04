import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStoreSettingsQuery, useUpdateStoreSettingMutation } from '@/hooks/useStoreSettings';
import type {
  LandingHeroConfig,
  LandingFeaturedConfig,
  LandingPhilosophyConfig,
  LandingPillarsConfig,
  LandingOccasionConfig,
  LandingReviewsConfig,
  ShopHeaderConfig,
  AboutPageConfig,
  StoreContactConfig,
} from '@/types/store-setting';
import { renderHeroTitle } from '@/lib/utils/renderTitle';
import {
  Loader2,
  Save,
  Store,
  Sparkles,
  ShoppingBag,
  Info,
  Eye,
  Star,
  Heart,
  Layers,
  QrCode,
} from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { InvoiceBankConfigTab } from './InvoiceBankConfigTab';
import { StoreImageField } from './StoreImageField';
import heroBg from '@/assets/hero-bg.webp';
import product1 from '@/assets/product-1.webp';
import { STORE_NAP } from '@/lib/constants/seo.constant';

export default function StoreConfigPage() {
  const { data: settings, isLoading } = useStoreSettingsQuery();
  const updateMutation = useUpdateStoreSettingMutation();

  const heroForm = useForm<LandingHeroConfig>({
    defaultValues: {
      eyebrow: 'FLORAL BOUTIQUE COLLECTION 2026',
      title: 'Tô điểm khoảnh khắc cùng thiên nhiên.',
      titlePrefix: 'Tô điểm',
      titleHighlight: 'khoảnh khắc',
      titleSuffix: 'cùng thiên nhiên.',
      subtitle:
        'Những cành hoa được tuyển chọn kỹ lưỡng, cắm nghệ thuật mang phong cách tối giản Hàn Quốc đến không gian sống của bạn.',
      badge1: 'Hoa nhập tươi trong ngày',
      badge2: 'Giao hoa 2H nội thành',
      badge3: 'Đảm bảo hài lòng 100%',
      heroImageUrl: '',
    },
  });

  const shopForm = useForm<ShopHeaderConfig>({
    defaultValues: {
      eyebrow: 'FLORAL BOUTIQUE COLLECTION 2026',
      title: 'Bộ Sưu Tập Hoa Tươi',
      subtitle: 'Khám phá các thiết kế hoa bó, giỏ hoa và hộp hoa tinh tế phong cách Hàn Quốc.',
      badge1: 'Hoa nhập tươi trong ngày',
      badge2: 'Giao hoa 2H nội thành',
      badge3: 'Đảm bảo hài lòng 100%',
      bannerImageUrl: '',
    },
  });

  const aboutForm = useForm<AboutPageConfig>({
    defaultValues: {
      storyEyebrow: 'CÂU CHUYỆN CỦA CHÚNG TÔI',
      storyTitle: 'Hơn cả những bông hoa đẹp.',
      storyParagraph1:
        'Sulley được thành lập với niềm tin rằng hoa không chỉ là món đồ trang trí vô tri, mà là phương tiện để truyền tải cảm xúc, kết nối con người và mang thiên nhiên vào không gian sống.',
      storyParagraph2:
        'Mỗi thiết kế của chúng tôi đều mang đậm phong cách tối giản Hàn Quốc, tôn vinh vẻ đẹp tự nhiên của từng nhành hoa, chiếc lá với góc nhìn tinh tế và giàu cảm xúc.',
      storyImageUrl: '',

      valuesTitle: 'Giá Trị Cốt Lõi',
      valuesSubtitle: 'Những chuẩn mực tạo nên điều khác biệt tại Sulley',
      value1Title: 'Tươi Mới Mỗi Ngày',
      value1Desc:
        'Hoa được tuyển chọn mới mỗi sáng, đảm bảo độ tươi từ 3-5 ngày khi đến tay người nhận.',
      value2Title: 'Nghệ Thuật Tối Giản',
      value2Desc:
        'Phong cách cắm hoa Hàn Quốc hiện đại, không cầu kỳ rườm rà nhưng luôn đầy cuốn hút.',
      value3Title: 'Tận Tâm Phục Vụ',
      value3Desc:
        'Tư vấn kỹ lưỡng, giao hàng chu đáo. Niềm vui của quý khách là động lực lớn nhất của chúng tôi.',

      teamTitleMain: 'Đội ngũ',
      teamTitleItalic: 'nghệ nhân cắm hoa',
      teamParagraph:
        'Tại Sulley, mỗi florist không chỉ là người thợ cắm hoa, mà là những người yêu cái đẹp thực thụ. Với đôi bàn tay khéo léo và tâm hồn nhạy cảm, chúng tôi biến những cành hoa thành các tác phẩm nghệ thuật đong đầy cảm xúc.',
      teamImageUrl: '',
    },
  });

  const contactForm = useForm<StoreContactConfig>({
    defaultValues: {
      eyebrow: 'HỖ TRỢ VÀ TƯ VẤN 24/7',
      title: 'Liên Hệ VỚI SULLEY',
      subtitle:
        'Chúng tôi luôn sẵn sàng lắng nghe & tư vấn để mang đến những thiết kế hoa ưng ý nhất cho bạn.',
      bannerImageUrl: '',
      phone: STORE_NAP.phone,
      email: STORE_NAP.email,
      address: STORE_NAP.address,
      zaloUrl: STORE_NAP.zaloUrl,
      openHours: STORE_NAP.openHours,
      mapIframeUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.2761115412436!2d106.68282667551551!3d10.790151989359448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752900722c2fcf%3A0xfcb1af35d99770ae!2zVGnhu4dtIEhvYSBUcsOqbiBNw6J5!5e0!3m2!1svi!2s!4v1766046454452!5m2!1svi!2s',
      formTitle: 'Gửi tin nhắn cho chúng tôi',
      formSubtitle:
        'Vui lòng điền thông tin bên dưới, florist của Sulley sẽ liên hệ lại với bạn ngay.',
    },
  });

  const featuredForm = useForm<LandingFeaturedConfig>({
    defaultValues: {
      eyebrow: 'HOA NỔI BẬT',
      title: 'Thiết Kế Được Yêu Thích',
    },
  });

  const philosophyForm = useForm<LandingPhilosophyConfig>({
    defaultValues: {
      eyebrow: 'TRIẾT LÝ NGHỆ THUẬT',
      titleMain: 'Triết lý của',
      titleItalic: 'sự tối giản & tinh tế',
      paragraph1:
        'Chúng tôi tin rằng hoa không chỉ là vật trang trí, mà là cuộc trò chuyện giữa thiên nhiên và không gian sống của bạn. Mỗi thiết kế đều tuân theo nguyên tắc của nghệ thuật cắm hoa Hàn Quốc - chú trọng vào đường nét, khoảng trống và sự hài hòa.',
      paragraph2:
        'Từng nhành hoa được đặt để có chủ đích, tạo nên sự tĩnh tại và thanh lịch, nâng niu từng khoảnh khắc đời thường.',
      mainImageUrl: '',
      secondaryImageUrl: '',
    },
  });

  const pillarsForm = useForm<LandingPillarsConfig>({
    defaultValues: {
      sectionTitle: 'Cam Kết Từ Sulley',
      sectionSubtitle: 'Trải nghiệm mua hoa an tâm & chất lượng hàng đầu',
      pillars: [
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
      ],
    },
  });

  const occasionForm = useForm<LandingOccasionConfig>({
    defaultValues: {
      eyebrow: 'KHÁM PHÁ THEO DỊP TẶNG',
      titleMain: 'Hoa Tươi Cho',
      titleItalic: 'Từng Cột Mốc',
    },
  });

  const reviewsForm = useForm<LandingReviewsConfig>({
    defaultValues: {
      eyebrow: 'ĐÁNH GIÁ THỰC TẾT',
      title: 'Khách Hàng Nói Gì Về Sulley?',
      subtitle: 'Niềm tin & sự hài lòng của hơn 2.000+ khách hàng tại TP.HCM',
    },
  });

  useEffect(() => {
    if (settings?.landing_hero) {
      const heroData = settings.landing_hero;
      // If legacy title exists without titlePrefix/Highlight/Suffix, parse tag or set defaults
      if (
        !heroData.titlePrefix &&
        !heroData.titleHighlight &&
        !heroData.titleSuffix &&
        heroData.title
      ) {
        const match = heroData.title.match(/^(.*?)(?:\{|\*)(.*?)(?:\}|\*)(.*)$/);
        if (match) {
          heroData.titlePrefix = match[1].trim();
          heroData.titleHighlight = match[2].trim();
          heroData.titleSuffix = match[3].trim();
        } else {
          heroData.titlePrefix = heroData.title;
          heroData.titleHighlight = '';
          heroData.titleSuffix = '';
        }
      }
      heroForm.reset(heroData);
    }
    if (settings?.shop_hero) shopForm.reset(settings.shop_hero);
    if (settings?.about_page) aboutForm.reset(settings.about_page);
    if (settings?.store_contact) contactForm.reset(settings.store_contact);
    if (settings?.landing_featured) featuredForm.reset(settings.landing_featured);
    if (settings?.landing_philosophy) philosophyForm.reset(settings.landing_philosophy);
    if (settings?.landing_pillars) pillarsForm.reset(settings.landing_pillars);
    if (settings?.landing_occasion) occasionForm.reset(settings.landing_occasion);
    if (settings?.landing_reviews) reviewsForm.reset(settings.landing_reviews);
  }, [
    settings,
    heroForm,
    shopForm,
    aboutForm,
    contactForm,
    featuredForm,
    philosophyForm,
    pillarsForm,
    occasionForm,
    reviewsForm,
  ]);

  const handleSaveHero = async (data: LandingHeroConfig) => {
    // Generate combined title string for backwards compatibility
    const combinedTitle =
      `${data.titlePrefix || ''} {${data.titleHighlight || ''}} ${data.titleSuffix || ''}`.trim();
    const payload = {
      ...data,
      title: combinedTitle,
    };
    await updateMutation.mutateAsync({ key: 'landing_hero', value: payload });
  };

  const handleSaveShop = async (data: ShopHeaderConfig) => {
    await updateMutation.mutateAsync({ key: 'shop_hero', value: data });
  };

  const handleSaveAbout = async (data: AboutPageConfig) => {
    await updateMutation.mutateAsync({ key: 'about_page', value: data });
  };

  const handleSaveContact = async (data: StoreContactConfig) => {
    await updateMutation.mutateAsync({ key: 'store_contact', value: data });
  };

  const handleSaveFeatured = async (data: LandingFeaturedConfig) => {
    await updateMutation.mutateAsync({ key: 'landing_featured', value: data });
  };

  const handleSavePhilosophy = async (data: LandingPhilosophyConfig) => {
    await updateMutation.mutateAsync({ key: 'landing_philosophy', value: data });
  };

  const handleSavePillars = async (data: LandingPillarsConfig) => {
    await updateMutation.mutateAsync({ key: 'landing_pillars', value: data });
  };

  const handleSaveOccasion = async (data: LandingOccasionConfig) => {
    await updateMutation.mutateAsync({ key: 'landing_occasion', value: data });
  };

  const handleSaveReviews = async (data: LandingReviewsConfig) => {
    await updateMutation.mutateAsync({ key: 'landing_reviews', value: data });
  };

  const currentHeroValues = heroForm.watch();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="animate-spin text-muted-foreground mr-2" size={20} />
        <span className="text-xs font-medium text-muted-foreground">Đang tải cấu hình...</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold text-foreground">
          Cấu Hình Cửa Hàng & Các Trang Website
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Quản lý thông tin liên hệ, banner và nội dung động cho các trang Landing, Shop, Giới thiệu
          và Liên hệ.
        </p>
      </div>

      <Tabs defaultValue="landing" className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full bg-card border border-border">
          <TabsTrigger value="landing" className="gap-2 text-xs">
            <Sparkles size={14} /> Trang chủ (Landing)
          </TabsTrigger>
          <TabsTrigger value="shop" className="gap-2 text-xs">
            <ShoppingBag size={14} /> Trang Cửa hàng
          </TabsTrigger>
          <TabsTrigger value="about" className="gap-2 text-xs">
            <Info size={14} /> Trang Giới thiệu
          </TabsTrigger>
          <TabsTrigger value="contact" className="gap-2 text-xs">
            <Store size={14} /> Thông tin liên hệ
          </TabsTrigger>
          <TabsTrigger value="invoice-bank" className="gap-2 text-xs">
            <QrCode size={14} /> Hoá đơn & Ngân hàng
          </TabsTrigger>
        </TabsList>

        {/* 1. Landing Page Tab */}
        <TabsContent value="landing" className="pt-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Banner & Hero Trang Chủ (Landing Page)</CardTitle>
              <CardDescription>
                Tùy chỉnh tiêu đề chính (phần chữ thường, từ khoá in nghiêng hồng nghệ thuật), mô tả
                và nhãn cam kết.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={heroForm.handleSubmit(handleSaveHero)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="eyebrow">Eyebrow Tag (Dòng phụ trên tiêu đề)</Label>
                  <Input
                    id="eyebrow"
                    {...heroForm.register('eyebrow')}
                    placeholder="FLORAL BOUTIQUE COLLECTION 2026"
                  />
                </div>

                {/* 3-Part Hero Title Form Fields */}
                <div className="space-y-3 p-4 rounded-xl bg-muted/40 border border-border">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Sparkles size={16} className="text-primary" /> Tiêu đề chính Hero (3 Phần)
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Cấu hình tiêu đề nghệ thuật: Phần 2 sẽ tự động hiển thị kiểu **chữ in nghiêng
                    màu hồng Peachy** kèm **gạch chân nét sóng**.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <Label htmlFor="titlePrefix" className="text-xs">
                        Phần 1: Chữ trước
                      </Label>
                      <Input
                        id="titlePrefix"
                        {...heroForm.register('titlePrefix')}
                        placeholder="Tô điểm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="titleHighlight" className="text-xs font-bold text-primary">
                        Phần 2: Từ khoá in nghiêng hồng *
                      </Label>
                      <Input
                        id="titleHighlight"
                        {...heroForm.register('titleHighlight')}
                        placeholder="khoảnh khắc"
                        className="border-primary/50 focus:border-primary"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="titleSuffix" className="text-xs">
                        Phần 3: Chữ sau
                      </Label>
                      <Input
                        id="titleSuffix"
                        {...heroForm.register('titleSuffix')}
                        placeholder="cùng thiên nhiên."
                      />
                    </div>
                  </div>
                </div>

                {/* Live Preview Box */}
                <div className="p-4 rounded-xl bg-background border border-border space-y-2">
                  <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                    <Eye size={14} /> Xem trước hiển thị trên Trang Chủ:
                  </span>
                  <div className="p-4 rounded-lg bg-cream/30 text-center">
                    <h2 className="text-2xl sm:text-3xl font-serif text-foreground leading-tight">
                      {renderHeroTitle(currentHeroValues)}
                    </h2>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subtitle">Mô tả ngắn (Hero Subtitle)</Label>
                  <Input id="subtitle" {...heroForm.register('subtitle')} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="badge1">Badge cam kết 1</Label>
                    <Input id="badge1" {...heroForm.register('badge1')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="badge2">Badge cam kết 2</Label>
                    <Input id="badge2" {...heroForm.register('badge2')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="badge3">Badge cam kết 3</Label>
                    <Input id="badge3" {...heroForm.register('badge3')} />
                  </div>
                </div>

                <StoreImageField
                  id="heroImageUrl"
                  label="Hình ảnh đại diện Hero (Cột phải Trang chủ)"
                  description="Hiển thị trong khung bo tròn nổi bật ở đầu Trang chủ và làm ảnh đại diện chia sẻ (OG Image)."
                  value={heroForm.watch('heroImageUrl') || ''}
                  defaultPreview={heroBg}
                  aspectRatio="4/5"
                  recommendedSize="800 × 1000 px (tỉ lệ dọc 4:5)"
                  uploadPrefix="landing-hero"
                  onChange={(url) => heroForm.setValue('heroImageUrl', url, { shouldDirty: true })}
                />

                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu cấu hình Trang chủ
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card 2: Occasion Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart size={16} className="text-primary" /> Section Khám Phá Theo Dịp Tặng
              </CardTitle>
              <CardDescription>
                Tùy chỉnh eyebrow và tiêu đề của section danh mục hoa theo dịp.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={occasionForm.handleSubmit(handleSaveOccasion)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="occasionEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="occasionEyebrow"
                    {...occasionForm.register('eyebrow')}
                    placeholder="KHÁM PHÁ THEO DỊP TẶNG"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="occasionTitleMain">Phần tiêu đề 1 (chữ thường)</Label>
                    <Input
                      id="occasionTitleMain"
                      {...occasionForm.register('titleMain')}
                      placeholder="Hoa Tươi Cho"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="occasionTitleItalic" className="text-primary">
                      Phần tiêu đề 2 (chữ nghiêng màu hồng)
                    </Label>
                    <Input
                      id="occasionTitleItalic"
                      {...occasionForm.register('titleItalic')}
                      placeholder="Từng Cột Mốc"
                      className="border-primary/50 focus:border-primary"
                    />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu section Khám phá dịp tặng
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card 4: Reviews Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star size={16} className="text-primary" /> Section Đánh Giá Thực Tế
              </CardTitle>
              <CardDescription>
                Tùy chỉnh eyebrow, tiêu đề và dòng thống kê (số khách hàng) của section review.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={reviewsForm.handleSubmit(handleSaveReviews)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reviewsEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="reviewsEyebrow"
                    {...reviewsForm.register('eyebrow')}
                    placeholder="ĐÁNH GIÁ THỰC TẾ"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reviewsTitle">Tiêu đề chính</Label>
                  <Input
                    id="reviewsTitle"
                    {...reviewsForm.register('title')}
                    placeholder="Khách Hàng Nói Gì Về Sulley?"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reviewsSubtitle">Dòng mô tả / thống kê</Label>
                  <Input
                    id="reviewsSubtitle"
                    {...reviewsForm.register('subtitle')}
                    placeholder="Niềm tin & sự hài lòng của hơn 2.000+ khách hàng..."
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu section Đánh giá
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card 5: Featured Products Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star size={16} className="text-primary" /> Section Sản Phẩm Nổi Bật
              </CardTitle>
              <CardDescription>
                Tùy chỉnh eyebrow tag và tiêu đề của section "Thiết kế được yêu thích" trên trang
                chủ.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={featuredForm.handleSubmit(handleSaveFeatured)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="featuredEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="featuredEyebrow"
                    {...featuredForm.register('eyebrow')}
                    placeholder="HOA NỔI BẬT"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="featuredTitle">Tiêu đề section</Label>
                  <Input
                    id="featuredTitle"
                    {...featuredForm.register('title')}
                    placeholder="Thiết Kế Được Yêu Thích"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu section Sản phẩm nổi bật
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card 6: Philosophy Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart size={16} className="text-secondary-dark" /> Section Triết Lý Nghệ Thuật
              </CardTitle>
              <CardDescription>
                Tùy chỉnh nội dung section triết lý: eyebrow, tiêu đề 2 phần và 2 đoạn mô tả.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={philosophyForm.handleSubmit(handleSavePhilosophy)}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="philoEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="philoEyebrow"
                    {...philosophyForm.register('eyebrow')}
                    placeholder="TRIẾT LÝ NGHỆ THUẬT"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="philoTitleMain">Phần tiêu đề 1 (chữ thường)</Label>
                    <Input
                      id="philoTitleMain"
                      {...philosophyForm.register('titleMain')}
                      placeholder="Triết lý của"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="philoTitleItalic" className="text-secondary-dark">
                      Phần tiêu đề 2 (chữ nghiêng màu)
                    </Label>
                    <Input
                      id="philoTitleItalic"
                      {...philosophyForm.register('titleItalic')}
                      placeholder="sự tối giản & tinh tế"
                      className="border-secondary/50 focus:border-secondary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="philoParagraph1">Đoạn văn 1</Label>
                  <Textarea
                    id="philoParagraph1"
                    {...philosophyForm.register('paragraph1')}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="philoParagraph2">Đoạn văn 2</Label>
                  <Textarea
                    id="philoParagraph2"
                    {...philosophyForm.register('paragraph2')}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 pt-1">
                  <StoreImageField
                    id="philoMainImageUrl"
                    label="Ảnh chính Section Triết lý (Khung ngang 4:3)"
                    description="Hiển thị ở khung ảnh lớn bên trái section Triết lý nghệ thuật."
                    value={philosophyForm.watch('mainImageUrl') || ''}
                    defaultPreview={heroBg}
                    aspectRatio="4/3"
                    recommendedSize="1000 × 750 px (tỉ lệ 4:3)"
                    uploadPrefix="landing-philosophy-main"
                    onChange={(url) =>
                      philosophyForm.setValue('mainImageUrl', url, { shouldDirty: true })
                    }
                  />

                  <StoreImageField
                    id="philoSecondaryImageUrl"
                    label="Ảnh phụ Section Triết lý (Khung vuông nhỏ góc phải dưới)"
                    description="Hiển thị chồng góc dưới bên phải khung ảnh chính trên màn hình tablet/desktop."
                    value={philosophyForm.watch('secondaryImageUrl') || ''}
                    defaultPreview={heroBg}
                    aspectRatio="1/1"
                    recommendedSize="600 × 600 px (tỉ lệ vuông 1:1)"
                    uploadPrefix="landing-philosophy-sub"
                    onChange={(url) =>
                      philosophyForm.setValue('secondaryImageUrl', url, { shouldDirty: true })
                    }
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu section Triết lý
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card 7: Value Pillars Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers size={16} className="text-foreground" /> Section Cam Kết Từ Sulley (4
                Pillars)
              </CardTitle>
              <CardDescription>
                Tùy chỉnh tiêu đề section và nội dung 4 cam kết dịch vụ hiển thị cuối trang chủ.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={pillarsForm.handleSubmit(handleSavePillars)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pillarsSectionTitle">Tiêu đề section</Label>
                    <Input
                      id="pillarsSectionTitle"
                      {...pillarsForm.register('sectionTitle')}
                      placeholder="Cam Kết Từ Sulley"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pillarsSectionSubtitle">Mô tả phụ</Label>
                    <Input
                      id="pillarsSectionSubtitle"
                      {...pillarsForm.register('sectionSubtitle')}
                      placeholder="Trải nghiệm mua hoa an tâm & chất lượng hàng đầu"
                    />
                  </div>
                </div>

                <div className="space-y-3 p-4 rounded-xl bg-muted/40 border border-border">
                  <Label className="text-sm font-semibold text-foreground">4 Cam Kết Dịch Vụ</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {([0, 1, 2, 3] as const).map((i) => (
                      <div
                        key={i}
                        className="space-y-3 p-3 rounded-lg bg-background border border-border"
                      >
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          Pillar {i + 1}
                        </p>
                        <div className="space-y-2">
                          <Label htmlFor={`pillar-title-${i}`} className="text-xs">
                            Tiêu đề
                          </Label>
                          <Input
                            id={`pillar-title-${i}`}
                            {...pillarsForm.register(`pillars.${i}.title`)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`pillar-desc-${i}`} className="text-xs">
                            Mô tả
                          </Label>
                          <Textarea
                            id={`pillar-desc-${i}`}
                            {...pillarsForm.register(`pillars.${i}.desc`)}
                            rows={2}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu section Cam kết
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. Contact Tab */}
        <TabsContent value="contact" className="pt-4 space-y-6">
          <form onSubmit={contactForm.handleSubmit(handleSaveContact)} className="space-y-6">
            {/* Card 1: Header Banner Trang Liên Hệ */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store size={16} className="text-primary" /> Header Banner Trang Liên Hệ
                </CardTitle>
                <CardDescription>
                  Tùy chỉnh dòng eyebrow, tiêu đề chính và mô tả ngắn ở đầu trang Liên hệ.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contactEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="contactEyebrow"
                    {...contactForm.register('eyebrow')}
                    placeholder="HỖ TRỢ VÀ TƯ VẤN 24/7"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactTitle">Tiêu đề chính trang Liên Hệ</Label>
                  <Input
                    id="contactTitle"
                    {...contactForm.register('title')}
                    placeholder="Liên Hệ VỚI SULLEY"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactSubtitle">Mô tả ngắn</Label>
                  <Textarea
                    id="contactSubtitle"
                    {...contactForm.register('subtitle')}
                    rows={2}
                    placeholder="Chúng tôi luôn sẵn sàng lắng nghe & tư vấn..."
                  />
                </div>

                <StoreImageField
                  id="contactBannerImageUrl"
                  label="Ảnh không gian tiệm hoa / Banner Trang Liên hệ"
                  description="Hiển thị khung ảnh giới thiệu không gian tiệm hoa ở đầu trang Liên hệ. Để trống nếu chỉ muốn hiển thị chữ."
                  value={contactForm.watch('bannerImageUrl') || ''}
                  aspectRatio="16/9"
                  recommendedSize="1440 × 600 px (ảnh ngang)"
                  uploadPrefix="contact-banner"
                  optional
                  onChange={(url) =>
                    contactForm.setValue('bannerImageUrl', url, { shouldDirty: true })
                  }
                />
              </CardContent>
            </Card>

            {/* Card 2: Thông Tin Liên Hệ & Bản Đồ Google Maps */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info size={16} className="text-primary" /> Thông Tin Tiệm Hoa & Bản Đồ Google
                  Maps
                </CardTitle>
                <CardDescription>
                  Cập nhật hotline, email, địa chỉ, Zalo, giờ mở cửa và link nhúng Google Maps
                  iframe.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Hotline / Số điện thoại</Label>
                    <Input id="phone" {...contactForm.register('phone')} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email hỗ trợ</Label>
                    <Input id="email" {...contactForm.register('email')} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Địa chỉ tiệm hoa</Label>
                  <Input id="address" {...contactForm.register('address')} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="zaloUrl">Link Zalo OA / Zalo cá nhân</Label>
                    <Input id="zaloUrl" {...contactForm.register('zaloUrl')} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="openHours">Giờ mở cửa</Label>
                    <Input id="openHours" {...contactForm.register('openHours')} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mapIframeUrl">
                    Link nhúng Google Maps (URL trong thẻ iframe src)
                  </Label>
                  <Textarea
                    id="mapIframeUrl"
                    {...contactForm.register('mapIframeUrl')}
                    rows={3}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Tiêu Đề Form Liên Hệ */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles size={16} className="text-primary" /> Khung Form Khách Hàng Gửi Tin Nhắn
                </CardTitle>
                <CardDescription>
                  Tùy chỉnh tiêu đề và lời nhắn trên khung điền thông tin gửi tin nhắn của khách
                  hàng.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="formTitle">Tiêu đề Form</Label>
                  <Input
                    id="formTitle"
                    {...contactForm.register('formTitle')}
                    placeholder="Gửi tin nhắn cho chúng tôi"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="formSubtitle">Mô tả / Lời nhắc dưới tiêu đề Form</Label>
                  <Textarea
                    id="formSubtitle"
                    {...contactForm.register('formSubtitle')}
                    rows={2}
                    placeholder="Vui lòng điền thông tin bên dưới, florist của Sulley sẽ liên hệ lại..."
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={updateMutation.isPending} size="lg">
                {updateMutation.isPending ? (
                  <Loader2 className="animate-spin mr-2" size={16} />
                ) : (
                  <Save size={16} className="mr-2" />
                )}
                Lưu toàn bộ thông tin trang Liên hệ
              </Button>
            </div>
          </form>
        </TabsContent>

        {/* 3. Shop Page Tab */}
        <TabsContent value="shop" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Header Banner Trang Cửa Hàng (Shop Page)</CardTitle>
              <CardDescription>
                Tùy chỉnh tiêu đề và mô tả hiển thị ở đầu trang danh mục sản phẩm.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={shopForm.handleSubmit(handleSaveShop)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="shopEyebrow">Eyebrow Tag</Label>
                  <Input
                    id="shopEyebrow"
                    {...shopForm.register('eyebrow')}
                    placeholder="FLORAL BOUTIQUE COLLECTION 2026"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shopTitle">Tiêu đề trang Cửa Hàng</Label>
                  <Input
                    id="shopTitle"
                    {...shopForm.register('title')}
                    placeholder="Bộ Sưu Tập Hoa Tươi"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shopSubtitle">Mô tả ngắn trang Cửa Hàng</Label>
                  <Textarea
                    id="shopSubtitle"
                    {...shopForm.register('subtitle')}
                    rows={2}
                    placeholder="Khám phá các thiết kế hoa bó, giỏ hoa và hộp hoa tinh tế phong cách Hàn Quốc."
                  />
                </div>

                <div className="space-y-3 p-4 rounded-xl bg-muted/40 border border-border">
                  <Label className="text-sm font-semibold text-foreground">
                    3 Badge Nổi Bật (Highlights Bar)
                  </Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shopBadge1" className="text-xs">
                        Badge 1
                      </Label>
                      <Input
                        id="shopBadge1"
                        {...shopForm.register('badge1')}
                        placeholder="Hoa nhập tươi trong ngày"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shopBadge2" className="text-xs">
                        Badge 2
                      </Label>
                      <Input
                        id="shopBadge2"
                        {...shopForm.register('badge2')}
                        placeholder="Giao hoa 2H nội thành"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shopBadge3" className="text-xs">
                        Badge 3
                      </Label>
                      <Input
                        id="shopBadge3"
                        {...shopForm.register('badge3')}
                        placeholder="Đảm bảo hài lòng 100%"
                      />
                    </div>
                  </div>
                </div>

                <StoreImageField
                  id="shopBannerImageUrl"
                  label="Ảnh Banner đầu Trang Cửa hàng"
                  description="Hiển thị khung ảnh banner phía dưới tiêu đề trang Cửa hàng. Để trống nếu muốn giữ giao diện tối giản."
                  value={shopForm.watch('bannerImageUrl') || ''}
                  aspectRatio="16/9"
                  recommendedSize="1600 × 600 px (ảnh ngang)"
                  uploadPrefix="shop-banner"
                  optional
                  onChange={(url) =>
                    shopForm.setValue('bannerImageUrl', url, { shouldDirty: true })
                  }
                />

                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updateMutation.isPending}>
                    {updateMutation.isPending ? (
                      <Loader2 className="animate-spin mr-2" size={14} />
                    ) : (
                      <Save size={14} className="mr-2" />
                    )}
                    Lưu cấu hình Trang Cửa hàng
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. About Page Tab */}
        <TabsContent value="about" className="pt-4 space-y-6">
          <form onSubmit={aboutForm.handleSubmit(handleSaveAbout)} className="space-y-6">
            {/* Card 1: Câu chuyện thương hiệu */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info size={16} className="text-primary" /> Câu Chuyện Thương Hiệu (Story Header)
                </CardTitle>
                <CardDescription>
                  Cập nhật câu chuyện thương hiệu và thông điệp đầu trang Giới thiệu.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="storyEyebrow">Eyebrow Tag (Dòng phụ trên)</Label>
                  <Input id="storyEyebrow" {...aboutForm.register('storyEyebrow')} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storyTitle">
                    Tiêu đề câu chuyện (hỗ trợ &#123;từ_khóa&#125; để đổi màu)
                  </Label>
                  <Input id="storyTitle" {...aboutForm.register('storyTitle')} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storyParagraph1">Đoạn văn 1</Label>
                  <Textarea
                    id="storyParagraph1"
                    {...aboutForm.register('storyParagraph1')}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storyParagraph2">Đoạn văn 2</Label>
                  <Textarea
                    id="storyParagraph2"
                    {...aboutForm.register('storyParagraph2')}
                    rows={3}
                  />
                </div>

                <StoreImageField
                  id="aboutStoryImageUrl"
                  label="Ảnh minh hoạ Câu chuyện thương hiệu (Cột phải)"
                  description="Hiển thị ở khung ảnh lớn đầu trang Giới thiệu."
                  value={aboutForm.watch('storyImageUrl') || ''}
                  defaultPreview={heroBg}
                  aspectRatio="4/3"
                  recommendedSize="1000 × 750 px (tỉ lệ 4:3)"
                  uploadPrefix="about-story"
                  onChange={(url) =>
                    aboutForm.setValue('storyImageUrl', url, { shouldDirty: true })
                  }
                />
              </CardContent>
            </Card>

            {/* Card 2: Giá trị cốt lõi */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart size={16} className="text-primary" /> Giá Trị Cốt Lõi (Core Values)
                </CardTitle>
                <CardDescription>
                  Cập nhật tiêu đề section và 3 giá trị cam kết dịch vụ/nghệ thuật.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="valuesTitle">Tiêu đề section</Label>
                    <Input
                      id="valuesTitle"
                      {...aboutForm.register('valuesTitle')}
                      placeholder="Giá Trị Cốt Lõi"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="valuesSubtitle">Mô tả phụ</Label>
                    <Input
                      id="valuesSubtitle"
                      {...aboutForm.register('valuesSubtitle')}
                      placeholder="Những chuẩn mực tạo nên..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-muted/40 border border-border">
                  <div className="space-y-3 p-3 bg-background rounded-lg border border-border">
                    <p className="text-xs font-bold text-primary-dark">Giá trị 1</p>
                    <div className="space-y-2">
                      <Label htmlFor="value1Title" className="text-xs">
                        Tiêu đề
                      </Label>
                      <Input id="value1Title" {...aboutForm.register('value1Title')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="value1Desc" className="text-xs">
                        Mô tả
                      </Label>
                      <Textarea id="value1Desc" {...aboutForm.register('value1Desc')} rows={2} />
                    </div>
                  </div>

                  <div className="space-y-3 p-3 bg-background rounded-lg border border-border">
                    <p className="text-xs font-bold text-primary-dark">Giá trị 2</p>
                    <div className="space-y-2">
                      <Label htmlFor="value2Title" className="text-xs">
                        Tiêu đề
                      </Label>
                      <Input id="value2Title" {...aboutForm.register('value2Title')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="value2Desc" className="text-xs">
                        Mô tả
                      </Label>
                      <Textarea id="value2Desc" {...aboutForm.register('value2Desc')} rows={2} />
                    </div>
                  </div>

                  <div className="space-y-3 p-3 bg-background rounded-lg border border-border">
                    <p className="text-xs font-bold text-primary-dark">Giá trị 3</p>
                    <div className="space-y-2">
                      <Label htmlFor="value3Title" className="text-xs">
                        Tiêu đề
                      </Label>
                      <Input id="value3Title" {...aboutForm.register('value3Title')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="value3Desc" className="text-xs">
                        Mô tả
                      </Label>
                      <Textarea id="value3Desc" {...aboutForm.register('value3Desc')} rows={2} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Đội ngũ nghệ nhân */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles size={16} className="text-primary" /> Đội Ngũ Nghệ Nhân (Florists
                  Section)
                </CardTitle>
                <CardDescription>
                  Cập nhật tiêu đề và mô tả giới thiệu đội ngũ florist cắm hoa.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="teamTitleMain">Tiêu đề 1 (chữ thường)</Label>
                    <Input
                      id="teamTitleMain"
                      {...aboutForm.register('teamTitleMain')}
                      placeholder="Đội ngũ"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teamTitleItalic" className="text-primary-dark">
                      Tiêu đề 2 (chữ nghiêng màu)
                    </Label>
                    <Input
                      id="teamTitleItalic"
                      {...aboutForm.register('teamTitleItalic')}
                      placeholder="nghệ nhân cắm hoa"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamParagraph">Mô tả đội ngũ florist</Label>
                  <Textarea id="teamParagraph" {...aboutForm.register('teamParagraph')} rows={3} />
                </div>

                <StoreImageField
                  id="aboutTeamImageUrl"
                  label="Ảnh Đội ngũ nghệ nhân cắm hoa (Cột trái)"
                  description="Hiển thị trong khung vuông bo tròn ở section Đội ngũ nghệ nhân cuối trang Giới thiệu."
                  value={aboutForm.watch('teamImageUrl') || ''}
                  defaultPreview={product1}
                  aspectRatio="1/1"
                  recommendedSize="800 × 800 px (tỉ lệ vuông 1:1)"
                  uploadPrefix="about-team"
                  onChange={(url) => aboutForm.setValue('teamImageUrl', url, { shouldDirty: true })}
                />
              </CardContent>
            </Card>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={updateMutation.isPending} size="lg">
                {updateMutation.isPending ? (
                  <Loader2 className="animate-spin mr-2" size={16} />
                ) : (
                  <Save size={16} className="mr-2" />
                )}
                Lưu toàn bộ cấu hình Trang Giới thiệu
              </Button>
            </div>
          </form>
        </TabsContent>

        {/* 5. Invoice & Bank Tab */}
        <TabsContent value="invoice-bank" className="pt-4">
          <InvoiceBankConfigTab initialConfig={settings?.store_invoice_bank} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
