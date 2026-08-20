import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { LanguageService } from './language.service';

const ARABIC_DICT: Record<string, string> = {
  'app.name': 'اليمن شوب',
  'app.slogan': 'منصة الإعلانات والمنشآت',
  'header.search_placeholder': 'ابحث عن سيارة، عقار، هاتف...',
  'header.search_btn': 'بحث',
  'header.all_cities': 'كل المدن',
  'header.add_ad': 'أضف إعلانك',
  'home.recent_ads': 'أحدث الإعلانات',
<<<<<<< HEAD
=======
  'home.most_viewed_ads': 'أكثر الإعلانات مشاهدة',
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  'home.special_offers': 'العروض المميزة',
  'home.explore_categories': 'تصفح الأقسام',
  'home.view_all': 'عرض الكل ❮',
  'btn.load_more': 'تحميل المزيد',
  'btn.chat': 'دردشة',
  'home.locating': 'جاري تحديد موقعك...',
  'home.explore_nearby': 'استكشف الإعلانات الأقرب إليك',
  'home.popular_stores': 'أشهر المتاجر',
  'home.trusted_stores': 'أفضل المتاجر الموثوقة 🛒',
  'home.followers': 'متابع',
  'home.visit_store': 'زيارة المتجر',
  'ad.negotiable': 'قابل للتفاوض',
  'ad.currency': 'ر.ي',
  'ad.entity_corp': '🏢 منشأة',
  'ad.entity_individual': '👤 فرد',
  'ad.featured': 'إعلان مميز',
  'home.vehicles': 'سيارات ومركبات',
  'home.cars_sale': 'سيارات للبيع',
  'home.cars_rent': 'سيارات للإيجار',
  'home.motorcycles': 'دراجات نارية',
  'home.parts': 'قطع غيار',
  'home.trucks': 'شاحنات ومعدات ثقيلة',
  'home.electronics': 'موبايل، تابلت، وأجهزة إلكترونية',
  'home.smart_phones': 'موبايلات الذكية',
  'home.tablets': 'تابلت وأجهزة لوحية',
  'home.laptops': 'لابتوبات وكمبيوتر',
  'home.accessories': 'اكسسوارات إلكترونية',
  'home.smart_watches': 'ساعات ذكية',
  'home.add_ad_fab': 'أضف إعلان',
  'footer.about_desc': 'المنصة اليمنية الرائدة لجميع الإعلانات المبوبة والمنشآت التجارية. نربط بين البائعين والمشترين في بيئة آمنة وسهلة الاستخدام عبر كافة المحافظات اليمنية.',
  'footer.categories': 'أقسام المنصة',
  'footer.real_estate': 'عقارات وأراضي',
  'footer.jobs': 'وظائف وتوظيف',
  'footer.services': 'خدمات عامة',
  'footer.important_links': 'روابط مهمة',
  'footer.about': 'عن المنصة',
  'footer.privacy': 'سياسة الخصوصية',
  'footer.terms': 'الشروط والأحكام',
  'footer.vip_packages': 'باقات التميز VIP',
  'footer.contact_us': 'تواصل معنا',
  'footer.location': 'الجمهورية اليمنية - صنعاء / عدن',
  'footer.copyrights': 'جميع الحقوق محفوظة لمنصة',
  'cat.browse_ads': 'تصفح أحدث الإعلانات في قسم',
  'cat.search_placeholder': 'ابحث في هذا القسم...',
  'cat.search_btn': 'بحث',
  'cat.clear_btn': 'مسح',
  'cat.results': 'النتائج',
  'cat.no_results': 'لا توجد إعلانات مطابقة لخياراتك',
  'cat.no_results_desc': 'حاول تغيير كلمة البحث أو المدينة للوصول إلى نتائج أكثر.',
  'cat.clear_filters': 'مسح الفلاتر',
  'home.featured_ads': 'إعلانات مميزة - VIP',
  'home.vip_packages': '⭐ باقات التميز',
  'home.trending_now': 'الرائجة الآن 🔥',
  'cat.all': 'جميع الأقسام',
  'cat.vehicles': 'سيارات ومركبات',
  'cat.real-estate': 'عقارات وأراضي',
  'cat.electronics': 'أجهزة إلكترونية',
  'cat.furniture': 'أثاث ومفروشات',
  'cat.jobs': 'وظائف وتوظيف',
  'cat.services': 'خدمات عامة',
  'cat.fashion': 'أزياء وملابس',
  'cat.animals': 'حيوانات ومواشي',
  'cat.lost-found': 'مفقودات وموجودات',
  'cat.food': 'أغذية ومطاعم',
};

