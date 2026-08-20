<<<<<<< HEAD
import { Component, EventEmitter, Input, Output } from '@angular/core';
=======
import { Component, EventEmitter, Input, Output, HostListener, inject } from '@angular/core';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LocationService } from '../../../core/services/location.service';
import { ThemeService } from '../../../core/services/theme.service';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../core/services/translation.service';
<<<<<<< HEAD
=======
import { AuthService } from '../../../core/services/auth.service';
import { MockDatabaseService } from '../../../core/services/mock-database.service';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

interface TopCategory {
  id: string;
  name: string;
  icon: string;
<<<<<<< HEAD
  subcategories: {id: string, name: string}[];
=======
  subcategories: { id: string, name: string }[];
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './header.html',
<<<<<<< HEAD
  styleUrl: './header.css'
})
export class HeaderComponent {
=======
  styleUrl: './header.css',
  host: {
    '[class.scrolled]': 'isScrolled'
  }
})
export class HeaderComponent {
  private mockDb = inject(MockDatabaseService);

  constructor(
    private router: Router,
    private locationService: LocationService,
    private themeService: ThemeService,
    private languageService: LanguageService,
    public authService: AuthService
  ) {}

  isScrolled = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  get liveSearchResults() {
    if (!this.searchQuery || this.searchQuery.trim().length < 2) return [];
    const q = this.searchQuery.toLowerCase();
    return this.mockDb.ads().filter(ad => ad.title.toLowerCase().includes(q) || ad.city.toLowerCase().includes(q)).slice(0, 5);
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  get currentUser() {
    return this.authService.currentUser();
  }


>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  /* ── Theme & Language ── */
  get currentLang(): string {
    return this.languageService.currentLang;
  }
<<<<<<< HEAD
  
=======

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  get isDarkMode(): boolean {
    return this.themeService.isDarkMode;
  }

  /* ── User Profile ── */
  userProfile = {
<<<<<<< HEAD
    name: 'مستخدم 1',
    email: 'user@yemenshop.com',
    phone: '770000000',
    city: 'صنعاء',
=======
    name: ' مصطفى الصالحي',
    email: 'user@yemenshop.com',
    phone: '776780551',
    city: 'تعز',
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    avatar: 'https://ui-avatars.com/api/?name=User&background=0F766E&color=fff&size=80'
  };
  isProfileEditOpen = false;

  /* ── Notice Modal ── */
  activeNotice: string | null = null;

  /* ── Search & Filters ── */
  searchQuery = '';
  selectedCity = 'all';
  cities: string[] = [
    'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
    'حضرموت', 'ذمار', 'عمران', 'مأرب', 'صعدة',
    'المحويت', 'حجة', 'البيضاء', 'شبوة', 'لحج',
  ];
  citySearchQuery = '';
  get filteredCities(): string[] {
    return this.cities.filter(c => c.includes(this.citySearchQuery));
  }
<<<<<<< HEAD
  
  favoriteCount = 0;

  activeCategory: TopCategory | null = null;
  mainCategories: TopCategory[] = [
    { id: '1', name: 'سيارات ومركبات', icon: 'directions_car', subcategories: [ {id: '11', name: 'سيارات للبيع'}, {id: '12', name: 'سيارات للإيجار'}, {id: '13', name: 'دراجات نارية'}, {id: '14', name: 'قطع غيار واكسسوارات'} ] },
    { id: '2', name: 'عقارات', icon: 'real_estate_agent', subcategories: [ {id: '21', name: 'شقق للإيجار'}, {id: '22', name: 'شقق للبيع'}, {id: '23', name: 'أراضي ومزارع'}, {id: '24', name: 'محلات ومكاتب'} ] },
    { id: '3', name: 'موبايلات وتابلت', icon: 'smartphone', subcategories: [ {id: '31', name: 'آبل - آيفون'}, {id: '32', name: 'سامسونج'}, {id: '33', name: 'شاومي/هواوي'}, {id: '34', name: 'ساعات ذكية'} ] },
    { id: '4', name: 'الكترونيات وأجهزة', icon: 'computer', subcategories: [ {id: '41', name: 'لابتوب وكمبيوتر'}, {id: '42', name: 'شاشات وبروجكتور'}, {id: '43', name: 'أجهزة منزلية'}, {id: '44', name: 'أجهزة ألعاب'} ] },
    { id: '5', name: 'وظائف وأعمال', icon: 'work', subcategories: [ {id: '51', name: 'وظائف شاغرة'}, {id: '52', name: 'باحثين عن عمل'}, {id: '53', name: 'معدات مهنية'}, {id: '54', name: 'خدمات أعمال'} ] }
=======
  activeDropdown: 'notifications' | 'favorites' | 'profile' | null = null;

  notifications = [
    { id: 1, title: 'رسالة جديدة', body: 'لديك رسالة جديدة من البائع.', time: 'منذ 5 دقائق', isRead: false, icon: 'chat' },
    { id: 2, title: 'تحديث حالة الطلب', body: 'تم شحن طلبك بنجاح!', time: 'منذ ساعتين', isRead: false, icon: 'local_shipping' },
    { id: 3, title: 'عروض جديدة', body: 'خصم 50% على الأجهزة الكهربائية.', time: 'أمس', isRead: true, icon: 'local_offer' }
  ];

  get favorites() {
    return this.mockDb.ads()
      .filter((ad: any) => ad.isFavorite)
      .map((ad: any) => ({
        id: ad.id,
        title: ad.title,
        price: ad.price === 0 ? 'غير محدد' : new Intl.NumberFormat('ar-YE').format(ad.price) + ' ر.ي',
        img: ad.image
      }));
  }

  get favoriteCount(): number {
    return this.favorites.length;
  }

  toggleFavorite(id: number, event: Event): void {
    event.stopPropagation();
    this.mockDb.toggleFavorite(id);
  }

  get unreadNotifications() {
    return this.notifications.filter(n => !n.isRead).length;
  }

  toggleDropdown(type: 'notifications' | 'favorites' | 'profile') {
    if (this.activeDropdown === type) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = type;
      if (type === 'notifications') {
        this.notifications.forEach(n => n.isRead = true);
      }
    }
  }

  closeDropdown() {
    this.activeDropdown = null;
  }

  activeCategory: TopCategory | null = null;
  mainCategories: TopCategory[] = [
    { id: 'vehicles', name: 'سيارات ومركبات', icon: 'directions_car', subcategories: [{ id: '11', name: 'سيارات للبيع' }, { id: '12', name: 'سيارات للإيجار' }, { id: '13', name: 'دراجات نارية' }, { id: '14', name: 'قطع غيار واكسسوارات' }] },
    { id: 'real-estate', name: 'عقارات', icon: 'real_estate_agent', subcategories: [{ id: '21', name: 'شقق للإيجار' }, { id: '22', name: 'شقق للبيع' }, { id: '23', name: 'أراضي ومزارع' }, { id: '24', name: 'محلات ومكاتب' }] },
    { id: 'mobiles', name: 'موبايلات وتابلت', icon: 'smartphone', subcategories: [{ id: '31', name: 'آبل - آيفون' }, { id: '32', name: 'سامسونج' }, { id: '33', name: 'شاومي/هواوي' }, { id: '34', name: 'ساعات ذكية' }] },
    { id: 'electronics', name: 'الكترونيات وأجهزة', icon: 'computer', subcategories: [{ id: '41', name: 'لابتوب وكمبيوتر' }, { id: '42', name: 'شاشات وبروجكتور' }, { id: '43', name: 'أجهزة منزلية' }, { id: '44', name: 'أجهزة ألعاب' }] },
    { id: 'jobs', name: 'وظائف وأعمال', icon: 'work', subcategories: [{ id: '51', name: 'وظائف شاغرة' }, { id: '52', name: 'باحثين عن عمل' }, { id: '53', name: 'معدات مهنية' }, { id: '54', name: 'خدمات أعمال' }] }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  ];

  hoverCategory(cat: TopCategory) {
    this.activeCategory = cat;
  }
  resetHover() {
    this.activeCategory = null;
  }

  selectCity(city: string) {
    this.selectedCity = city;
    this.locationService.setCity(city);
    this.citySearchQuery = '';
    // close dropdown practically handled by css hover in this demo
  }

<<<<<<< HEAD
  constructor(
    private router: Router,
    private locationService: LocationService,
    private themeService: ThemeService,
    private languageService: LanguageService
  ) {}

=======
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  onSearch(): void {
    if (this.selectedCity !== 'all') {
      this.locationService.setCity(this.selectedCity);
    } else {
      this.locationService.setCity('all');
    }
    console.log('Searching for:', this.searchQuery, 'in', this.selectedCity);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

<<<<<<< HEAD
  /* ── Profile Actions ── */
  openProfileEdit(): void {
    this.isProfileEditOpen = true;
  }
  
  closeProfileEdit(): void {
    this.isProfileEditOpen = false;
=======
  /* ──────── Profile Settings / Submenus ─────── */
  isAdsMenuOpen = false;
  isAccountMenuOpen = false;
  isMobileMenuOpen = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  toggleProfileSubmenu(menu: 'ads' | 'account', event: Event) {
    event.stopPropagation();
    if (menu === 'ads') {
      this.isAdsMenuOpen = !this.isAdsMenuOpen;
    } else if (menu === 'account') {
      this.isAccountMenuOpen = !this.isAccountMenuOpen;
    }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.userProfile.avatar = e.target.result;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  saveProfile(): void {
    this.isProfileEditOpen = false;
    alert('✅ تم تحديث بيانات الملف الشخصي بنجاح!');
  }

  showNotice(type: string): void {
    this.activeNotice = type;
  }



  navigateToAddAd(): void {
<<<<<<< HEAD
    this.router.navigate(['/add-ad']);
=======
    if (!this.isAuthenticated) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/add-ad' } });
    } else {
      this.router.navigate(['/add-ad']);
    }
  }

  logout(): void {
    this.closeDropdown();
    this.authService.logout();
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }
}
