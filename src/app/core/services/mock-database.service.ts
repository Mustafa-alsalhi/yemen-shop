import { Injectable, signal, computed } from '@angular/core';

export interface Ad {
  id: number;
  title: string;
  price: number;
  negotiable: boolean;
  city: string;
  category: string;
  publisherName: string;
  publisherType: 'individual' | 'establishment';
  image: string;
  images: string[];
  timeAgo: string;
  viewsCount: number;
  isFeatured: boolean;
  isFavorite: boolean;
  description: string;
  attributes: { id: number; icon: string; label: string; value: string }[];
  features: string[];
  location: string;
  seller: {
    type: string;
    name: string;
    avatar: string;
    joinDate: string;
    phone: string;
    isVerified: boolean;
    rating: number;
    reviewsCount: number;
    isFollowing: boolean;
    followersCount: number;
  };
}

export interface Store {
  id: string;
  name: string;
  category: string;
  followers: number;
  logo: string;
  cover: string;
  isVerified: boolean;
}

export interface Report {
  id: number;
  type: string;
  details: string;
  status: string;
  priority: 'high' | 'medium' | 'low';
  adId?: number;
}

const ADS_KEY = 'yemen_shop_ads_db';
const STORES_KEY = 'yemen_shop_stores_db';
const REPORTS_KEY = 'yemen_shop_reports_db';

@Injectable({
  providedIn: 'root'
})
export class MockDatabaseService {
  // Signals representing client-side database
  private adsSignal = signal<Ad[]>([]);
  private storesSignal = signal<Store[]>([]);
  private reportsSignal = signal<Report[]>([]);

  // Exposed read-only views using computed signals
  ads = computed(() => this.adsSignal());
  stores = computed(() => this.storesSignal());
  reports = computed(() => this.reportsSignal());

  constructor() {
    this.initDatabase();
  }

