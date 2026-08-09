import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

interface PackageModel {
  id: string;
  name: string;
  type: 'ad_boost' | 'business_sub';
  price: number;
  durationDays: number;
  description: string;
  isActive: boolean;
}

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.css'
})
export class PackagesComponent implements OnInit {

  packages: PackageModel[] = [];
  filteredPackages: PackageModel[] = [];

  // Filters
  searchTerm: string = '';
  activeFilter: 'all' | 'ad_boost' | 'business_sub' = 'all';

  // Modal State
  isModalOpen: boolean = false;
  editingPackageId: string | null = null;
  packageForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.packageForm = this.fb.group({
      type: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: ['', [Validators.required, Validators.min(0)]],
      durationDays: ['', [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      isActive: [true]
    });
  }

  loadMockData(): void {
    this.packages = [
      {
        id: 'PKG_01',
        name: 'إعلان ذهبي',
        type: 'ad_boost',
        price: 50,
        durationDays: 7,
        description: 'تثبيت الإعلان في أعلى القوائم الرئيسية وفي نتائج البحث المتقدمة لضمان أقصى عدد من المشاهدات.',
        isActive: true
      },
      {
        id: 'PKG_02',
        name: 'التاجر الماسي',
        type: 'business_sub',
        price: 300,
        durationDays: 30,
        description: 'اشتراك شهري يسمح للمنشأة بنشر عدد غير محدود من الإعلانات، إضافة إلى لوحة إحصائيات متقدمة وحساب موثق.',
        isActive: true
      },
      {
        id: 'PKG_03',
        name: 'تنشيط سريع',
        type: 'ad_boost',
        price: 15,
        durationDays: 3,
        description: 'إعادة إعلانك إلى الصفحة الأولى كأنه جديد لزيادة المبيعات الفورية وتنشيط العروض الراكدة.',
        isActive: false
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredPackages = this.packages.filter(pkg => {
      // 1. Text Search Filter
      const matchSearch = pkg.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      // 2. Tab Filter
      if (this.activeFilter !== 'all' && pkg.type !== this.activeFilter) return false;

      return matchSearch;
    });
  }

  setFilter(filter: 'all' | 'ad_boost' | 'business_sub'): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  getTypeName(type: string): string {
    return type === 'ad_boost' ? 'باقة تمييز إعلان' : 'اشتراك منشأة تجارية';
  }

  toggleStatus(pkg: PackageModel): void {
    pkg.isActive = !pkg.isActive;
  }

  openModal(pkg: PackageModel | null = null): void {
    if (pkg) {
      this.editingPackageId = pkg.id;
      this.packageForm.patchValue({ ...pkg });
    } else {
      this.editingPackageId = null;
      this.packageForm.reset({ isActive: true });
    }
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  deletePackage(id: string): void {
    if(confirm('هل أنت متأكد من حذف هذه الباقة؟ سيؤثر هذا الإجراء على المستخدمين المشتركين بها مستقبلاً.')) {
      this.packages = this.packages.filter(p => p.id !== id);
      this.applyFilters();
    }
  }

  savePackage(): void {
    if (this.packageForm.invalid) {
      this.packageForm.markAllAsTouched();
      return;
    }

    const val = this.packageForm.value;

    if (this.editingPackageId) {
      const idx = this.packages.findIndex(p => p.id === this.editingPackageId);
      if (idx !== -1) {
        this.packages[idx] = { ...this.packages[idx], ...val };
      }
    } else {
      const newPkg: PackageModel = {
        id: 'PKG_' + Math.floor(Math.random() * 9000 + 1000),
        ...val
      };
      this.packages.unshift(newPkg);
    }

    this.applyFilters();
    this.closeModal();
  }
}
