import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
<<<<<<< HEAD

export interface Store {
  id: number;
=======
import { AuthService } from '../../../core/services/auth.service';


export interface Store {
  id: number | string;
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  logo: string;
  name: string;
  ownerName: string;
  category: string;
  city: string;
  status: 'قيد المراجعة' | 'نشطة' | 'موقوفة';
  description: string;
  address: string;
  images: string[];
  stats: {
    adsCount: number;
    viewsCount: number;
    rating: number;
  };
  createdAt: string;
<<<<<<< HEAD
=======
  userId?: string;
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
}

@Component({
  selector: 'app-stores',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './stores.component.html',
  styleUrl: './stores.component.css'
})
export class StoresComponent implements OnInit {
  stores: Store[] = [];
  filteredStores: Store[] = [];
  
  // Filters
  searchQuery: string = '';
  selectedCity: string = 'الكل';
  selectedCategory: string = 'الكل';
  selectedStatus: string = 'الكل';

  // Modal States
  isDetailsModalOpen = false;
  selectedStore: Store | null = null;

  isActionModalOpen = false;
  actionType: 'رفض' | 'إيقاف' | null = null;
  actionForm!: FormGroup;

  // Filter Options
  citiesList = ['صنعاء', 'عدن', 'تعز', 'المكلا', 'إب', 'الحديدة'];
  categoriesList = ['مطاعم ومقاهي', 'إلكترونيات', 'صحة وطب', 'سيارات ومركبات', 'ملابس وأزياء'];

<<<<<<< HEAD
  constructor(private fb: FormBuilder) {}
=======
  constructor(private fb: FormBuilder, private authService: AuthService) {}
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

  ngOnInit(): void {
    this.actionForm = this.fb.group({
      reason: ['', [Validators.required, Validators.minLength(10)]]
    });
    this.loadMockData();
  }

  loadMockData(): void {
    this.stores = [
      {
        id: 1,
        logo: 'https://ui-avatars.com/api/?name=برجر+كينج&background=ef4444&color=fff',
        name: 'برجر تايم',
        ownerName: 'أحمد سعيد',
        category: 'مطاعم ومقاهي',
        city: 'صنعاء',
        status: 'نشطة',
        description: 'مطعم يقدم أشهى أنواع البرجر والوجبات السريعة بأعلى معايير الجودة العالمية.',
        address: 'شارع حدة، بجوار مركز الكميم',
        images: [
          'https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=200&fit=crop',
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop'
        ],
        stats: { adsCount: 12, viewsCount: 15400, rating: 4.8 },
        createdAt: '2023-05-12'
      },
      {
        id: 2,
        logo: 'https://ui-avatars.com/api/?name=تك+زون&background=3b82f6&color=fff',
        name: 'تك زون للإلكترونيات',
        ownerName: 'خالد عبدالله',
        category: 'إلكترونيات',
        city: 'عدن',
        status: 'قيد المراجعة',
        description: 'متجر متخصص ببيع أحدث الأجهزة الذكية وملحقاتها بأسعار منافسة.',
        address: 'كريتر، الشارع العام',
        images: [
          'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=300&h=200&fit=crop'
        ],
        stats: { adsCount: 0, viewsCount: 0, rating: 0 },
        createdAt: '2023-11-20'
      },
      {
        id: 3,
        logo: 'https://ui-avatars.com/api/?name=عيادة+الشفاء&background=10b981&color=fff',
        name: 'مجمع النور الطبي',
        ownerName: 'د. سمير علي',
        category: 'صحة وطب',
        city: 'تعز',
        status: 'موقوفة',
        description: 'مجمع طبي متكامل يضم كافة التخصصات الطبية بأجهزة حديثة وكادر طبي مميز.',
        address: 'الحوبان، بجوار جولة القصر',
        images: [
          'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=300&h=200&fit=crop',
          'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&h=200&fit=crop'
        ],
        stats: { adsCount: 5, viewsCount: 3200, rating: 4.5 },
        createdAt: '2022-08-30'
      },
      {
        id: 4,
        logo: 'https://ui-avatars.com/api/?name=معرض+السيارات&background=8b5cf6&color=fff',
        name: 'معرض الأناقة للسيارات',
        ownerName: 'محمد سالم',
        category: 'سيارات ومركبات',
        city: 'المكلا',
        status: 'نشطة',
        description: 'أكبر معرض سيارات في المنطقة لبيع وشراء السيارات الحديثة.',
        address: 'طريق المطار الرئيسي',
        images: [],
        stats: { adsCount: 25, viewsCount: 45000, rating: 4.9 },
        createdAt: '2021-02-14'
      },
      {
        id: 5,
        logo: 'https://ui-avatars.com/api/?name=محل+أزياء&background=ec4899&color=fff',
        name: 'بوتيك الأناقة',
        ownerName: 'فاطمة محمد',
        category: 'ملابس وأزياء',
        city: 'صنعاء',
        status: 'قيد المراجعة',
        description: 'أحدث صيحات الموضة النسائية والرجالية بأرقى الماركات.',
        address: 'شارع الزبيري',
        images: [
          'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=200&fit=crop'
        ],
        stats: { adsCount: 2, viewsCount: 50, rating: 0 },
        createdAt: '2023-11-28'
      }
    ];
    this.filterData();
  }

