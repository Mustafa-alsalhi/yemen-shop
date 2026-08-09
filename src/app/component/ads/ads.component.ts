import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

export interface AdAttribute {
  name: string;
  value: string;
}

export interface AdInfo {
  id: string; // e.g., AD-1004
  title: string;
  advertiserName: string;
  category: string;
  price: number;
  currency: string;
  publishDate: string;
  status: 'قيد المراجعة' | 'نشط' | 'مرفوض' | 'منتهي';
  description: string;
  images: string[];
  attributes: AdAttribute[];
}

@Component({
  selector: 'app-ads',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './ads.component.html',
  styleUrl: './ads.component.css'
})
export class AdsComponent implements OnInit {
  ads: AdInfo[] = [];
  filteredAds: AdInfo[] = [];

  // View Mode
  viewMode: 'table' | 'grid' = 'table';

  // Filters
  searchQuery: string = '';
  selectedCategory: string = 'الكل';
  selectedStatus: string = 'الكل';
  
  categoriesList = ['الكل', 'عقارات', 'سيارات ومحركات', 'إلكترونيات', 'أثاث منزلي', 'خدمات عامة'];
  statusesList = ['الكل', 'قيد المراجعة', 'نشط', 'مرفوض', 'منتهي'];

  // Modal States
  isDetailsModalOpen = false;
  selectedAd: AdInfo | null = null;
  activeImageIndex = 0; // For gallery slider

  isRejectModalOpen = false;
  rejectForm!: FormGroup;

