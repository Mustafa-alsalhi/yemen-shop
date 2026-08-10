import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../shared/header/header';
import { FooterComponent } from '../../shared/footer/footer';

interface Ad {
  id: number;
  title: string;
  description: string;
  price: number;
  negotiable: boolean;
  city: string;
  category: string;
  publisherName: string;
  publisherType: 'individual' | 'establishment';
  image: string;
  timeAgo: string;
  viewsCount: number;
  isFeatured: boolean;
  isFavorite: boolean;
}

@Component({
  selector: 'app-category-details',
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './category-details.html',
  styleUrl: './category-details.css',
})
export class CategoryDetails implements OnInit {
  isDarkMode = false;
  isNearbySearch = false;
  categoryId: string = '';
  categoryName: string = '';

  allAds: Ad[] = [];
  filteredAds: Ad[] = [];
  
  searchQuery: string = '';
  selectedCity: string = 'all';

  cities = ['صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب', 'المكلا', 'ذمار'];
  categoriesList = [
    { id: 'vehicles', name: 'سيارات ومركبات' },
    { id: 'real-estate', name: 'عقارات وأراضي' },
    { id: 'electronics', name: 'أجهزة إلكترونية' },
    { id: 'furniture', name: 'أثاث ومفروشات' },
    { id: 'jobs', name: 'وظائف وتوظيف' },
    { id: 'services', name: 'خدمات عامة' },
    { id: 'fashion', name: 'أزياء وملابس' },
    { id: 'animals', name: 'حيوانات ومواشي' },
    { id: 'lost-found', name: 'مفقودات وموجودات' },
    { id: 'food', name: 'أغذية ومطاعم' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Scroll to top
    window.scrollTo(0, 0);
    this.checkSystemTheme();

    this.route.paramMap.subscribe(params => {
      this.categoryId = params.get('id') || 'all';
      this.updateCategoryName();
      this.loadMockData(); // reload when route changes
    });

    this.route.queryParamMap.subscribe(qParams => {
      this.searchQuery = qParams.get('query') || '';
      this.selectedCity = qParams.get('city') || 'all';
      this.isNearbySearch = qParams.get('nearby') === 'true';
      this.applyFilters();
    });
  }

  checkSystemTheme(): void {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this.isDarkMode = true;
      document.body.classList.add('dark-theme');
    }
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  updateCategoryName(): void {
    if (this.categoryId === 'all') {
      this.categoryName = 'جميع الأقسام';
    } else {
      const cat = this.categoriesList.find(c => c.id === this.categoryId);
      this.categoryName = cat ? cat.name : 'غير محدد';
    }
  }

  loadMockData(): void {
    this.allAds = [
      {
        id: 1, title: 'تويوتا لاندكروزر 2023 فل كامل', description: 'سيارة نظيفة جداً، استخدام شخصي، خالية من الصدوم والرش.', price: 28500000, negotiable: true,
        city: 'صنعاء', category: 'vehicles', publisherName: 'معرض الأفق', publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ ساعتين', viewsCount: 2450, isFeatured: true, isFavorite: false
      },
      {
        id: 2, title: 'فيلا راقية للبيع في حي الصافية', description: 'مساحة 500 متر مربع، 3 أدوار، تشطيب سوبر ديلوكس، يوجد حوش وكراج.', price: 150000000, negotiable: false,
        city: 'صنعاء', category: 'real-estate', publisherName: 'شركة الإعمار العقارية', publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 5 ساعات', viewsCount: 1820, isFeatured: true, isFavorite: false
      },
      {
        id: 3, title: 'ايفون 15 برو ماكس جديد', description: 'شريحتين، ذاكرة 256 جيجا، لون تيتانيوم طبيعي، مع كامل الملحقات.', price: 720000, negotiable: true,
        city: 'عدن', category: 'electronics', publisherName: 'متجر التقنية', publisherType: 'establishment', image: 'https://placehold.co/400x260/0ea5e9/FFF?text=iPhone+15+Pro',
        timeAgo: 'أمس', viewsCount: 3100, isFeatured: true, isFavorite: false
      },
      {
        id: 4, title: 'هيونداي اكسنت 2018', description: 'نظيف جدا، قير تماتيك، نوافذ كهرباء', price: 9500000, negotiable: true,
        city: 'تعز', category: 'vehicles', publisherName: 'عبدالله محمد', publisherType: 'individual', image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ يومين', viewsCount: 890, isFeatured: false, isFavorite: false
      },
      {
        id: 5, title: 'طقم جلوس فاخر 7 مقاعد', description: 'خشب زان، قماش تركي درجة أولى', price: 180000, negotiable: true,
        city: 'إب', category: 'furniture', publisherName: 'أحمد سعيد', publisherType: 'individual', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 3 ساعات', viewsCount: 420, isFeatured: false, isFavorite: false
      },
      {
        id: 6, title: 'لابتوب ديل XPS 15', description: 'معالج كور i7، رامات 16، كرت شاشة 4 جيجا', price: 450000, negotiable: true,
        city: 'عدن', category: 'electronics', publisherName: 'عالم الكمبيوتر', publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ يوم', viewsCount: 1150, isFeatured: false, isFavorite: false
      },
      {
        id: 11, title: 'مطلوب مهندس مدني متفرغ', description: 'خبرة لا تقل عن 5 سنوات في الإشراف على المشاريع السكنية.', price: 0, negotiable: false,
        city: 'صنعاء', category: 'jobs', publisherName: 'مؤسسة البناء الحديث', publisherType: 'establishment', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ يومين', viewsCount: 934, isFeatured: false, isFavorite: false
      },
      {
        id: 16, title: 'دراجة نارية سوزوكي 2021', description: 'مكينة نظيفة وسحبية ممتازة، مسجلة ومرقمة', price: 350000, negotiable: true,
        city: 'الحديدة', category: 'vehicles', publisherName: 'علي كمال', publisherType: 'individual', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=80',
        timeAgo: 'منذ 5 ساعات', viewsCount: 520, isFeatured: false, isFavorite: false
      }
    ];

    this.applyFilters();
  }

  applyFilters(): void {
    let res = [...this.allAds];

    // Filter by category
    if (this.categoryId !== 'all') {
      res = res.filter(ad => ad.category === this.categoryId);
    }
    
    // Filter by city
    if (this.selectedCity !== 'all') {
      res = res.filter(ad => ad.city === this.selectedCity);
    }

    // Filter by query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.trim().toLowerCase();
      res = res.filter(ad => 
        ad.title.toLowerCase().includes(q) || 
        ad.description.toLowerCase().includes(q) ||
        ad.publisherName.toLowerCase().includes(q)
      );
    }

    // Proximity Filter Simulation (Nearby)
    if (this.isNearbySearch) {
       // In a real app, distance between current location (lat/lng) and Ad coordinates is calculated
       // Mock simulation: we'll shuffle or take a subset to demonstrate changes
       res = res.slice(0, Math.max(3, Math.floor(res.length / 2)));
    }

    this.filteredAds = res;
  }

  onSearch(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { query: this.searchQuery, city: this.selectedCity },
      queryParamsHandling: 'merge'
    });
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCity = 'all';
    this.isNearbySearch = false;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { query: null, city: null, nearby: null },
      queryParamsHandling: 'merge'
    });
    this.applyFilters();
  }

  formatPrice(price: number): string {
    return price === 0 ? 'غير محدد' : new Intl.NumberFormat('ar-YE').format(price);
  }

  getCategoryName(id: string): string {
    const cat = this.categoriesList.find(c => c.id === id);
    return cat ? cat.name : id;
  }

  toggleFavorite(ad: Ad, event: Event): void {
    event.stopPropagation();
    ad.isFavorite = !ad.isFavorite;
  }

  openAdDetails(ad: Ad): void {
    this.router.navigate(['/ad-details', ad.id]);
  }
}