  private initDatabase(): void {
    // 1. Initialize Stores
    if (!localStorage.getItem(STORES_KEY)) {
      const defaultStores: Store[] = [
        {
          id: 'store-1',
          name: 'العالمية إكسبرس',
          category: 'إلكترونيات وهواتف',
          followers: 24500,
          logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&h=150&fit=crop',
          cover: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=200&fit=crop',
          isVerified: true
        },
        {
          id: 'store-2',
          name: 'معرض الأفق للسيارات',
          category: 'سيارات ومركبات',
          followers: 18200,
          logo: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=150&h=150&fit=crop',
          cover: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=200&fit=crop',
          isVerified: true
        },
        {
          id: 'store-3',
          name: 'بيت الأناقة',
          category: 'أزياء وملابس',
          followers: 32100,
          logo: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?w=150&h=150&fit=crop',
          cover: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=200&fit=crop',
          isVerified: false
        },
        {
          id: 'store-4',
          name: 'إعمار العقارية',
          category: 'عقارات وأراضي',
          followers: 9800,
          logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=150&h=150&fit=crop',
          cover: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=600&h=200&fit=crop',
          isVerified: true
        }
      ];
      localStorage.setItem(STORES_KEY, JSON.stringify(defaultStores));
    }
    this.storesSignal.set(JSON.parse(localStorage.getItem(STORES_KEY)!));

    // 2. Initialize Ads
    if (!localStorage.getItem(ADS_KEY)) {
      const defaultAds: Ad[] = [
        {
          id: 1,
          title: 'تويوتا لاندكروزر 2023 فل كامل - وكالة شبه جديدة',
          price: 28500000,
          negotiable: true,
          city: 'صنعاء',
          category: 'vehicles',
          publisherName: 'معرض الأفق للسيارات',
          publisherType: 'establishment',
          image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1549317661-bc32c5e5c515?auto=format&fit=crop&w=800&q=80',
          ],
          timeAgo: 'منذ ساعتين',
          viewsCount: 2450,
          isFeatured: true,
          isFavorite: false,
          description: `سيارة تويوتا لاندكروزر موديل 2023 وكالة، حالة ممتازة واستخدام شخصي خفيف جداً.
السيارة مجمركة وجاهزة وجميع الصيانات الدورية تمت في الوكالة المعتمدة. الإطارات جديدة والبودي نظيف بدون أي ملاحظات.
البيع لعدم الحاجة. التواصل للجادين فقط ولا مانع من الفحص في أي مركز معتمد.`,
          attributes: [
            { id: 1, icon: '📅', label: 'سنة الصنع', value: '2023' },
            { id: 2, icon: '🛣️', label: 'الكيلومترات', value: '12,000 كم' },
            { id: 3, icon: '⚙️', label: 'ناقل الحركة', value: 'أوتوماتيك' },
            { id: 4, icon: '⛽', label: 'نوع الوقود', value: 'بترول' },
            { id: 5, icon: '🎨', label: 'اللون الخارجي', value: 'أبيض لؤلؤي' }
          ],
          features: ['شاشة لمس', 'كاميرا خلفية', 'نظام ملاحة', 'مثبت سرعة', 'مقاعد جلد'],
          location: 'صنعاء، شارع حدة',
          seller: {
            type: 'establishment',
            name: 'معرض الأفق للسيارات',
            avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2021',
            phone: '770000555',
            isVerified: true,
            rating: 4.8,
            reviewsCount: 124,
            isFollowing: false,
            followersCount: 1540
          }
        },
        {
          id: 2,
          title: 'فيلا فاخرة للإيجار السنوي بحي الصافية',
          price: 150000000,
          negotiable: false,
          city: 'صنعاء',
          category: 'real-estate',
          publisherName: 'مؤسسة إعمار العقارية',
          publisherType: 'establishment',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
          ],
          timeAgo: 'منذ 5 ساعات',
          viewsCount: 1820,
          isFeatured: true,
          isFavorite: false,
          description: `فيلا فاخرة للإيجار السنوي في حي الصافية الراقي. 3 أدوار تشطيب سوبر لوكس مع حديقة واسعة وموقف سيارات يتسع لـ 3 سيارات.
موقع استراتيجي بالقرب من جميع الخدمات والمرافق العامة والمدارس والأسواق.`,
          attributes: [
            { id: 1, icon: '📏', label: 'المساحة', value: '500 متر مربع' },
            { id: 2, icon: '🛏️', label: 'عدد الغرف', value: '8 غرف' },
            { id: 3, icon: '🚿', label: 'عدد الحمامات', value: '5 حمامات' },
            { id: 4, icon: '🏗️', label: 'عمر البناء', value: 'جديد' }
          ],
          features: ['حديقة', 'موقف سيارات', 'خزان أرضي', 'حراسة أمنية', 'مصعد'],
          location: 'صنعاء، حي الصافية',
          seller: {
            type: 'establishment',
            name: 'مؤسسة إعمار العقارية',
            avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2018',
            phone: '730111222',
            isVerified: true,
            rating: 4.9,
            reviewsCount: 300,
            isFollowing: false,
            followersCount: 4200
          }
        },
        {
          id: 3,
          title: 'آيفون 15 برو ماكس 256 جيجا - جديد مسكر مع ضمان سنوي',
          price: 850000,
          negotiable: true,
          city: 'عدن',
          category: 'electronics',
          publisherName: 'مركز التقنية الحديثة',
          publisherType: 'establishment',
          image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
          ],
          timeAgo: 'منذ ساعة',
          viewsCount: 3100,
          isFeatured: true,
          isFavorite: false,
          description: `آيفون 15 برو ماكس سعة 256 جيجابايت، جديد مسكر تماماً. الجهاز أصلي 100% مع ضمان رسمي لمدة عام.
يأتي مع العلبة وكابل الشحن الأصلي والكتالوجات. متوفر شحن فوري لكافة المحافظات.`,
          attributes: [
            { id: 1, icon: '📱', label: 'الموديل', value: 'iPhone 15 Pro Max' },
            { id: 2, icon: '💾', label: 'السعة', value: '256 GB' },
            { id: 3, icon: '🔋', label: 'صحة البطارية', value: '100% (جديد)' },
            { id: 4, icon: '🎨', label: 'اللون', value: 'تيتانيوم طبيعي' }
          ],
          features: ['كرتون أصلي', 'شاحن أصلي', 'ضمان سنة', 'غير مفكوك'],
          location: 'عدن، كريتر',
          seller: {
            type: 'establishment',
            name: 'مركز التقنية الحديثة',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2023',
            phone: '711999888',
            isVerified: true,
            rating: 4.5,
            reviewsCount: 15,
            isFollowing: false,
            followersCount: 45
          }
        },
        {
          id: 4,
          title: 'طقم جلوس كنب فاخر تفصيل تركي 7 مقاعد',
          price: 180000,
          negotiable: true,
          city: 'إب',
          category: 'general', // maps to electronics / general
          publisherName: 'أحمد سعيد',
          publisherType: 'individual',
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80'
          ],
          timeAgo: 'أمس',
          viewsCount: 890,
          isFeatured: true,
          isFavorite: false,
          description: `طقم كنب زاوية مودرن للبيع، تصميم عصري أنيق مصنوع من خشب زان أصلي وقماش تركي فاخر.
الاستخدام خفيف جداً وشبه جديد. سبب البيع الانتقال لمدينة أخرى. السعر قابل للتفاوض البسيط للجادين.`,
          attributes: [
            { id: 1, icon: '🛋️', label: 'النوع', value: 'كنب تفصيل 7 مقاعد' },
            { id: 2, icon: '🪵', label: 'المادة', value: 'خشب زان + قماش تركي' },
            { id: 3, icon: '🎨', label: 'اللون', value: 'رمادي داكن' },
            { id: 4, icon: '🛡️', label: 'الحالة', value: 'مستعمل - ممتاز' }
          ],
          features: ['وسائد قابلة للغسل', 'مقاوم للبقع', 'إسفنج ضغط عالي', 'ضمان الهيكل'],
          location: 'إب، الدائري',
          seller: {
            type: 'individual',
            name: 'أحمد سعيد',
            avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2024',
            phone: '772223334',
            isVerified: false,
            rating: 4.2,
            reviewsCount: 3,
            isFollowing: false,
            followersCount: 12
          }
        },
        {
          id: 5,
          title: 'لابتوب ديل XPS 15 للألعاب والتصميم الاحترافي',
          price: 450000,
          negotiable: true,
          city: 'عدن',
          category: 'electronics',
          publisherName: 'محمد عبدالله',
          publisherType: 'individual',
          image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
          ],
          timeAgo: 'منذ ساعتين',
          viewsCount: 310,
          isFeatured: false,
          isFavorite: false,
          description: `جهاز لابتوب ديل فئة XPS 15 الاحترافية، استخدام مهندس لفترة قصيرة جداً.
مناسب لطلاب الهندسة والمصممين وعشاق الألعاب. الجهاز سريع جداً ومواصفاته خارقة. كور i7، رام 32، كرت شاشة 4 جيجا RTX.`,
          attributes: [
            { id: 1, icon: '💻', label: 'المعالج', value: 'Intel Core i7 11th Gen' },
            { id: 2, icon: '💾', label: 'الرام', value: '32 GB' },
            { id: 3, icon: '💽', label: 'التخزين', value: '1TB M.2 SSD' },
            { id: 4, icon: '🎮', label: 'كرت الشاشة', value: 'NVIDIA RTX 3050 Ti 4GB' }
          ],
          features: ['شاشة 4K OLED', 'كيبورد مضيء', 'بصمة إصبع', 'شاحن أصلي'],
          location: 'عدن، خور مكسر',
          seller: {
            type: 'individual',
            name: 'محمد عبدالله',
            avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2020',
            phone: '730555666',
            isVerified: true,
            rating: 4.9,
            reviewsCount: 78,
            isFollowing: false,
            followersCount: 890
          }
        },
        {
          id: 6,
          title: 'دراجة نارية سوزوكي 2021 نظيفة جداً',
          price: 350000,
          negotiable: true,
          city: 'الحديدة',
          category: 'vehicles',
          publisherName: 'علي كمال',
          publisherType: 'individual',
          image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
          images: [
            'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80'
          ],
          timeAgo: 'منذ 5 ساعات',
          viewsCount: 520,
          isFeatured: false,
          isFavorite: false,
          description: `دراجة نارية سوزوكي بحجم متوسط موديل 2021. مكينة نظيفة وسحبية ممتازة، مسجلة ومرقمة. استخدام خفيف وموفرة جداً في البترول.`,
          attributes: [
            { id: 1, icon: '📅', label: 'الموديل', value: '2021' },
            { id: 2, icon: '🏍️', label: 'الحجم', value: '150 cc' }
          ],
          features: ['مرقمة وجاهزة', 'صيانة حديثة', 'اقتصادي بترول'],
          location: 'الحديدة، شارع الميناء',
          seller: {
            type: 'individual',
            name: 'علي كمال',
            avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
            joinDate: 'عضو منذ 2022',
            phone: '777123456',
            isVerified: true,
            rating: 4.6,
            reviewsCount: 22,
            isFollowing: false,
            followersCount: 56
          }
        }
      ];
      localStorage.setItem(ADS_KEY, JSON.stringify(defaultAds));
    }
    this.adsSignal.set(JSON.parse(localStorage.getItem(ADS_KEY)!));

    // 3. Initialize Reports
    if (!localStorage.getItem(REPORTS_KEY)) {
      const defaultReports: Report[] = [
        { id: 501, type: 'محتوى مضلل', details: 'إعلان يعرض صور غير حقيقية للمنتج', status: 'جديد', priority: 'high', adId: 1 },
        { id: 502, type: 'كلمات غير لائقة', details: 'تعليق غير لائق في إعلان السيارات', status: 'قيد المراجعة', priority: 'medium', adId: 2 },
        { id: 503, type: 'تكرار إعلان', details: 'نفس الإعلان منشور 5 مرات متتالية من نفس الحساب', status: 'جديد', priority: 'low', adId: 3 }
      ];
      localStorage.setItem(REPORTS_KEY, JSON.stringify(defaultReports));
    }
    this.reportsSignal.set(JSON.parse(localStorage.getItem(REPORTS_KEY)!));
  }

  // --- CRUD Actions ---

  addAd(adData: Omit<Ad, 'id' | 'viewsCount' | 'timeAgo' | 'isFavorite' | 'isFeatured' | 'seller'>): void {
    const defaultSeller = {
      type: 'individual',
      name: adData.publisherName || 'مستخدم جديد',
      avatar: 'https://ui-avatars.com/api/?name=User&background=0F766E&color=fff&size=80',
      joinDate: 'عضو منذ الآن',
      phone: '770000000',
      isVerified: false,
      rating: 5.0,
      reviewsCount: 0,
      isFollowing: false,
      followersCount: 0
    };

    const newAd: Ad = {
      ...adData,
      id: Date.now(),
      viewsCount: 0,
      timeAgo: 'الآن',
      isFeatured: false,
      isFavorite: false,
      seller: defaultSeller,
      attributes: adData.attributes || [
        { id: 1, icon: '📍', label: 'الموقع', value: adData.city }
      ]
    };

    const updatedAds = [newAd, ...this.adsSignal()];
    this.adsSignal.set(updatedAds);
    localStorage.setItem(ADS_KEY, JSON.stringify(updatedAds));
  }

  toggleFavorite(adId: number): void {
    const updated = this.adsSignal().map(ad => {
      if (ad.id === adId) {
        return { ...ad, isFavorite: !ad.isFavorite };
      }
      return ad;
    });
    this.adsSignal.set(updated);
    localStorage.setItem(ADS_KEY, JSON.stringify(updated));
  }

  addReport(reportData: Omit<Report, 'id' | 'status'>): void {
    const newReport: Report = {
      ...reportData,
      id: Date.now(),
      status: 'جديد'
    };

    const updatedReports = [newReport, ...this.reportsSignal()];
    this.reportsSignal.set(updatedReports);
    localStorage.setItem(REPORTS_KEY, JSON.stringify(updatedReports));
  }
}
