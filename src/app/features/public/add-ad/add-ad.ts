import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../shared/header/header';
import { FooterComponent } from '../../../shared/footer/footer';

@Component({
  selector: 'app-add-ad',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './add-ad.html',
  styleUrl: './add-ad.css',
})
export class AddAd implements OnInit {
  isDarkMode = false;

  adForm!: FormGroup;
  previewImages: { url: string; name: string }[] = [];
  imageMismatchError: string | null = null;

  cities: string[] = [
    'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
    'حضرموت (المكلا)', 'ذمار', 'عمران', 'مأرب', 'صعدة',
  ];

  categories = [
    { id: 'vehicles', name: 'مركبات', icon: '🚗' },
    { id: 'real-estate', name: 'عقارات', icon: '🏢' },
    { id: 'general', name: 'عام / إلكترونيات', icon: '📱' },
    { id: 'lost-found', name: 'مفقودات', icon: '🔍' },
    { id: 'stores', name: 'متاجر', icon: '🏪' },
  ];

  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.adForm = this.fb.group({
      category: ['vehicles', Validators.required],
      title: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0)]],
      city: ['صنعاء', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      images: [[], Validators.required],
    });
  }

  selectCategory(catId: string): void {
    this.adForm.get('category')?.setValue(catId);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    Array.from(input.files).forEach((file) => {
      if (this.previewImages.length >= 5) return;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewImages.push({ url: e.target.result, name: file.name });
        this.adForm.get('images')?.setValue(this.previewImages.map(img => img.url));
        this.adForm.get('images')?.updateValueAndValidity();
      };
      reader.readAsDataURL(file);
    });
    input.value = '';
  }

  removeImage(index: number): void {
    this.previewImages.splice(index, 1);
    this.adForm.get('images')?.setValue(this.previewImages.map(img => img.url));
    this.adForm.get('images')?.updateValueAndValidity();
    if (this.previewImages.length === 0) {
      this.imageMismatchError = null;
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.adForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  closeModal(): void {
    this.router.navigate(['/home']);
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  onSubmit(): void {
    if (!this.adForm.valid) {
      this.adForm.markAllAsTouched();
      return;
    }

    const newAd = {
      id: Date.now(),
      title: this.adForm.value.title,
      price: this.adForm.value.price,
      city: this.adForm.value.city,
      category: this.adForm.value.category,
      images: this.previewImages.map(img => img.url),
      activeImageIndex: 0,
      publisherName: 'مستخدم جديد',
      userType: 'personal',
      viewsCount: 0,
      isFollowing: false,
      isFavorite: false,
      timeAgo: 'الآن',
      description: this.adForm.value.description,
    };

    // Submit API call should go here.
    alert('🎉 تم نشر إعلانك بنجاح على منصة اليمن شوب!');
    this.adForm.reset();
    this.previewImages = [];
    this.imageMismatchError = null;
    this.router.navigate(['/home']);
  }
}