  // Filtering Logic
  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.filterData();
  }

  onFilterChange(): void {
    this.filterData();
  }

  filterData(): void {
    this.filteredStores = this.stores.filter(store => {
      const matchSearch = store.name.toLowerCase().includes(this.searchQuery) || store.ownerName.toLowerCase().includes(this.searchQuery);
      const matchCity = this.selectedCity === 'الكل' || store.city === this.selectedCity;
      const matchCategory = this.selectedCategory === 'الكل' || store.category === this.selectedCategory;
      const matchStatus = this.selectedStatus === 'الكل' || store.status === this.selectedStatus;
      
      return matchSearch && matchCity && matchCategory && matchStatus;
    });
  }

  // Quick Action Buttons
  approveStore(store: Store): void {
    store.status = 'نشطة';
    this.filterData();
    // Later: Call API
  }

  activateStore(store: Store): void {
    store.status = 'نشطة';
    this.filterData();
    // Later: Call API
  }

  // Details Modal
  openDetails(store: Store): void {
    this.selectedStore = store;
    this.isDetailsModalOpen = true;
  }

  closeDetails(): void {
    this.isDetailsModalOpen = false;
    this.selectedStore = null;
  }

  // Reject / Suspend Modal Flow
  openActionModal(store: Store, action: 'رفض' | 'إيقاف'): void {
    this.selectedStore = store;
    this.actionType = action;
    this.actionForm.reset();
    this.isActionModalOpen = true;
  }

  closeActionModal(): void {
    this.isActionModalOpen = false;
    this.actionType = null;
    // Keep selectedStore if we just closed it over details modal
    // But if details wasn't open, we should clear. 
    // Actually safe to keep if details is still open.
  }

  submitAction(): void {
    if (this.actionForm.invalid) {
      this.actionForm.markAllAsTouched();
      return;
    }

    if (this.selectedStore && this.actionType) {
      // Apply status change
      if (this.actionType === 'رفض') {
        // Technically a rejection could mean changing status to 'مرفوضة' or deleting. 
        // We'll just map it to 'موقوفة' or remove it. Let's make it 'موقوفة' for history.
        this.selectedStore.status = 'موقوفة';
      } else if (this.actionType === 'إيقاف') {
        this.selectedStore.status = 'موقوفة';
      }

      const reason = this.actionForm.value.reason;
      console.log(`Action: ${this.actionType} applied to Store ${this.selectedStore.name}. Reason: ${reason}`);
      
      this.filterData();
      this.closeActionModal();
      
      // Auto close details if open
      if (this.isDetailsModalOpen) {
        this.closeDetails();
      }
    }
  }
}