const ENGLISH_DICT: Record<string, string> = {
  'app.name': 'Yemen Shop',
  'app.slogan': 'Ads & Establishments Platform',
  'header.search_placeholder': 'Search for car, real estate, phone...',
  'header.search_btn': 'Search',
  'header.all_cities': 'All Cities',
  'header.add_ad': 'Add Your Ad',
  'home.recent_ads': 'Recent Ads',
<<<<<<< HEAD
=======
  'home.most_viewed_ads': 'Most Viewed Ads',
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  'home.special_offers': 'Special Offers',
  'home.explore_categories': 'Explore Categories',
  'home.view_all': 'View All ❯',
  'btn.load_more': 'Load More',
  'btn.chat': 'Chat',
  'home.locating': 'Locating you...',
  'home.explore_nearby': 'Explore Nearby Ads',
  'home.popular_stores': 'Popular Stores',
  'home.trusted_stores': 'Top Trusted Stores 🛒',
  'home.followers': 'Followers',
  'home.visit_store': 'Visit Store',
  'ad.negotiable': 'Negotiable',
  'ad.currency': 'YER',
  'ad.entity_corp': '🏢 Corp',
  'ad.entity_individual': '👤 Individual',
  'ad.featured': 'Featured Ad',
  'home.vehicles': 'Cars & Vehicles',
  'home.cars_sale': 'Cars for Sale',
  'home.cars_rent': 'Cars for Rent',
  'home.motorcycles': 'Motorcycles',
  'home.parts': 'Spare Parts',
  'home.trucks': 'Trucks & Heavy Equipment',
  'home.electronics': 'Mobile, Tablets & Electronics',
  'home.smart_phones': 'Smartphones',
  'home.tablets': 'Tablets',
  'home.laptops': 'Laptops',
  'home.accessories': 'Electronic Accessories',
  'home.smart_watches': 'Smartwatches',
  'home.add_ad_fab': 'Post Ad',
  'footer.about_desc': 'The leading Yemeni platform for all classified ads and commercial establishments. We connect buyers and sellers in a safe and easy-to-use environment across all Yemeni governorates.',
  'footer.categories': 'Platform Categories',
  'footer.real_estate': 'Real Estate & Lands',
  'footer.jobs': 'Jobs & Recruitment',
  'footer.services': 'General Services',
  'footer.important_links': 'Important Links',
  'footer.about': 'About Platform',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms & Conditions',
  'footer.vip_packages': 'VIP Packages',
  'footer.contact_us': 'Contact Us',
  'footer.location': 'Republic of Yemen - Sanaa / Aden',
  'footer.copyrights': 'All rights reserved to',
  'cat.browse_ads': 'Browse the latest ads in',
  'cat.search_placeholder': 'Search in this category...',
  'cat.search_btn': 'Search',
  'cat.clear_btn': 'Clear',
  'cat.results': 'Results',
  'cat.no_results': 'No matching ads found',
  'cat.no_results_desc': 'Try changing your search keyword or city to get more results.',
  'cat.clear_filters': 'Clear Filters',
  'home.featured_ads': 'Featured Ads - VIP',
  'home.vip_packages': '⭐ VIP Packages',
  'home.trending_now': 'Trending Now 🔥',
  'cat.all': 'All Categories',
  'cat.vehicles': 'Cars & Vehicles',
  'cat.real-estate': 'Real Estate',
  'cat.electronics': 'Electronics',
  'cat.furniture': 'Furniture',
  'cat.jobs': 'Jobs',
  'cat.services': 'Services',
  'cat.fashion': 'Fashion',
  'cat.animals': 'Animals',
  'cat.lost-found': 'Lost & Found',
  'cat.food': 'Food & Restaurants',
};

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  constructor(private languageService: LanguageService) {}

  translate(key: string): string {
    const lang = this.languageService.currentLang;
    const dict = lang === 'en' ? ENGLISH_DICT : ARABIC_DICT;
    return dict[key] || key;
  }
}

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false // Allows re-evaluation when language changes
})
export class TranslatePipe implements PipeTransform {
  constructor(private translationService: TranslationService) {}

  transform(key: string): string {
    return this.translationService.translate(key);
  }
}
