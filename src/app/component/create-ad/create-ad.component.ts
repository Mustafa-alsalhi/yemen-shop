import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';

interface MockUser {
  id: string;
  name: string;
  type: string;
}

interface MockCategory {
  id: string;
  name: string;
  subcategories: { id: string, name: string }[];
}

@Component({
  selector: 'app-create-ad',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-ad.component.html',
  styleUrl: './create-ad.component.css'
})
export class CreateAdComponent implements OnInit {

  adForm!: FormGroup;
  isPublishing: boolean = false;
  
  // Mock Data
  users: MockUser[] = [];
  categories: MockCategory[] = [];
  selectedCategorySubs: { id: string, name: string }[] = [];
  
  // Media Uploads
  uploadedImages: { url: string; file?: File; isPrimary: boolean }[] = [];

  constructor(private fb: FormBuilder, private location: Location) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();

    // Listen to category changes to load subcategories
    this.adForm.get('categoryId')?.valueChanges.subscribe(catId => {
      this.adForm.get('subCategoryId')?.reset('');
      const cat = this.categories.find(c => c.id === catId);
      this.selectedCategorySubs = cat ? cat.subcategories : [];
    });
  }

  initForm(): void {
    this.adForm = this.fb.group({
      ownerId: ['', Validators.required],
      title: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      categoryId: ['', Validators.required],
      subCategoryId: ['', Validators.required],
      // Dynamic attribute simulation based on prompt requirements
      regionId: ['', Validators.required]
    });
  }

  loadMockData(): void {
    this.users = [
      { id: 'admin', name: 'إعلان تابع لإدارة المنصة', type: 'System' },
      { id: 'U1001', name: 'مؤسسة الأفق للتجارة', type: 'Company' },
      { id: 'U1002', name: 'معرض السيارات الحديثة', type: 'Company' },
      { id: 'U1003', name: 'أحمد عبدالله (مستخدم)', type: 'User' }
    ];

    this.categories = [
      {
        id: 'C1',
        name: 'السيارات والمركبات',
        subcategories: [{ id: 'S11', name: 'سيارات مستعملة للبيع' }, { id: 'S12', name: 'تأجير سيارات' }]
      },
      {
        id: 'C2',
        name: 'العقارات والمنشآت',
        subcategories: [{ id: 'S21', name: 'شقق للإيجار' }, { id: 'S22', name: 'أراضي تجارية' }]
      },
      {
        id: 'C3',
        name: 'أجهزة وإلكترونيات',
        subcategories: [{ id: 'S31', name: 'جوالات وملحقاتها' }, { id: 'S32', name: 'لابتوبات وحواسيب' }]
      }
    ];

    // Simulating one default image
    this.uploadedImages.push({
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=300&auto=format&fit=crop',
      isPrimary: true
    });
  }

  goBack(): void {
    this.location.back();
  }

  // --- Upload Images Logic ---
  onFileChange(event: any): void {
    const files = event.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const objUrl = URL.createObjectURL(file);
        
        // If it's the first image, make it primary automatically
        const isFirst = this.uploadedImages.length === 0;
        this.uploadedImages.push({ url: objUrl, file: file, isPrimary: isFirst });
      }
    }
  }

  setPrimaryImage(index: number): void {
    this.uploadedImages.forEach(img => img.isPrimary = false);
    this.uploadedImages[index].isPrimary = true;
  }

  removeImage(index: number): void {
    const removingPrimary = this.uploadedImages[index].isPrimary;
    this.uploadedImages.splice(index, 1);
    
    // Assign new primary if old primary was removed
    if (removingPrimary && this.uploadedImages.length > 0) {
      this.uploadedImages[0].isPrimary = true;
    }
  }

  publishAd(): void {
    if (this.adForm.invalid || this.uploadedImages.length === 0) {
      this.adForm.markAllAsTouched();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    this.isPublishing = true;
    
    // Simulate submission API call
    setTimeout(() => {
      this.isPublishing = false;
      alert('تم نشر الإعلان بنجاح في المنصة!');
      this.goBack();
    }, 1500);
  }
}
