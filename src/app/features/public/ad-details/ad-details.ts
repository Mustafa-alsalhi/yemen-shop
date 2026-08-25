import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { ReportAdModalComponent } from '../../../shared/components/report-ad-modal/report-ad-modal';
import { MockDatabaseService } from '../../../core/services/mock-database.service';

@Component({
  selector: 'app-ad-details',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent, RouterLink, ReportAdModalComponent],
  templateUrl: './ad-details.html',
  styleUrl: './ad-details.css'
})
export class AdDetails implements OnInit {
  isStickyHeader = false;
  activeImageIndex = 0;
  showPhoneNumber = false;
  showFixedHeader = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showFixedHeader = window.scrollY > 300;
  }

  // Global state for current ad
  ad: any;
  seller: any;

  // Modal State
  showReportModal = false;

  // Quick Chat State
  customMessage: string = '';
  isMessageSending = false;
  quickQuestions = [
    'هل السعر قابل للتفاوض؟',
    'متى يمكنني معاينة المنتج؟',
    'هل المنتج لا يزال متاحاً؟'
  ];

  /* ── Lightbox Gallery ── */
  isLightboxOpen = false;

  openLightbox(): void {
    this.isLightboxOpen = true;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeLightbox(): void {
    this.isLightboxOpen = false;
    document.body.style.overflow = '';
  }

  nextImage(): void {
    if (this.activeImageIndex < this.ad.images.length - 1) {
      this.activeImageIndex++;
    } else {
      this.activeImageIndex = 0; // Loop back
    }
  }

  prevImage(): void {
    if (this.activeImageIndex > 0) {
      this.activeImageIndex--;
    } else {
      this.activeImageIndex = this.ad.images.length - 1; // Loop to end
    }
  }

  // Mock Database representing API response — synced with homepage Recent Ads Grid
  mockAdsDB: any = {
    '1': {
      ad: {
        id: 1, title: 'تويوتا كامري 2023 وكالة شبه جديدة', price: 85000, currency: 'ر.ي', negotiable: true,
        city: 'الرياض', category: 'سيارات ومركبات', datePosted: 'منذ ساعتين', views: 2450, likes: 110,
        rating: 4.8, ratingCount: 45,
        images: [
          'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1549317661-bc32c5e5c515?auto=format&fit=crop&w=800&q=80',
        ],
        description: `سيارة تويوتا كامري موديل 2023 وكالة، حالة ممتازة واستخدام شخصي خفيف جداً.
السيارة مجمركة وجميع الصيانات الدورية تمت في الوكالة المعتمدة. الإطارات جديدة والبودي نظيف بدون أي ملاحظات.
البيع لعدم الحاجة. التواصل للجادين فقط ولا مانع من الفحص في أي مركز معتمد.`,
        attributes: [
          { id: 1, icon: '📅', label: 'سنة الصنع', value: '2023' },
          { id: 2, icon: '🛣️', label: 'الكيلومترات', value: '12,000 كم' },
          { id: 3, icon: '⚙️', label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { id: 4, icon: '⛽', label: 'نوع الوقود', value: 'بترول' },
          { id: 5, icon: '🎨', label: 'اللون الخارجي', value: 'أبيض لؤلؤي' }
        ],
        features: ['شاشة لمس', 'كاميرا خلفية', 'نظام ملاحة', 'مثبت سرعة', 'مقاعد جلد'],
        location: 'الرياض، شارع العليا'
      },
      seller: {
        type: 'establishment', name: 'معرض السفير للسيارات',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2021', phone: '770000555', isVerified: true, rating: 4.8, reviewsCount: 124, isFollowing: false, followersCount: 1540
      }
    },
    '2': {
      ad: {
        id: 2, title: 'فيلا فاخرة للإيجار السنوي بحي الملقا', price: 150000, currency: 'ر.ي', negotiable: false,
        city: 'الرياض', category: 'عقارات وأراضي', datePosted: 'منذ 5 ساعات', views: 1820, likes: 90,
        rating: 4.5, ratingCount: 12,
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
        ],
        description: `فيلا فاخرة للإيجار السنوي في حي الملقا الراقي. 3 أدوار تشطيب سوبر لوكس مع حديقة واسعة وموقف سيارات يتسع لـ 3 سيارات.
موقع استراتيجي بالقرب من جميع الخدمات والمرافق العامة والمدارس الدولية.`,
        attributes: [
          { id: 1, icon: '📏', label: 'المساحة', value: '500 متر مربع' },
          { id: 2, icon: '🛏️', label: 'عدد الغرف', value: '8 غرف' },
          { id: 3, icon: '🚿', label: 'عدد الحمامات', value: '5 حمامات' },
          { id: 4, icon: '🏗️', label: 'عمر البناء', value: 'جديد' }
        ],
        features: ['حديقة', 'موقف سيارات', 'خزان أرضي', 'حراسة أمنية', 'مصعد'],
        location: 'الرياض، حي الملقا'
      },
      seller: {
        type: 'establishment', name: 'مكتب الإنجاز العقاري',
        avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2018', phone: '730111222', isVerified: true, rating: 4.9, reviewsCount: 300, isFollowing: false, followersCount: 4200
      }
    },
    '3': {
      ad: {
        id: 3, title: 'آيفون 14 برو ماكس 256 جيجا نظيف', price: 3500, currency: 'ر.ي', negotiable: true,
        city: 'جدة', category: 'أجهزة إلكترونية', datePosted: 'منذ ساعة', views: 980, likes: 67,
        rating: 4.9, ratingCount: 8,
        images: [
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
         ],
        description: `آيفون 14 برو ماكس سعة 256 جيجابايت، لون بنفسجي غامق. الجهاز نظيف جداً بدون أي خدوش.
البطارية 94% وجميع القطع أصلية. يأتي مع الكرتون والشاحن الأصلي وكفر حماية هدية.`,
        attributes: [
          { id: 1, icon: '📱', label: 'الموديل', value: 'iPhone 14 Pro Max' },
          { id: 2, icon: '💾', label: 'السعة', value: '256 GB' },
          { id: 3, icon: '🔋', label: 'صحة البطارية', value: '94%' },
          { id: 4, icon: '🎨', label: 'اللون', value: 'بنفسجي غامق' }
        ],
        features: ['كرتون أصلي', 'شاحن أصلي', 'كفر حماية', 'بدون خدوش'],
        location: 'جدة، حي الروضة'
      },
      seller: {
        type: 'individual', name: 'أحمد عبدالله',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2023', phone: '711999888', isVerified: true, rating: 4.5, reviewsCount: 15, isFollowing: false, followersCount: 45
      }
    },
    '4': {
      ad: {
        id: 4, title: 'طقم كنب زاوية مودرن استخدام نظيف', price: 1800, currency: 'ر.ي', negotiable: true,
        city: 'الدمام', category: 'أثاث ومفروشات', datePosted: 'أمس', views: 890, likes: 65,
        rating: 4.2, ratingCount: 5,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80'
        ],
        description: `طقم كنب زاوية مودرن للبيع، تصميم عصري أنيق مصنوع من خشب زان أصلي وقماش تركي فاخر.
الاستخدام خفيف جداً وشبه جديد. سبب البيع الانتقال لمدينة أخرى. السعر قابل للتفاوض البسيط.`,
        attributes: [
          { id: 1, icon: '🛋️', label: 'النوع', value: 'كنب زاوية مودرن' },
          { id: 2, icon: '🪵', label: 'المادة', value: 'خشب زان + قماش تركي' },
          { id: 3, icon: '🎨', label: 'اللون', value: 'رمادي داكن' },
          { id: 4, icon: '🛡️', label: 'الحالة', value: 'مستعمل - ممتاز' }
        ],
        features: ['وسائد قابلة للغسل', 'مقاوم للبقع', 'إسفنج ضغط عالي', 'ضمان الهيكل'],
        location: 'الدمام، حي الفيصلية'
      },
      seller: {
        type: 'individual', name: 'خالد اليامي',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2024', phone: '772223334', isVerified: false, rating: 4.2, reviewsCount: 3, isFollowing: false, followersCount: 12
      }
    },
    '5': {
      ad: {
        id: 5, title: 'لابتوب ديل XPS 15 للألعاب والتصميم', price: 4500, currency: 'ر.ي', negotiable: true,
        city: 'الرياض', category: 'أجهزة إلكترونية', datePosted: 'أمس', views: 620, likes: 41,
        rating: 4.9, ratingCount: 11,
        images: [
          'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
        ],
        description: `جهاز لابتوب ديل فئة XPS 15 الاحترافية، استخدام مهندس لفترة قصيرة جداً.
مناسب لطلاب الهندسة والمصممين وعشاق الألعاب. الجهاز سريع جداً ومواصفاته خارقة.`,
        attributes: [
          { id: 1, icon: '💻', label: 'المعالج', value: 'Intel Core i7 11th Gen' },
          { id: 2, icon: '💾', label: 'الرام', value: '32 GB' },
          { id: 3, icon: '💽', label: 'التخزين', value: '1TB M.2 SSD' },
          { id: 4, icon: '🎮', label: 'كرت الشاشة', value: 'NVIDIA RTX 3050 Ti 4GB' }
        ],
        features: ['شاشة 4K OLED', 'كيبورد مضيء', 'بصمة إصبع', 'شاحن أصلي'],
        location: 'الرياض، حي العليا'
      },
      seller: {
        type: 'establishment', name: 'شركة النظم الذكية',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2020', phone: '730555666', isVerified: true, rating: 4.9, reviewsCount: 78, isFollowing: false, followersCount: 890
      }
    },
    '6': {
      ad: {
        id: 6, title: 'شقة فاخرة للعوائل قريبة من الخدمات', price: 35000, currency: 'ر.ي', negotiable: false,
        city: 'جدة', category: 'عقارات وأراضي', datePosted: 'منذ 3 ساعات', views: 1340, likes: 55,
        rating: 4.6, ratingCount: 19,
        images: [
          'https://images.unsplash.com/photo-1502672260266-1c1c24240f38?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
        ],
        description: `شقة فاخرة ومجهزة بالكامل للعوائل في موقع استراتيجي قريب من المدارس والأسواق والمستشفيات.
تتكون من 4 غرف وصالة ومطبخ مجهز و3 حمامات. الشقة في الدور الثالث مع مصعد.`,
        attributes: [
          { id: 1, icon: '📏', label: 'المساحة', value: '180 متر مربع' },
          { id: 2, icon: '🛏️', label: 'عدد الغرف', value: '4 غرف' },
          { id: 3, icon: '🚿', label: 'عدد الحمامات', value: '3 حمامات' },
          { id: 4, icon: '🏗️', label: 'الدور', value: 'الثالث' }
        ],
        features: ['مصعد', 'موقف سيارة', 'مطبخ مجهز', 'تكييف مركزي'],
        location: 'جدة، حي الصفا'
      },
      seller: {
        type: 'establishment', name: 'شركة الأفق للعقارات',
        avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2017', phone: '730888999', isVerified: true, rating: 4.7, reviewsCount: 210, isFollowing: false, followersCount: 3100
      }
    },
    '7': {
      ad: {
        id: 7, title: 'كيا سبورتاج 2021 فل كامل', price: 65000, currency: 'ر.ي', negotiable: true,
        city: 'الدمام', category: 'سيارات ومركبات', datePosted: 'منذ يومين', views: 760, likes: 38,
        rating: 4.4, ratingCount: 14,
        images: [
          'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80'
        ],
        description: `كيا سبورتاج موديل 2021 فل كامل، استخدام عائلي نظيف جداً. السيارة لم تتعرض لأي حوادث.
جميع الصيانات في الوكالة ودفتر الصيانة متوفر. البيع لغرض الترقية لموديل أحدث.`,
        attributes: [
          { id: 1, icon: '📅', label: 'سنة الصنع', value: '2021' },
          { id: 2, icon: '🛣️', label: 'الكيلومترات', value: '45,000 كم' },
          { id: 3, icon: '⚙️', label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { id: 4, icon: '⛽', label: 'نوع الوقود', value: 'بترول' },
          { id: 5, icon: '🎨', label: 'اللون', value: 'فضي' }
        ],
        features: ['شاشة لمس', 'كاميرا خلفية', 'حساسات ركن', 'بلوتوث', 'مثبت سرعة'],
        location: 'الدمام، حي الفيحاء'
      },
      seller: {
        type: 'individual', name: 'ياسر محمد',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2022', phone: '777123456', isVerified: true, rating: 4.6, reviewsCount: 22, isFollowing: false, followersCount: 56
      }
    },
    '8': {
      ad: {
        id: 8, title: 'ساعة آبل الإصدار الثامن مستخدمة إسبوع', price: 1200, currency: 'ر.ي', negotiable: true,
        city: 'الرياض', category: 'أجهزة إلكترونية', datePosted: 'منذ 10 دقائق', views: 310, likes: 23,
        rating: 5.0, ratingCount: 3,
        images: [
          'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=800&q=80'
        ],
        description: `ساعة آبل ووتش الإصدار الثامن (Apple Watch Series 8)، مقاس 45 ملم، لون أسود.
مستخدمة أسبوع واحد فقط وبحالة الجديدة تماماً. تأتي مع الكرتون الأصلي والشاحن وسير إضافي.
سبب البيع: تم إهداؤها ولدي ساعة أخرى.`,
        attributes: [
          { id: 1, icon: '⌚', label: 'الموديل', value: 'Apple Watch Series 8' },
          { id: 2, icon: '📐', label: 'المقاس', value: '45 ملم' },
          { id: 3, icon: '🎨', label: 'اللون', value: 'أسود' },
          { id: 4, icon: '🛡️', label: 'الحالة', value: 'شبه جديد' }
        ],
        features: ['كرتون أصلي', 'شاحن أصلي', 'سير إضافي', 'مقاومة للماء'],
        location: 'الرياض، حي النرجس'
      },
      seller: {
        type: 'individual', name: 'سعيد القحطاني',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80',
        joinDate: 'عضو منذ 2024', phone: '771444555', isVerified: false, rating: 4.3, reviewsCount: 5, isFollowing: false, followersCount: 18
      }
    }
  };

  // Related Ads — dynamically generated from mockAdsDB
  relatedAds: any[] = [];
  suggestedAds: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
    private mockDb: MockDatabaseService
  ) {}

  ngOnInit(): void {
    // Listen to Route Params to dynamically fetch real ad data
    this.route.paramMap.subscribe(params => {
      const adId = params.get('id');
      const numericId = Number(adId);

      // FIRST: ALWAYS find the ACTUAL clicked ad from the global backend simulator
      // This guarantees the title and details perfectly match what the user clicked.
      const actualAd = this.mockDb.ads().find((a: any) => a.id === numericId);
      
      if (actualAd) {
        this.ad = {
          id: actualAd.id,
          title: actualAd.title,
          price: actualAd.price,
          currency: 'ر.ي',
          negotiable: actualAd.negotiable,
          city: actualAd.city,
          category: actualAd.category,
          datePosted: actualAd.timeAgo,
          views: actualAd.viewsCount || 50,
          likes: 12,
          rating: 4.5,
          ratingCount: 5,
          images: actualAd.images && actualAd.images.length > 0 ? actualAd.images : [actualAd.image],
          description: actualAd.description,
          // Generate attributes based on category for a rich layout
          attributes: this.generateRichAttributes(actualAd),
          features: ['بائع موثوق', 'منتج مفحوص'],
          location: actualAd.city
        };
        this.seller = actualAd.seller || {
          type: actualAd.publisherType || 'individual', 
          name: actualAd.publisherName || 'مستخدم مجهول',
          avatar: actualAd.image, 
          joinDate: 'عضو جديد', 
          phone: '00000',
          isVerified: true, 
          rating: 4.8, 
          reviewsCount: 12, 
          isFollowing: false, 
          followersCount: 10
        };
      } 
      // SECOND: Fallback ONLY if the ad was not found in the global DB
      else if (adId && this.mockAdsDB[adId]) {
        this.ad = this.mockAdsDB[adId].ad;
        this.seller = this.mockAdsDB[adId].seller;
      } else {
        // Ultimate fallback
        this.ad = this.mockAdsDB['1'].ad;
        this.seller = this.mockAdsDB['1'].seller;
      }
      
      this.activeImageIndex = 0;
      this.showPhoneNumber = false;
      this.generateRelatedAds();
      window.scrollTo(0, 0);
    });
  }

  private generateRichAttributes(ad: any): any[] {
    const cat = ad.category || '';
    if (cat === 'vehicles') {
      return [
        { id: 1, icon: '📅', label: 'سنة الصنع', value: 'حديث' },
        { id: 2, icon: '🛣️', label: 'الكيلومترات', value: 'غير محدد' },
        { id: 3, icon: '⚙️', label: 'ناقل الحركة', value: 'أوتوماتيك' },
        { id: 4, icon: '⛽', label: 'الوقود', value: 'بترول' }
      ];
    } else if (cat === 'real-estate') {
      return [
        { id: 1, icon: '📏', label: 'المساحة', value: 'واسعة' },
        { id: 2, icon: '🛏️', label: 'الغرف', value: 'متعددة' },
        { id: 3, icon: '📍', label: 'الموقع', value: ad.city }
      ];
    } else if (cat === 'mobiles' || cat === 'electronics') {
      return [
        { id: 1, icon: '📱', label: 'الحالة', value: 'نظيف' },
        { id: 2, icon: '🔋', label: 'البطارية', value: 'ممتازة' },
        { id: 3, icon: '🛡️', label: 'الضمان', value: 'متوفر' }
      ];
    }
    return [
      { id: 1, icon: '🏷️', label: 'القسم', value: ad.category || 'عام' },
      { id: 2, icon: '📍', label: 'الموقع', value: ad.city || 'غير محدد' }
    ];
  }

  /** Gets a safe Google Maps embed URL based on the ad's location string */
  getMapUrl(location: string): SafeResourceUrl {
    const query = encodeURIComponent(location);
    const url = `https://maps.google.com/maps?width=100%25&height=600&hl=ar&q=${query}&t=&z=14&ie=UTF8&iwloc=B&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  /** Dynamically pick related & suggested ads from the mock DB */
  private generateRelatedAds(): void {
    const allAds = this.mockDb.ads();
    const currentId = this.ad.id;
    const currentCategory = this.ad.category;

    // Related = same category, exclude current
    this.relatedAds = allAds
      .filter(a => a.id !== currentId && a.category === currentCategory)
      .slice(0, 4)
      .map(a => ({
        id: a.id, title: a.title, price: a.price, image: a.images && a.images.length ? a.images[0] : a.image, city: a.city, timeAgo: a.timeAgo || a.datePosted
      }));

    // Suggested = different category, exclude current
    this.suggestedAds = allAds
      .filter(a => a.id !== currentId && a.category !== currentCategory)
      .slice(0, 4)
      .map(a => ({
         id: a.id, title: a.title, price: a.price, image: a.images && a.images.length ? a.images[0] : a.image, city: a.city, timeAgo: a.timeAgo || a.datePosted
      }));
  }


  setActiveImage(index: number): void {
    this.activeImageIndex = index;
  }

  revealPhone(): void {
    this.showPhoneNumber = true;
  }

  openWhatsApp(): void {
    alert('سيتم فتح الواتساب للمراسلة على الرقم: ' + this.seller.phone);
  }

  directMessage(): void {
    alert('سيتم تحويلك إلى صفحة الدردشة الخاصة مع ' + this.seller.name);
  }

  // --- Quick Chat Methods ---
  selectQuickQuestion(q: string): void {
    this.customMessage = q;
    // User requested: "يتم ارسالها للدردشة الخاصة ... فور التحديد"
    // We will auto-send immediately
    this.sendDirectMessage();
  }

  sendDirectMessage(): void {
    if (!this.customMessage.trim()) return;

    this.isMessageSending = true;
    // Simulate API network request
    setTimeout(() => {
      alert(`تم إرسال رسالتك: "${this.customMessage}" بنجاح إلى ${this.seller.name}! سيتم تحويلك للدردشة.`);
      this.customMessage = '';
      this.isMessageSending = false;
    }, 800);
  }

  addFavorite(): void {
    alert('تمت إضافة الإعلان للمفضلة!');
  }

  shareAd(): void {
    alert('تم نسخ رابط الإعلان للمشاركة!');
  }

  reportAd(): void {
    this.showReportModal = true;
  }

  closeReportModal(): void {
    this.showReportModal = false;
  }

  handleReportSubmitted(event: any): void {
    console.log('Report submitted successfully!', event);
    // Modal will close itself after showing success toast from inside the component,
    // but we listen to closeModal to reset state.
  }

  viewRelatedAd(adId: number): void {
    // Using router navigate to change URL and trigger param subscription update
    this.router.navigate(['/ad-details', adId]);
  }

  toggleFollow(): void {
    this.seller.isFollowing = !this.seller.isFollowing;
    this.seller.followersCount += this.seller.isFollowing ? 1 : -1;
  }

  visitStore(): void {
    alert('جاري الانتقال إلى صفحة المتجر: ' + this.seller.name);
  }
}
