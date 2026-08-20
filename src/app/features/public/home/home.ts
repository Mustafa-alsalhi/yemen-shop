<<<<<<< HEAD
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../core/services/translation.service';
=======
import { Component, OnInit, OnDestroy, inject, effect, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../core/services/translation.service';
import { AuthService } from '../../../core/services/auth.service';
import { LocationService } from '../../../core/services/location.service';
import { MockDatabaseService } from '../../../core/services/mock-database.service';
import { Subscription } from 'rxjs';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

/* ──────────────────────────────────────────────────────────────────────
   Interfaces
   ────────────────────────────────────────────────────────────────────── */
import { Banner } from '../../../core/models/banner.model';
import { Category } from '../../../core/models/category.model';
import { Ad } from '../../../core/models/ad.model';
import { Store } from '../../../core/models/store.model';

/* ──────────────────────────────────────────────────────────────────────
   Component
   ────────────────────────────────────────────────────────────────────── */
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { CategoryBannerComponent } from '../../../shared/components/category-banner/category-banner';
import { HeroSliderComponent } from '../../../shared/components/hero-slider/hero-slider';
import { RecentAdsGridComponent } from '../../../shared/components/recent-ads-grid/recent-ads-grid';
import { SpecialOffersViewerComponent } from '../../../shared/components/special-offers-viewer/special-offers-viewer';
<<<<<<< HEAD
import { LocationService } from '../../../core/services/location.service';
import { LanguageService } from '../../../core/services/language.service';
import { Subscription } from 'rxjs';
=======
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    CategoryBannerComponent,
    HeroSliderComponent,
    RecentAdsGridComponent,
    SpecialOffersViewerComponent,
    TranslatePipe
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
<<<<<<< HEAD
export class Home implements OnInit, OnDestroy {

  /* ── Theme & Language ── */
  get currentLang(): string {
    return this.languageService.currentLang;
  }
  isLocating = false;

=======
export class Home implements OnInit, OnDestroy, AfterViewInit {
  public langService = inject(LanguageService);
  public authService = inject(AuthService);
  public mockDb = inject(MockDatabaseService);

  @ViewChild('trendingTrack') trendingTrack!: ElementRef;
  @ViewChild('mostViewedTrack') mostViewedTrack!: ElementRef;
  private scrollInterval: any;
  private scrollStep = 1;

  /* ── Theme & Language ── */
  isDarkMode = false;
  isLocating = false;

  get currentLang(): string {
    return this.langService.currentLang;
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  /* ── Filter State ── */
  selectedCategory = 'all';

  /* ── Data ── */
  cities: string[] = [];
  categories: Category[] = [];
  allAds: Ad[] = [];
  featuredAds: Ad[] = [];
  recentAds: Ad[] = [];
  trendingAds: Ad[] = [];
  recentlyViewedAds: Ad[] = [];
  vehicleAds: Ad[] = [];
  electronicsAds: Ad[] = [];
  featuredStores: Store[] = [];
  favoriteCount = 0;

  private originalAds: Ad[] = [];
  private originalStores: Store[] = [];
  private locationSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService,
    private languageService: LanguageService
<<<<<<< HEAD
  ) { }
=======
  ) {
    effect(() => {
      this.originalAds = this.mockDb.ads();
      this.originalStores = this.mockDb.stores();
      this.filterByCity(this.locationService.getCity());
    });
  }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

  ngOnInit(): void {
    this.loadMockData();

    this.locationSub = this.locationService.selectedCity$.subscribe(city => {
      this.filterByCity(city);
    });
  }

<<<<<<< HEAD
=======
  ngAfterViewInit(): void {
    // Start auto-scroll slightly after initialization to ensure DOM is ready
    setTimeout(() => this.startAutoScroll(), 1000);
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  ngOnDestroy(): void {
    if (this.locationSub) {
      this.locationSub.unsubscribe();
    }
<<<<<<< HEAD
=======
    this.stopAutoScroll();
  }

  /* ══════════════════════════════════════════════════════════════════════
     AUTO SCROLL (TRENDING)
     ══════════════════════════════════════════════════════════════════════ */
  startAutoScroll(): void {
    if (this.scrollInterval) return;
    
    // Smooth carousel transition every 4.5 seconds like real enterprise platforms
    this.scrollInterval = setInterval(() => {
      const tracks = [this.trendingTrack, this.mostViewedTrack].filter(Boolean);
      if (tracks.length === 0) return;
      
      const isRtl = this.langService.isRtl();
      
      tracks.forEach(track => {
        const el = track.nativeElement;
        if (!el) return;
        
        // Determine jump size: Professional 'Page Panning' effect (like Amazon/Noon)
        const firstCard = el.querySelector('.mini-card');
        const cardWidth = firstCard ? (firstCard.clientWidth + 24) : 300; 
        const visibleCardsCount = Math.floor(el.clientWidth / cardWidth) || 1;
        const jumpAmount = cardWidth * visibleCardsCount;
        
        // We must scroll leftwards (-amount) to reveal hidden RTL content
        let direction = isRtl ? -jumpAmount : jumpAmount;
        
        el.scrollBy({ left: direction, behavior: 'smooth' });

        // If reached the end of the scroll width (with a small margin of error)
        if (Math.abs(el.scrollLeft) >= (el.scrollWidth - el.clientWidth - 20)) {
          // Softly rewind to the beginning without stopping the main interval
          setTimeout(() => {
            el.scrollTo({ left: 0, behavior: 'smooth' });
          }, 1500);
        }
      });
    }, 4500); // 4.5 seconds gives enough time to read cards before panning
  }

  stopAutoScroll(): void {
    if (this.scrollInterval) {
      clearInterval(this.scrollInterval);
      this.scrollInterval = null;
    }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  /* ══════════════════════════════════════════════════════════════════════
     LOCATION FILTERING
     ══════════════════════════════════════════════════════════════════════ */
  private filterByCity(city: string) {
    let filteredAds = this.originalAds;
    let filteredStores = this.originalStores;

    if (city !== 'all') {
      filteredAds = this.originalAds.filter(ad => ad.city === city);
<<<<<<< HEAD
      filteredStores = this.originalStores; // Assuming stores optionally have cities or just leaving stores global
    }

    this.featuredAds = filteredAds.filter(a => a.isFeatured).slice(0, 4);
    this.recentAds = filteredAds.filter(a => !a.isFeatured).slice(0, 8);
    this.trendingAds = filteredAds.filter(a => a.viewsCount > 1000).slice(0, 6);
    this.vehicleAds = filteredAds.filter(a => a.category === 'vehicles').slice(0, 6);
    this.electronicsAds = filteredAds.filter(a => a.category === 'electronics').slice(0, 6);
    this.recentlyViewedAds = filteredAds.slice(0, 5).reverse();
=======
    }

    this.featuredAds = filteredAds.filter(a => a.isFeatured).slice(0, 12);
    this.recentAds = filteredAds.filter(a => !a.isFeatured).slice(0, 12);
    this.trendingAds = [...filteredAds].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 12);
    this.vehicleAds = filteredAds.filter(a => a.category === 'vehicles').slice(0, 12);
    this.electronicsAds = filteredAds.filter(a => a.category === 'electronics').slice(0, 12);
    this.recentlyViewedAds = filteredAds.slice(0, 12).reverse();
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    this.featuredStores = filteredStores;
  }

  /* ══════════════════════════════════════════════════════════════════════
     HEADER ACTIONS
     ══════════════════════════════════════════════════════════════════════ */
  toggleLanguage(): void {
<<<<<<< HEAD
    this.languageService.toggleLanguage();
=======
    this.langService.toggleLanguage();
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  /* ══════════════════════════════════════════════════════════════════════
      MOCK DATA
      ══════════════════════════════════════════════════════════════════════ */
  private loadMockData(): void {
<<<<<<< HEAD

=======
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    /* ── Cities ── */
    this.cities = [
      'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
      'حضرموت', 'ذمار', 'عمران', 'مأرب', 'صعدة',
      'المحويت', 'حجة', 'البيضاء', 'شبوة', 'لحج',
    ];

    /* ── Categories ── */
    this.categories = [
      { id: 'vehicles', name: 'سيارات ومركبات', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&fit=crop', count: 1240 },
      { id: 'real-estate', name: 'عقارات وأراضي', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&fit=crop', count: 870 },
      { id: 'electronics', name: 'أجهزة إلكترونية', image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&fit=crop', count: 2150 },
      { id: 'furniture', name: 'أثاث ومفروشات', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&fit=crop', count: 540 },
      { id: 'jobs', name: 'وظائف وتوظيف', image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&fit=crop', count: 310 },
      { id: 'services', name: 'خدمات عامة', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&fit=crop', count: 420 },
      { id: 'fashion', name: 'أزياء وملابس', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&fit=crop', count: 680 },
      { id: 'animals', name: 'حيوانات ومواشي', image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=400&fit=crop', count: 190 },
      { id: 'food', name: 'أغذية ومطاعم', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&fit=crop', count: 340 },
    ];

<<<<<<< HEAD
    /* ── Stores ── */
    this.originalStores = [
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

    /* ── Ads (مميزة + عادية) ── */
    this.originalAds = [
      /* ─── Featured / VIP ─── */
      {
        id: 1, title: 'تويوتا لاندكروزر 2023 فل كامل - مجمرك',
        description: 'سيارة نظيفة جداً فحص كامل وارد أمريكي', price: 28500000, negotiable: true,
        city: 'صنعاء', category: 'vehicles', publisherName: 'معرض الأفق للسيارات',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ ساعتين', viewsCount: 1540, isFeatured: true, isFavorite: false
      },
      {
        id: 2, title: 'فيلا راقية للبيع في حي الصافية',
        description: 'فيلا 3 أدوار تشطيب سوبر لوكس مع حديقة وموقف سيارات', price: 150000000, negotiable: false,
        city: 'صنعاء', category: 'real-estate', publisherName: 'مؤسسة إعمار العقارية',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 5 ساعات', viewsCount: 1820, isFeatured: true, isFavorite: false
      },
      {
        id: 3, title: 'آيفون 15 برو ماكس 256 جيجا - جديد مسكر',
        description: 'جهاز أصلي مع ضمان سنة من المتجر', price: 850000, negotiable: true,
        city: 'عدن', category: 'electronics', publisherName: 'مركز التقنية الحديثة',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ ساعة', viewsCount: 3100, isFeatured: true, isFavorite: false
      },
      {
        id: 4, title: 'هيونداي أكسنت 2022 أوتوماتيك نظيفة',
        description: 'سيارة نظيفة جداً ماشية 35 ألف كيلو', price: 8500000, negotiable: true,
        city: 'تعز', category: 'vehicles', publisherName: 'معرض اليمن السعيد',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1589149098525-e22194bd139e?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 6 ساعات', viewsCount: 890, isFeatured: true, isFavorite: false
      },

      /* ─── Recent / Regular ─── */
      {
        id: 4, title: 'طقم جلوس فاخر 7 مقاعد',
        description: 'خشب زان أصلي، قماش تركي، استخدام نظيف جداً', price: 180000, negotiable: true,
        city: 'إب', category: 'furniture', publisherName: 'أحمد سعيد',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'أمس', viewsCount: 890, isFeatured: true, isFavorite: true
      },
      {
        id: 3, title: 'لابتوب ديل XPS 15 للألعاب والتصميم',
        description: 'كور i7 الجيل الحادي عشر، رام 32، كرت شاشة 4 جيجا', price: 450000, negotiable: true,
        city: 'عدن', category: 'electronics', publisherName: 'محمد عبدالله',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ ساعتين', viewsCount: 310, isFeatured: false, isFavorite: false
      },
      {
        id: 7, title: 'طقم كنب جديد تفصيل فاخر 7 مقاعد',
        description: 'خشب زان درجة أولى قماش إيطالي', price: 450000, negotiable: true,
        city: 'صنعاء', category: 'furniture', publisherName: 'ورشة الإبداع للأثاث',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 4 ساعات', viewsCount: 220, isFeatured: false, isFavorite: false
      },
      {
        id: 8, title: 'كيا سبورتاج 2021 دفع رباعي بانوراما',
        description: 'فل كامل شاشة ملاحة كاميرا خلفية', price: 12000000, negotiable: false,
        city: 'عدن', category: 'vehicles', publisherName: 'ياسر العمري',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 7 ساعات', viewsCount: 670, isFeatured: false, isFavorite: false
      },
      {
        id: 9, title: 'أرض سكنية 500 لبنة - مذبح صنعاء',
        description: 'أرض مسورة وجاهزة للبناء موقع ممتاز', price: 35000000, negotiable: true,
        city: 'صنعاء', category: 'real-estate', publisherName: 'مكتب الثقة العقاري',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'أمس', viewsCount: 430, isFeatured: false, isFavorite: false
      },
      {
        id: 10, title: 'سامسونج جالكسي S24 الترا 512 جيجا',
        description: 'جديد مع كامل ملحقاته الأصلية وكفالة', price: 720000, negotiable: false,
        city: 'تعز', category: 'electronics', publisherName: 'منصور القاضي',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 3 ساعات', viewsCount: 150, isFeatured: false, isFavorite: false
      },
      {
        id: 5, title: 'مطلوب مهندس مدني متفرغ',
        description: 'مطلوب مهندس بخبرة 5 سنوات للعمل في شركة مقاولات رائدة', price: 0, negotiable: false,
        city: 'صنعاء', category: 'jobs', publisherName: 'شركة الإعمار',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ يومين', viewsCount: 1150, isFeatured: false, isFavorite: false
      },
      {
        id: 12, title: 'ثوب يمني فاخر مطرز يدوياً',
        description: 'تصميم تراثي أصيل أجود الأقمشة', price: 85000, negotiable: true,
        city: 'صنعاء', category: 'fashion', publisherName: 'متجر الأصالة اليمنية',
        publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 8 ساعات', viewsCount: 340, isFeatured: false, isFavorite: false
      },
      {
        id: 13, title: 'خروف بلدي سمين - جاهز للذبح',
        description: 'عمره سنة ونصف تغذية طبيعية', price: 120000, negotiable: true,
        city: 'ذمار', category: 'animals', publisherName: 'عبدالله الشرفي',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1484557985045-edf85e08da73?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 3 ساعات', viewsCount: 180, isFeatured: false, isFavorite: false
      },
      {
        id: 14, title: 'فني صيانة تكييفات ومبردات مركزية',
        description: 'خبرة 10 سنوات جميع الأنواع تركيب وصيانة', price: 0, negotiable: false,
        city: 'عدن', category: 'services', publisherName: 'هشام عبدالوهاب',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a268e?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 5 ساعات', viewsCount: 320, isFeatured: false, isFavorite: false
      },
      {
        id: 6, title: 'دراجة نارية سوزوكي 2021',
        description: 'مكينة نظيفة وسحبية ممتازة، مسجلة ومرقمة', price: 350000, negotiable: true,
        city: 'الحديدة', category: 'vehicles', publisherName: 'علي كمال',
        publisherType: 'individual', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 5 ساعات', viewsCount: 520, isFeatured: false, isFavorite: false
      },
      {
        id: 16, title: 'غسالة أوتوماتيك سامسونج 8 كيلو جديدة',
        description: 'موديل 2024 ضمان المصنع سنتين', price: 195000, negotiable: false,
        city: 'صنعاء', category: 'electronics', publisherName: 'معرض بيت الكهربائيات',
        publisherType: 'establishment', image: 'https://placehold.co/400x260/6366F1/FFF?text=Samsung+Washer+8KG',
        timeAgo: 'منذ 10 ساعات', viewsCount: 150, isFeatured: false, isFavorite: false
      },
    ];

    // Assign horizontal groups
    this.featuredAds = this.allAds.filter(a => a.isFeatured);
    this.recentAds = this.allAds.slice(0, 12);

    // Simulate trending
    this.trendingAds = [...this.allAds].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 6);
    // Simulate recently viewed
    this.recentlyViewedAds = [...this.allAds].slice(2, 8);
    // Extract Vehicles
    this.vehicleAds = this.allAds.filter(a => a.category === 'vehicles').slice(0, 8);
    // Extract Electronics
    this.electronicsAds = this.allAds.filter(a => a.category === 'electronics').slice(0, 8);
=======
    this.originalAds = this.mockDb.ads();
    this.originalStores = this.mockDb.stores();
    this.filterByCity(this.locationService.getCity());
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  /* ══════════════════════════════════════════════════════════════════════
     FILTERING & GEOLOCATION
     ══════════════════════════════════════════════════════════════════════ */
  findNearbyAds(): void {
    if (navigator.geolocation) {
      this.isLocating = true;
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.isLocating = false;
<<<<<<< HEAD
          // In a real app we'd reverse-geocode coords to city
          // Here we mock finding "صنعاء" (Sana'a)
          this.locationService.setCity('صنعاء');
          // Optionally still send coords to the search page:
          // this.router.navigate(['/category', 'all'], { queryParams: { nearby: 'true', lat, lng } });
=======
          this.locationService.setCity('صنعاء');
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
        },
        (error) => {
          this.isLocating = false;
          alert('تعذر تحديد موقعك. يرجى التأكد من تشغيل خدمة الموقع (GPS/Location) في جهازك.');
        }
      );
    } else {
      alert('المتصفح الخاص بك لا يدعم تحديد الموقع');
    }
  }

  selectCategory(catId: string): void {
    this.router.navigate(['/category', catId]);
  }

  /* ══════════════════════════════════════════════════════════════════════
     AD ACTIONS
     ══════════════════════════════════════════════════════════════════════ */
  toggleFavorite(ad: Ad, event: Event): void {
    event.stopPropagation();
<<<<<<< HEAD
    ad.isFavorite = !ad.isFavorite;
    this.favoriteCount += ad.isFavorite ? 1 : -1;
=======
    this.mockDb.toggleFavorite(ad.id);
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  openAdDetails(ad: Ad): void {
    this.router.navigate(['/ad-details', ad.id]);
  }

  navigateToAddAd(): void {
<<<<<<< HEAD
    this.router.navigate(['/add-ad']);
=======
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/add-ad' } });
    } else {
      this.router.navigate(['/add-ad']);
    }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }

  /* ── Helpers ── */
  getCategoryName(catId: string): string {
    return this.categories.find(c => c.id === catId)?.name ?? catId;
  }

  formatPrice(price: number): string {
    if (price === 0) return 'اتصل بالمعلن';
    return price.toLocaleString('ar-YE');
  }

  get totalAdsCount(): number {
    return this.featuredAds.length + this.recentAds.length;
  }
}
