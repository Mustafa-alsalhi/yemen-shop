import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

interface PromotionalBanner {
  id: string;
  imageUrl: string;
  placement: 'slider' | 'sidebar' | 'center';
  redirectUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

@Component({
  selector: 'app-banners',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './banners.component.html',
  styleUrl: './banners.component.css'
})
export class BannersComponent implements OnInit {

  banners: PromotionalBanner[] = [];
  filteredBanners: PromotionalBanner[] = [];

  // Filters
  filterPlacement: string = 'all';
  filterStatus: string = 'all';

  // Modals
  isModalOpen: boolean = false;
  editingBannerId: string | null = null;
  bannerForm!: FormGroup;
  uploadedImagePreview: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.bannerForm = this.fb.group({
      imageUrl: ['', Validators.required],
      redirectUrl: ['', Validators.required],
      placement: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      isActive: [true]
    });
  }

  loadMockData(): void {
    this.banners = [
      {
        id: 'B01',
        imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop',
        placement: 'slider',
        redirectUrl: 'https://yemenshop.null/store/offers',
        startDate: '2024-03-01',
        endDate: '2024-05-30',
        isActive: true
      },
      {
        id: 'B02',
        imageUrl: 'https://images.unsplash.com/photo-1542484501-c88f7e2d7e00?q=80&w=800&auto=format&fit=crop',
        placement: 'sidebar',
        redirectUrl: 'https://yemenshop.null/ad/1005',
        startDate: '2024-03-15',
        endDate: '2024-04-15',
        isActive: true
      },
      {
        id: 'B03',
        imageUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop',
        placement: 'center',
        redirectUrl: 'https://yemenshop.null/services',
        startDate: '2024-01-01',
        endDate: '2024-02-28',
        isActive: false // expired simulation
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredBanners = this.banners.filter(b => {
      let filterP = true;
      let filterS = true;

      if (this.filterPlacement !== 'all') {
        filterP = b.placement === this.filterPlacement;
      }

      const todayTimestamp = new Date().getTime();
      const endTimestamp = new Date(b.endDate).getTime();
      const isExpired = endTimestamp < todayTimestamp;

      if (this.filterStatus !== 'all') {
        if (this.filterStatus === 'active') {
          filterS = b.isActive && !isExpired;
        } else if (this.filterStatus === 'disabled') {
          filterS = !b.isActive;
        } else if (this.filterStatus === 'expired') {
          filterS = isExpired;
        }
      }

      return filterP && filterS;
    });
  }

  getPlacementName(p: string): string {
    const pNames: Record<string, string> = {
      'slider': 'السلايدر الرئيسي',
      'sidebar': 'الشريط الجانبي',
      'center': 'وسط الصفحة'
    };
    return pNames[p] || 'غير معروف';
  }

  toggleBannerStatus(banner: PromotionalBanner): void {
    banner.isActive = !banner.isActive;
  }

  deleteBanner(id: string): void {
    if(confirm('هل تريد فعلاً حذف هذا البنر الإعلاني نهائياً؟')) {
       this.banners = this.banners.filter(b => b.id !== id);
       this.applyFilters();
    }
  }

  // --- Modal Logics ---
  openModal(banner: PromotionalBanner | null = null): void {
    if (banner) {
      this.editingBannerId = banner.id;
      this.uploadedImagePreview = banner.imageUrl;
      this.bannerForm.patchValue({
        imageUrl: banner.imageUrl,
        redirectUrl: banner.redirectUrl,
        placement: banner.placement,
        startDate: banner.startDate,
        endDate: banner.endDate,
        isActive: banner.isActive
      });
    } else {
      this.editingBannerId = null;
      this.uploadedImagePreview = null;
      this.bannerForm.reset({ isActive: true });
    }
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onImageUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.uploadedImagePreview = URL.createObjectURL(file);
      this.bannerForm.patchValue({ imageUrl: this.uploadedImagePreview });
    }
  }

  saveBanner(): void {
    if (this.bannerForm.invalid) {
      this.bannerForm.markAllAsTouched();
      return;
    }
    
    const formData = this.bannerForm.value;

    if (this.editingBannerId) {
      const idx = this.banners.findIndex(b => b.id === this.editingBannerId);
      if (idx !== -1) {
        this.banners[idx] = { ...this.banners[idx], ...formData };
      }
    } else {
      const newB: PromotionalBanner = {
        id: 'B' + Math.floor(Math.random() * 900 + 100),
        ...formData
      };
      this.banners.unshift(newB);
    }

    this.applyFilters();
    this.closeModal();
  }
}
