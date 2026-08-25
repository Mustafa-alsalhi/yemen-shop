import { Injectable, signal, computed } from '@angular/core';
const KEY = 'yemen_shop_ads_db_v16';
@Injectable({ providedIn: 'root' })
export class MockDatabaseService {
  private adsSignal = signal<any[]>([]);
  private storesSignal = signal<any[]>([]);
  private reportsSignal = signal<any[]>([]);
  ads = computed(() => this.adsSignal());
  stores = computed(() => this.storesSignal());
  reports = computed(() => this.reportsSignal());
  constructor() {
    if (!localStorage.getItem(KEY)) {
      const generatedAds: any[] = [];
      const subcategoriesData = [
        { cat: 'vehicles', subs: [{ id: '11', name: 'سيارات للبيع' }, { id: '12', name: 'سيارات للإيجار' }, { id: '13', name: 'دراجات نارية' }, { id: '14', name: 'قطع غيار واكسسوارات' }] },
        { cat: 'real-estate', subs: [{ id: '21', name: 'شقق للإيجار' }, { id: '22', name: 'شقق للبيع' }, { id: '23', name: 'أراضي ومزارع' }, { id: '24', name: 'محلات ومكاتب' }] },
        { cat: 'mobiles', subs: [{ id: '31', name: 'آبل - آيفون' }, { id: '32', name: 'سامسونج' }, { id: '33', name: 'شاومي/هواوي' }, { id: '34', name: 'ساعات ذكية' }] },
        { cat: 'electronics', subs: [{ id: '41', name: 'لابتوب وكمبيوتر' }, { id: '42', name: 'شاشات وبروجكتور' }, { id: '43', name: 'أجهزة منزلية' }, { id: '44', name: 'أجهزة ألعاب' }] },
        { cat: 'jobs', subs: [{ id: '51', name: 'وظائف شاغرة' }, { id: '52', name: 'باحثين عن عمل' }, { id: '53', name: 'معدات مهنية' }, { id: '54', name: 'خدمات أعمال' }] }
      ];

      let idCounter = 1;
      const cities = ['صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب'];
      const images = [
        'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80'
      ];

      const mockTitles: any = {
        'vehicles': ['تويوتا كامري موديل حديث', 'هيونداي النترا نظيفة جداً', 'سيارة فورد عائلية استخدام حشمة', 'لكزس فل كامل ممشى قليل', 'دباب رياضي بحالة الوكالة'],
        'real-estate': ['شقة فاخرة تشطيب سوبر لوكس', 'فيلا مساحة 400م بموقع مميز', 'أرض تجارية للبيع', 'محل للإيجار في شارع حيوي', 'شقة عوائل قريبة من الخدمات'],
        'mobiles': ['آيفون 14 برو ماكس شبه جديد', 'سامسونج S23 الترا للبيع', 'هاتف شاومي استخدام يومين', 'ساعة ذكية رياضية', 'آيباد برو مع القلم'],
        'electronics': ['لابتوب ديل XPS للألعاب', 'تلفزيون 65 بوصة 4K', 'بلايستيشن 5 مع شريطين', 'غسالة اتوماتيك ممتازة', 'مكيف اسبليت بارد جداً'],
        'jobs': ['مطلوب محاسب خبرة 3 سنوات', 'مهندس برمجيات يبحث عن عمل', 'مطلوب مسوق إلكتروني', 'شيف شرقي وغربي', 'معدات ورشة ثقيلة للبيع']
      };

      subcategoriesData.forEach(item => {
        item.subs.forEach(sub => {
          for (let i = 1; i <= 3; i++) {
            const titlesForCat = mockTitles[item.cat] || ['منتج مميز للبيع'];
            const randomTitle = titlesForCat[(idCounter + i) % titlesForCat.length];

            generatedAds.push({
              id: idCounter++,
              title: randomTitle + ' - (' + sub.name + ')',
              description: `هذا الإعلان لمنتج (${randomTitle}) ضمن قسم ${sub.name}. استخدام نظيف وبحالة ممتازة، ومستعد للفحص الكامل قبل إتمام البيع. تواصل معي ولا نختلف على السعر إن شاء الله.`,
              price: i * 25000 + 10000,
              negotiable: true,
              city: cities[(idCounter + i) % cities.length],
              category: item.cat,
              subCategoryId: sub.id,
              subCategory: sub.name,
              publisherName: 'معرض أو مؤسسة الأفق',
              publisherType: 'establishment',
              image: images[(idCounter + i) % images.length],
              images: [images[(idCounter + i) % images.length]],
              timeAgo: 'منذ ساعة',
              viewsCount: i * 120,
              isFeatured: i === 1,
              isSponsored: i === 2 && item.cat === 'vehicles',
              isFavorite: false,
              seller: {
                type: 'establishment',
                name: 'مؤسسة الأفق التجارية',
                avatar: images[0],
                joinDate: '2022',
                phone: '770000000',
                isVerified: true,
                rating: 4.9,
                reviewsCount: 50,
                isFollowing: false,
                followersCount: 1200
              }
            });
          }
        });
      });

      localStorage.setItem(KEY, JSON.stringify(generatedAds));
    }
    if (!localStorage.getItem('yemen_shop_stores_db')) {
      localStorage.setItem('yemen_shop_stores_db', JSON.stringify([{ id: '1', name: 'متجر', category: 'عقارات', followers: 100, logo: '', cover: '', isVerified: true }]));
    }
    if (!localStorage.getItem('yemen_shop_reports_db')) {
      localStorage.setItem('yemen_shop_reports_db', JSON.stringify([{ id: 1, type: 'محتوى', details: 'تفاصيل', status: 'جديد', priority: 'high' }]));
    }
    this.adsSignal.set(JSON.parse(localStorage.getItem(KEY)!));
    this.storesSignal.set(JSON.parse(localStorage.getItem('yemen_shop_stores_db')!));
    this.reportsSignal.set(JSON.parse(localStorage.getItem('yemen_shop_reports_db')!));
  }
  addAd(d: any) {
    const a = { ...d, id: Date.now(), viewsCount: 0, timeAgo: 'الآن', isFeatured: false, isFavorite: false, seller: { type: 'individual', name: 'مستخدم', avatar: '', joinDate: 'الآن', phone: '770', isVerified: false, rating: 5, reviewsCount: 0, isFollowing: false, followersCount: 0 } };
    const up = [a, ...this.adsSignal()];
    this.adsSignal.set(up); localStorage.setItem(KEY, JSON.stringify(up));
  }
  toggleFavorite(id: number) {
    const up = this.adsSignal().map(a => a.id === id ? { ...a, isFavorite: !a.isFavorite } : a);
    this.adsSignal.set(up); localStorage.setItem(KEY, JSON.stringify(up));
  }
  addReport(d: any) {
    const r = { ...d, id: Date.now(), status: 'جديد' };
    const up = [r, ...this.reportsSignal()];
    this.reportsSignal.set(up); localStorage.setItem('yemen_shop_reports_db', JSON.stringify(up));
  }
}
