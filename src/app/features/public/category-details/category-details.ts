<<<<<<< HEAD
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../../core/services/translation.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';

import { Ad } from '../../../core/models/ad.model';

@Component({
  selector: 'app-category-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, HeaderComponent, FooterComponent, TranslatePipe],
  templateUrl: './category-details.html',
  styleUrl: './category-details.css',
})
export class CategoryDetails implements OnInit {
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

    this.route.paramMap.subscribe(params => {
      this.categoryId = params.get('id') || 'all';
      this.updateCategoryName();
      this.loadMockData(); // reload when route changes
    });

    this.route.queryParamMap.subscribe(qParams => {
      this.searchQuery = qParams.get('query') || '';
      this.selectedCity = qParams.get('city') || 'all';
      this.isNearbySearch = qParams.get('nearby') === 'true';
=======
import { Component, OnInit, OnDestroy, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { TranslatePipe } from '../../../core/services/translation.service';
import { Subject, takeUntil, debounceTime } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';

@Component({
  selector: 'app-category-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './category-details.html',
  styleUrls: ['./category-details.css']
})
export class CategoryDetails implements OnInit, OnDestroy {
  categoryId: string = '';
  categoryName: string = 'قسم الإعلانات';
  subCategoryName: string | null = null;

  filterForm!: FormGroup;

  isMobileFilterOpen = false;
  isFilterFixed = false;

  @HostListener('window:scroll', [])
  onScroll() {
    // When scrolled past the header height (~90px), fix the filter
    this.isFilterFixed = window.scrollY > 90;
  }

  // Mock Data
  allAds: any[] = [];
  displayedAds: any[] = [];

  sortOption: string = 'newest';

  // Pagination
  currentPage = 1;
  itemsPerPage = 9;

  // Dynamic fields
  dynamicFilterFields: any[] = [];

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private eRef: ElementRef
  ) {}

  activeDropdown: string | null = null;
  isAllFiltersModalOpen: boolean = false;

  toggleDropdown(dropdownName: string, event: Event) {
    event.stopPropagation();
    this.activeDropdown = this.activeDropdown === dropdownName ? null : dropdownName;
  }

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (this.activeDropdown && !this.eRef.nativeElement.contains(event.target)) {
      this.activeDropdown = null;
    }
  }

  ngOnInit(): void {
    this.initForm();

    // Catch Category ID dynamically
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.categoryId = params.get('id') || 'all';
      this.setupCategoryData();
    });

    // Reactive Filter Listeners (Real-time sorting)
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(values => {
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      this.applyFilters();
    });
  }

<<<<<<< HEAD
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
=======
  initForm() {
    this.filterForm = this.fb.group({
      keyword: [''],
      city: [''],
      neighborhood: [''],
      minPrice: [null],
      maxPrice: [null],
      dynamicProps: this.fb.group({})
    });
  }