  isDeleteModalOpen = false;
  adToDelete: AdInfo | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.rejectForm = this.fb.group({
      reason: ['', [Validators.required, Validators.minLength(5)]]
    });
    this.loadMockData();
  }

  loadMockData(): void {
    this.ads = [
      {
        id: 'AD-8402',
        title: 'سيارة تويوتا كامري 2023 فول كامل',
        advertiserName: 'معرض الأناقة للسيارات',
        category: 'سيارات ومحركات',
        price: 28000,
        currency: 'دولار',
        publishDate: '2023-11-20',
        status: 'قيد المراجعة',
        description: 'سيارة تويوتا كامري موديل 2023، لون أبيض لؤلؤي، وارد خليجي، بصمة، شاشة، فتحة سقف. خالية من الصدمات والرش.',
        images: [
          'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=600&h=400&fit=crop',
          'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&h=400&fit=crop'
        ],
        attributes: [
          { name: 'الموديل', value: '2023' },
          { name: 'اللون', value: 'أبيض' },
          { name: 'الممشى', value: '0 كم (جديد)' },
          { name: 'حالة البدي', value: 'وكالة' }
        ]
      },
      {
        id: 'AD-9915',
        title: 'شقة فاخرة للإيجار في حي حدة',
        advertiserName: 'مكتب الإنجاز العقاري',
        category: 'عقارات',
        price: 500,
        currency: 'دولار / شهر',
        publishDate: '2023-11-22',
        status: 'نشط',
        description: 'شقة واسعة تتكون من 4 غرف وصالة وحمامين ومطبخ مركب. تشطيب سوبر لوكس، موقف خاص للسيارة ومصعد شغال 24 ساعة.',
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop',
          'https://images.unsplash.com/photo-1502672260266-1c1e52f1590a?w=600&h=400&fit=crop',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop'
        ],
        attributes: [
          { name: 'النوع', value: 'إيجار' },
          { name: 'عدد الغرف', value: '4' },
          { name: 'المساحة', value: '180 متر مربع' }
        ]
      },
      {
        id: 'AD-3392',
        title: 'هاتف آيفون 15 برو ماكس جديد',
        advertiserName: 'تك زون للإلكترونيات',
        category: 'إلكترونيات',
        price: 1300,
        currency: 'دولار',
        publishDate: '2023-10-15',
        status: 'منتهي',
        description: 'ايفون 15 برو ماكس نسخة الشرق الأوسط جديد بكرتونه. اللون تيتانيوم طبيعي.',
        images: [
          'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=400&fit=crop'
        ],
        attributes: [
          { name: 'الذاكرة', value: '256 جيجا' },
          { name: 'اللون', value: 'تيتانيوم' },
          { name: 'الحالة', value: 'جديد' }
        ]
      },
      {
        id: 'AD-2114',
        title: 'تصميم جرافيك وتطوير الهوية البصرية',
        advertiserName: 'خالد عبدالله',
        category: 'خدمات عامة',
        price: 150,
        currency: 'دولار (تبدأ من)',
        publishDate: '2023-11-25',
        status: 'قيد المراجعة',
        description: 'أقدم خدمات تصميم الهوية البصرية المتكاملة للشركات والمنشآت. تصاميم عصرية واحترافية (شعار، كروت شخصية، أوراق رسمية).',
        images: [
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop'
        ],
        attributes: [
          { name: 'نوع الخدمة', value: 'تصميم جرافيك' },
          { name: 'مدة التسليم', value: '5 أيام عمل' }
        ]
      },
      {
        id: 'AD-1055',
        title: 'طقم جلوس كلاسيكي تركي',
        advertiserName: 'مفروشات الخيال',
        category: 'أثاث منزلي',
        price: 900,
        currency: 'دولار',
        publishDate: '2023-09-01',
        status: 'مرفوض',
        description: 'طقم كنب تركي مكون من 7 مقاعد، خشب زان أصلي وقماش مخمل مقاوم للماء.',
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop'
        ],
        attributes: [
          { name: 'الخامة', value: 'خشب زان وقماش مخمل' },
          { name: 'الحالة', value: 'مستعمل أخو الجديد' }
        ]
      }
    ];
    this.filterAds();
  }

  // Viewing Modes
  setViewMode(mode: 'table' | 'grid'): void {
    this.viewMode = mode;
  }

  // Filtering Logic
  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.filterAds();
  }

  onFilterChange(): void {
    this.filterAds();
  }

  filterAds(): void {
    this.filteredAds = this.ads.filter(ad => {
      const matchSearch = ad.title.toLowerCase().includes(this.searchQuery) || 
                          ad.id.toLowerCase().includes(this.searchQuery) ||
                          ad.advertiserName.toLowerCase().includes(this.searchQuery);
      const matchCat = this.selectedCategory === 'الكل' || ad.category === this.selectedCategory;
      const matchStatus = this.selectedStatus === 'الكل' || ad.status === this.selectedStatus;
      
      return matchSearch && matchCat && matchStatus;
    });
  }

  // Details Modal & Slider Logic
  openDetails(ad: AdInfo): void {
    this.selectedAd = ad;
    this.activeImageIndex = 0;
    this.isDetailsModalOpen = true;
  }

  closeDetails(): void {
    this.isDetailsModalOpen = false;
    this.selectedAd = null;
  }

  nextImage(): void {
    if (this.selectedAd && this.selectedAd.images.length > 0) {
      this.activeImageIndex = (this.activeImageIndex + 1) % this.selectedAd.images.length;
    }
  }

  prevImage(): void {
    if (this.selectedAd && this.selectedAd.images.length > 0) {
      this.activeImageIndex = (this.activeImageIndex - 1 + this.selectedAd.images.length) % this.selectedAd.images.length;
    }
  }

  // Actions
  approveAd(ad: AdInfo): void {
    ad.status = 'نشط';
    this.filterAds();
    // Usually triggers API call + toast notification
  }

  openRejectModal(ad: AdInfo): void {
    this.selectedAd = ad;
    this.rejectForm.reset();
    this.isRejectModalOpen = true;
  }

  closeRejectModal(): void {
    this.isRejectModalOpen = false;
    if (!this.isDetailsModalOpen) {
      this.selectedAd = null;
    }
  }

  confirmReject(): void {
    if (this.rejectForm.invalid) {
      this.rejectForm.markAllAsTouched();
      return;
    }

    if (this.selectedAd) {
      this.selectedAd.status = 'مرفوض';
      console.log(`Ad ${this.selectedAd.id} Rejected. Reason: ${this.rejectForm.value.reason}`);
      this.filterAds();
      this.closeRejectModal();
      if (this.isDetailsModalOpen) this.closeDetails();
    }
  }

  openDeleteModal(ad: AdInfo): void {
    this.adToDelete = ad;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalOpen = false;
    this.adToDelete = null;
  }

  confirmDelete(): void {
    if (this.adToDelete) {
      this.ads = this.ads.filter(a => a.id !== this.adToDelete!.id);
      this.filterAds();
      this.closeDeleteModal();
    }
  }
}
