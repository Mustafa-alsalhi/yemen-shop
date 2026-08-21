import { Component, OnInit, OnDestroy, inject, effect, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../core/services/translation.service';
import { AuthService } from '../../../core/services/auth.service';
import { LocationService } from '../../../core/services/location.service';
import { MockDatabaseService } from '../../../core/services/mock-database.service';
import { ThemeService } from '../../../core/services/theme.service';
import { ToastService } from '../../../core/services/toast.service';
import { Subscription } from 'rxjs';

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
import { CategoryBannerComponent } from '../../../shared/components/category-banner/category-banner';
import { HeroSliderComponent } from '../../../shared/components/hero-slider/hero-slider';
import { RecentAdsGridComponent } from '../../../shared/components/recent-ads-grid/recent-ads-grid';
import { SpecialOffersViewerComponent } from '../../../shared/components/special-offers-viewer/special-offers-viewer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HeaderComponent,
    CategoryBannerComponent,
    HeroSliderComponent,
    RecentAdsGridComponent,
    SpecialOffersViewerComponent,
    TranslatePipe
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy, AfterViewInit {
  public langService = inject(LanguageService);
  public authService = inject(AuthService);
  public mockDb = inject(MockDatabaseService);
  public themeService = inject(ThemeService);
  public toastService = inject(ToastService);

  @ViewChild('trendingTrack') trendingTrack!: ElementRef;
  @ViewChild('mostViewedTrack') mostViewedTrack!: ElementRef;
  private scrollInterval: any;
  private scrollStep = 1;

  /* ── Theme & Language ── */
  get isDarkMode(): boolean {
    return this.themeService.isDarkMode;
  }
  isLocating = false;

  get currentLang(): string {
    return this.langService.currentLang;
  }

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
  ) {
    effect(() => {
      this.originalAds = this.mockDb.ads();
      this.originalStores = this.mockDb.stores();
      this.filterByCity(this.locationService.getCity());
    });
  }

  ngOnInit(): void {
    this.loadMockData();

    this.locationSub = this.locationService.selectedCity$.subscribe(city => {
      this.filterByCity(city);
    });
  }

  ngAfterViewInit(): void {
    // Start auto-scroll slightly after initialization to ensure DOM is ready
    setTimeout(() => this.startAutoScroll(), 1000);
  }

  ngOnDestroy(): void {
    if (this.locationSub) {
      this.locationSub.unsubscribe();
    }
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
  }

  /* ══════════════════════════════════════════════════════════════════════
     LOCATION FILTERING
     ══════════════════════════════════════════════════════════════════════ */
  private filterByCity(city: string) {
    let filteredAds = this.originalAds;
    let filteredStores = this.originalStores;

    if (city !== 'all') {
      filteredAds = this.originalAds.filter(ad => ad.city === city);
    }

    this.featuredAds = filteredAds.filter(a => a.isFeatured).slice(0, 12);
    this.recentAds = filteredAds.filter(a => !a.isFeatured).slice(0, 12);
    this.trendingAds = [...filteredAds].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 12);
    this.vehicleAds = filteredAds.filter(a => a.category === 'vehicles').slice(0, 12);
    this.electronicsAds = filteredAds.filter(a => a.category === 'electronics').slice(0, 12);
    this.recentlyViewedAds = filteredAds.slice(0, 12).reverse();
    this.featuredStores = filteredStores;
  }

  /* ══════════════════════════════════════════════════════════════════════
     HEADER ACTIONS
     ══════════════════════════════════════════════════════════════════════ */
  toggleLanguage(): void {
    this.langService.toggleLanguage();
  }

  /* ══════════════════════════════════════════════════════════════════════
      MOCK DATA
      ══════════════════════════════════════════════════════════════════════ */
  private loadMockData(): void {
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

    this.originalAds = this.mockDb.ads();
    this.originalStores = this.mockDb.stores();
    this.filterByCity(this.locationService.getCity());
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
          this.locationService.setCity('صنعاء');
        },
        (error) => {
          this.isLocating = false;
          this.toastService.error('تعذر تحديد موقعك. يرجى التأكد من تشغيل خدمة الموقع (GPS/Location) في جهازك.');
        }
      );
    } else {
      this.toastService.warning('المتصفح الخاص بك لا يدعم تحديد الموقع');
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
    this.mockDb.toggleFavorite(ad.id);
  }

  openAdDetails(ad: Ad): void {
    this.router.navigate(['/ad-details', ad.id]);
  }

  navigateToAddAd(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/add-ad' } });
    } else {
      this.router.navigate(['/add-ad']);
    }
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
