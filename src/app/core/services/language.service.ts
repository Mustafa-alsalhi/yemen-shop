import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  // Global language state
  currentLang = signal<string>(localStorage.getItem('yemen_shop_lang') || 'ar');
  isRtl = computed(() => this.currentLang() === 'ar');

  // Translation Dictionary
  private readonly dictionary: { [lang: string]: { [key: string]: any } } = {
    ar: {
      header: {
        brandName: 'اليمن شوب',
        brandSlogan: 'منصة الإعلانات والمنشآت',
        allCities: 'كل المدن',
        searchPlaceholder: 'ابحث عن سيارة، عقار، هاتف...',
        searchBtn: 'بحث',
        lightMode: 'الوضع النهاري',
        darkMode: 'الوضع الليلي',
        langTitle: 'تغيير اللغة',
        notifications: 'الإشعارات',
        favorites: 'المفضلة',
        messages: 'الرسائل',
        addAd: 'أضف إعلانك',
        noChats: 'لا توجد محادثات حالياً',
        noChatsDesc: 'سيتم تفعيل قسم الدردشة المباشرة قريباً.',
        noNotifs: 'لا توجد إشعارات جديدة',
        noNotifsDesc: 'سيتم تنبيهك فور وجود إشعارات جديدة.',
        ok: 'حسناً، فهمت',
        editProfile: 'تعديل الملف الشخصي',
        avatarHint: 'JPG, PNG أو WEBP (أقصى حجم 2MB)',
        fullName: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        phone: 'رقم الهاتف',
        city: 'المدينة',
        cancel: 'إلغاء',
        save: 'حفظ التغييرات'
      },
      home: {
        exploreNearby: 'استكشف الإعلانات الأقرب إليك',
        locating: 'جاري تحديد موقعك...',
        popularStores: 'أشهر المتاجر',
        trustedStores: 'أفضل المتاجر الموثوقة 🛒',
        viewAll: 'عرض الكل ❮',
        visitStore: 'زيارة المتجر',
        followers: 'متابع',
        featuredVipAds: 'إعلانات مميزة - VIP',
        vipPackages: '⭐ باقات التميز',
        vipRibbon: 'إعلان مميز ⭐',
        negotiable: 'قابل للتفاوض',
        establishment: '🏢 منشأة',
        individual: '👤 فرد',
        trendingNow: 'الرائجة الآن 🔥',
        lastViewed: 'آخر الإعلانات المشاهدة',
        vehicles: 'سيارات ومركبات',
        electronics: 'موبايل، تابلت، وأجهزة إلكترونية',
        floatingAddAd: 'أضف إعلان'
      },
      vehiclesSub: {
        sales: 'سيارات للبيع',
        rent: 'سيارات للإيجار',
        motorcycles: 'دراجات نارية',
        parts: 'قطع غيار',
        trucks: 'شاحنات ومعدات ثقيلة'
      },
      electronicsSub: {
        mobile: 'موبايلات الذكية',
        tablet: 'تابلت وأجهزة لوحية',
        laptop: 'لابتوبات وكمبيوتر',
        accessories: 'اكسسوارات إلكترونية',
        smartwatches: 'ساعات ذكية'
      }
    },
    en: {
      header: {
        brandName: 'Yemen Shop',
        brandSlogan: 'Ads & Businesses Platform',
        allCities: 'All Cities',
        searchPlaceholder: 'Search for car, property, phone...',
        searchBtn: 'Search',
        lightMode: 'Light Mode',
        darkMode: 'Dark Mode',
        langTitle: 'Change Language',
        notifications: 'Notifications',
        favorites: 'Favorites',
        messages: 'Messages',
        addAd: 'Add Ad',
        noChats: 'No chats currently',
        noChatsDesc: 'Live chat section will be enabled soon.',
        noNotifs: 'No new notifications',
        noNotifsDesc: 'You will be notified as soon as there are updates.',
        ok: 'OK, I got it',
        editProfile: 'Edit Profile',
        avatarHint: 'JPG, PNG or WEBP (Max size 2MB)',
        fullName: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        city: 'City',
        cancel: 'Cancel',
        save: 'Save Changes'
      },
      home: {
        exploreNearby: 'Explore ads nearest to you',
        locating: 'Determining your location...',
        popularStores: 'Popular Stores',
        trustedStores: 'Best Verified Stores 🛒',
        viewAll: 'View All ❮',
        visitStore: 'Visit Store',
        followers: 'followers',
        featuredVipAds: 'Featured VIP Ads',
        vipPackages: '⭐ Premium Packages',
        vipRibbon: 'Featured ⭐',
        negotiable: 'Negotiable',
        establishment: '🏢 Company',
        individual: '👤 Person',
        trendingNow: 'Trending Now 🔥',
        lastViewed: 'Recently Viewed',
        vehicles: 'Cars & Vehicles',
        electronics: 'Mobiles, Tablets & Electronics',
        floatingAddAd: 'Add Ad'
      },
      vehiclesSub: {
        sales: 'Cars for Sale',
        rent: 'Cars for Rent',
        motorcycles: 'Motorcycles',
        parts: 'Spare Parts',
        trucks: 'Trucks & Heavy Equipments'
      },
      electronicsSub: {
        mobile: 'Smartphones',
        tablet: 'Tablets',
        laptop: 'Laptops & Computers',
        accessories: 'Electronics Accessories',
        smartwatches: 'Smart Watches'
      }
    }
  };

  constructor() {
    // Sync direction and local storage on lang signal change
    effect(() => {
      const lang = this.currentLang();
      localStorage.setItem('yemen_shop_lang', lang);
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    });
  }

  toggleLanguage(): void {
    this.currentLang.set(this.currentLang() === 'ar' ? 'en' : 'ar');
  }

  translate(key: string): string {
    const lang = this.currentLang();
    const keys = key.split('.');
    let result: any = this.dictionary[lang];

    for (const k of keys) {
      if (result && result[k] !== undefined) {
        result = result[k];
      } else {
        return key; // Fallback to key if not found
      }
    }

    return result;
  }
}