  setupCategoryData() {
    this.dynamicFilterFields = [];
    this.allAds = [];
    this.subCategoryName = null;

    // --- 1. Vehicles & Cars ---
    if (this.categoryId.startsWith('1')) {
      this.categoryName = 'السيارات والمركبات';
      const names: any = { '1': null, '11': 'سيارات للبيع', '12': 'سيارات للإيجار', '13': 'دراجات نارية', '14': 'قطع غيار واكسسوارات' };
      this.subCategoryName = names[this.categoryId];

      this.dynamicFilterFields = [
        { key: 'make', label: 'الشركة المصنعة', type: 'select', options: ['تويوتا', 'هيونداي', 'نيسان', 'فورد', 'شيفروليه'] },
        { key: 'year', label: 'سنة الصنع', type: 'number', placeholder: 'مثال: 2020' },
        { key: 'transmission', label: 'نوع القير', type: 'radio', options: ['اوتوماتيك', 'عادي'] }
      ];
      this.allAds = this.generateVehiclesMock();
    }
    // --- 2. Real Estate ---
    else if (this.categoryId.startsWith('2')) {
      this.categoryName = 'العقارات';
      const names: any = { '2': null, '21': 'شقق للإيجار', '22': 'شقق للبيع', '23': 'أراضي ومزارع', '24': 'محلات ومكاتب' };
      this.subCategoryName = names[this.categoryId];

      this.dynamicFilterFields = [
        { key: 'propertyType', label: 'نوع العقار', type: 'select', options: ['شقة', 'فيلا', 'أرض', 'محل تجاري'] },
        { key: 'rooms', label: 'عدد الغرف', type: 'number', placeholder: 'مثال: 3' }
      ];
      this.allAds = this.generateRealEstateMock();
    }
    // --- 3. Mobiles & Tablets ---
    else if (this.categoryId.startsWith('3')) {
      this.categoryName = 'موبايلات وتابلت';
      const names: any = { '3': null, '31': 'آبل - آيفون', '32': 'سامسونج', '33': 'شاومي/هواوي', '34': 'ساعات ذكية' };
      this.subCategoryName = names[this.categoryId];

      this.dynamicFilterFields = [
        { key: 'brand', label: 'العلامة التجارية', type: 'select', options: ['Apple', 'Samsung', 'Xiaomi', 'Huawei'] },
        { key: 'storage', label: 'مساحة التخزين', type: 'select', options: ['64GB', '128GB', '256GB', '512GB'] },
        { key: 'condition', label: 'الحالة', type: 'radio', options: ['جديد', 'مستعمل'] }
      ];
      this.allAds = this.generateMobilesMock();
    }
    // --- 4. Electronics ---
    else if (this.categoryId.startsWith('4')) {
      this.categoryName = 'الالكترونيات والأجهزة';
      const names: any = { '4': null, '41': 'لابتوب وكمبيوتر', '42': 'شاشات وبروجكتور', '43': 'أجهزة منزلية', '44': 'أجهزة ألعاب' };
      this.subCategoryName = names[this.categoryId];

      this.dynamicFilterFields = [
        { key: 'type', label: 'نوع الجهاز', type: 'select', options: ['لابتوب', 'شاشة تلفزيون', 'مكيف', 'ثلاجة', 'بلايستيشن'] },
        { key: 'condition', label: 'الحالة', type: 'radio', options: ['جديد', 'مستعمل'] }
      ];
      this.allAds = this.generateElectronicsMock();
    }
    // --- 5. Jobs & Business ---
    else if (this.categoryId.startsWith('5')) {
      this.categoryName = 'وظائف وأعمال';
      const names: any = { '5': null, '51': 'وظائف شاغرة', '52': 'باحثين عن عمل', '53': 'معدات مهنية', '54': 'خدمات أعمال' };
      this.subCategoryName = names[this.categoryId];

      this.dynamicFilterFields = [
        { key: 'jobType', label: 'نوع الدوام', type: 'radio', options: ['دوام كامل', 'دوام جزئي', 'عمل حر'] },
        { key: 'education', label: 'المستوى التعليمي', type: 'select', options: ['ثانوي', 'بكالوريوس', 'ماجستير'] }
      ];
      this.allAds = this.generateJobsMock();
    }
    // --- Generic All ---
    else {
      this.categoryName = 'جميع الإعلانات';
      this.subCategoryName = null;
      this.allAds = [
        ...this.generateVehiclesMock(),
        ...this.generateRealEstateMock(),
        ...this.generateMobilesMock(),
        ...this.generateElectronicsMock(),
        ...this.generateJobsMock()
      ];
      // Randomize array to mix categories
      this.allAds.sort(() => Math.random() - 0.5);
    }

    const dynamicGroup = this.fb.group({});
    this.dynamicFilterFields.forEach(field => {
      dynamicGroup.addControl(field.key, this.fb.control(''));
    });
    this.filterForm.setControl('dynamicProps', dynamicGroup);

    this.applyFilters();
  }

  // --- Real-World Data Mocks based on top marketplaces --- //
  generateVehiclesMock() {
    return [
      { id: 1, title: 'تويوتا كامري 2022 بحالة الوكالة - أعلى صنف', price: 95000, city: 'الرياض', image: 'https://images.unsplash.com/photo-1629897048514-3dd7414cdfce?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 3600000), viewsCount: 145, timeAgo: 'منذ ساعة', publisherName: 'معرض العروبة للسيارات', publisherType: 'establishment', isFavorite: false, negotiable: true, dynamicProps: { make: 'تويوتا', year: 2022, transmission: 'اوتوماتيك' } },
      { id: 2, title: 'هيونداي إلنترا 2020 ستاندر مستخدم أول', price: 45000, city: 'جدة', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 86400000), viewsCount: 320, timeAgo: 'منذ يوم', publisherName: 'محمد عبدالله', publisherType: 'individual', isFavorite: true, negotiable: false, dynamicProps: { make: 'هيونداي', year: 2020, transmission: 'اوتوماتيك' } },
      { id: 3, title: 'نيسان باترول بطل الدروب 2018 فل كامل', price: 120000, city: 'الدمام', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 172800000), viewsCount: 89, timeAgo: 'منذ يومين', publisherName: 'أبو فهد', publisherType: 'individual', isFavorite: false, negotiable: true, dynamicProps: { make: 'نيسان', year: 2018, transmission: 'اوتوماتيك' } },
      { id: 4, title: 'فورد تورس 2023 تيتانيوم جديدة زيرو', price: 145000, city: 'الرياض', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 600000), viewsCount: 2050, timeAgo: 'منذ 10 دقائق', publisherName: 'توكيلات الجزيرة', publisherType: 'establishment', isFavorite: false, negotiable: false, dynamicProps: { make: 'فورد', year: 2023, transmission: 'اوتوماتيك' } },
      { id: 5, title: 'كامري 2017 بودي وكالة خاليه من الرش', price: 65000, city: 'مكة', image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 432000000), viewsCount: 540, timeAgo: 'منذ 5 أيام', publisherName: 'سعيد المالكي', publisherType: 'individual', isFavorite: false, negotiable: true, dynamicProps: { make: 'تويوتا', year: 2017, transmission: 'اوتوماتيك' } }
    ];
  }

  generateRealEstateMock() {
    return [
      { id: 6, title: 'شقة فاخرة للإيجار حي الملقا قريبة من البوليفارد', price: 55000, city: 'الرياض', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 1200000), viewsCount: 88, timeAgo: 'منذ 20 دقيقة', publisherName: 'شركة رينت للعقارات', publisherType: 'establishment', isFavorite: false, negotiable: false, dynamicProps: { propertyType: 'شقة', rooms: 4 } },
      { id: 7, title: 'فيلا عظم للبيع في أبحر الشمالية مساحة 400م', price: 1200000, city: 'جدة', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 259200000), viewsCount: 432, timeAgo: 'منذ 3 أيام', publisherName: 'عقارات الغربية', publisherType: 'establishment', isFavorite: true, negotiable: true, dynamicProps: { propertyType: 'فيلا', rooms: 6 } },
      { id: 8, title: 'محل تجاري ذو واجهتين للتقبيل زاوية', price: 30000, city: 'الدمام', image: 'https://images.unsplash.com/photo-1582094254471-c052824fe56c?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 5400000), viewsCount: 12, timeAgo: 'منذ ساعة', publisherName: 'مكتب الخالد', publisherType: 'establishment', isFavorite: false, negotiable: true, dynamicProps: { propertyType: 'محل تجاري', rooms: 1 } },
      { id: 9, title: 'شقة 3 غرف مؤثثة بالكامل شامل الماء والكهرباء', price: 65000, city: 'الرياض', image: 'https://images.unsplash.com/photo-1502672260266-1c1fe2d1f005?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 900000), viewsCount: 55, timeAgo: 'منذ 15 دقيقة', publisherName: 'أمير محمد', publisherType: 'individual', isFavorite: false, negotiable: false, dynamicProps: { propertyType: 'شقة', rooms: 3 } }
    ];
  }

  generateMobilesMock() {
    return [
      { id: 10, title: 'ايفون 14 برو ماكس 256 جيجا جديد متبرشم', price: 4200, city: 'صنعاء', image: 'https://images.unsplash.com/photo-1695048064843-097ed44332eb?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 500000), viewsCount: 950, timeAgo: 'منذ 3 ساعات', publisherName: 'عالم أبل', publisherType: 'establishment', isFavorite: true, negotiable: false, dynamicProps: { brand: 'Apple', storage: '256GB', condition: 'جديد' } },
      { id: 11, title: 'سامسونج S23 الترا مستخدم نظيف جداً', price: 3800, city: 'عدن', image: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 1000000), viewsCount: 220, timeAgo: 'منذ يوم', publisherName: 'ياسر علي', publisherType: 'individual', isFavorite: false, negotiable: true, dynamicProps: { brand: 'Samsung', storage: '512GB', condition: 'مستعمل' } },
      { id: 12, title: 'ساعة أبل الجيل الثامن حالة ممتازة', price: 1200, city: 'تعز', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 86400000), viewsCount: 65, timeAgo: 'منذ يومين', publisherName: 'مؤسسة التقنية', publisherType: 'establishment', isFavorite: false, negotiable: false, dynamicProps: { brand: 'Apple', storage: '64GB', condition: 'مستعمل' } }
    ];
  }

  generateElectronicsMock() {
    return [
      { id: 13, title: 'بلايستيشن 5 نسخة الأقراص مع يدين أصلية', price: 2100, city: 'صنعاء', image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=600', createdAt: new Date(), viewsCount: 1540, timeAgo: 'منذ 5 دقائق', publisherName: 'جيمرز زون', publisherType: 'establishment', isFavorite: false, negotiable: true, dynamicProps: { type: 'بلايستيشن', condition: 'جديد' } },
      { id: 14, title: 'لابتوب ماك بوك برو M2 للجيمنج والتصميم', price: 6500, city: 'الرياض', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 250000), viewsCount: 300, timeAgo: 'منذ ساعة', publisherName: 'أحمد سعيد', publisherType: 'individual', isFavorite: false, negotiable: false, dynamicProps: { type: 'لابتوب', condition: 'مستعمل' } },
      { id: 15, title: 'شاشة LG مقاس 65 بوصة 4K ذكية', price: 1800, city: 'جدة', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 3000000), viewsCount: 140, timeAgo: 'منذ يوم', publisherName: 'أكسترا', publisherType: 'establishment', isFavorite: true, negotiable: false, dynamicProps: { type: 'شاشة تلفزيون', condition: 'جديد' } }
    ];
  }

  generateJobsMock() {
    return [
      { id: 16, title: 'مطلوب مبرمج واجهات أمامية خبرة 3 سنوات', price: 0, city: 'الرياض', image: 'https://images.unsplash.com/photo-1498050158024-3327105a8093?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 10000), viewsCount: 88, timeAgo: 'منذ نصف ساعة', publisherName: 'شركة تقنية المعلومات', publisherType: 'establishment', isFavorite: false, negotiable: false, dynamicProps: { jobType: 'دوام كامل', education: 'بكالوريوس' } },
      { id: 17, title: 'ابحث عن عمل محاسب مالي (خبرة 5 سنين)', price: 0, city: 'صنعاء', image: 'https://images.unsplash.com/photo-1554469234-5bc1bac4a461?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 900000), viewsCount: 35, timeAgo: 'منذ 3 ساعات', publisherName: 'عبدالله خالد', publisherType: 'individual', isFavorite: true, negotiable: false, dynamicProps: { jobType: 'دوام كامل', education: 'بكالوريوس' } },
      { id: 18, title: 'مطلوب بائع معرض دوام مسائي', price: 0, city: 'جدة', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600', createdAt: new Date(Date.now() - 259200000), viewsCount: 120, timeAgo: 'منذ يومين', publisherName: 'معرض الأناقة', publisherType: 'establishment', isFavorite: false, negotiable: false, dynamicProps: { jobType: 'دوام جزئي', education: 'ثانوي' } }
    ];
  }

  toggleFavorite(ad: any, event: Event) {
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    event.stopPropagation();
    ad.isFavorite = !ad.isFavorite;
  }

<<<<<<< HEAD
  openAdDetails(ad: Ad): void {
    this.router.navigate(['/ad-details', ad.id]);
=======
  applyFilters() {
    const filters = this.filterForm.value;
    let filtered = [...this.allAds];

    // Static Filters
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      filtered = filtered.filter(ad => ad.title.toLowerCase().includes(kw) || (ad.publisherName && ad.publisherName.toLowerCase().includes(kw)));
    }
    if (filters.city) {
      filtered = filtered.filter(ad => ad.city.includes(filters.city));
    }
    if (filters.minPrice !== null && filters.minPrice !== '') {
      filtered = filtered.filter(ad => ad.price >= filters.minPrice);
    }
    if (filters.maxPrice !== null && filters.maxPrice !== '') {
      filtered = filtered.filter(ad => ad.price <= filters.maxPrice);
    }

    // Dynamic Filters
    const dProps = filters.dynamicProps;
    if (dProps) {
      Object.keys(dProps).forEach(key => {
        if (dProps[key]) {
          filtered = filtered.filter(ad =>
            ad.dynamicProps &&
            String(ad.dynamicProps[key]).toLowerCase() === String(dProps[key]).toLowerCase()
          );
        }
      });
    }

    // Sorting Engine
    if (this.sortOption === 'newest') {
      filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } else if (this.sortOption === 'lowestPrice') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (this.sortOption === 'highestPrice') {
      filtered.sort((a, b) => b.price - a.price);
    }

    this.displayedAds = filtered;
    this.currentPage = 1;

    // Close mobile modal on apply
    this.isMobileFilterOpen = false;
  }

  resetFilters() {
    this.filterForm.reset();
    this.sortOption = 'newest';
    this.applyFilters();
  }

  onSortChange(event: Event) {
    this.sortOption = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }

  toggleMobileFilter() {
    this.isMobileFilterOpen = !this.isMobileFilterOpen;
  }

  // --- Pagination Engines --- //
  get paginatedAds() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.displayedAds.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.displayedAds.length / this.itemsPerPage);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 300, behavior: 'smooth' }); // Scroll to grid top
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }
}
