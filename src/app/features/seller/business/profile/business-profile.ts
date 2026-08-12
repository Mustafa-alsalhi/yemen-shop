import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-business-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './business-profile.html',
  styleUrl: './business-profile.css',
})
export class BusinessProfile {
  profileForm: FormGroup;
  
  daysOfWeek = [
    { id: 'sat', name: 'السبت' },
    { id: 'sun', name: 'الأحد' },
    { id: 'mon', name: 'الاثنين' },
    { id: 'tue', name: 'الثلاثاء' },
    { id: 'wed', name: 'الأربعاء' },
    { id: 'thu', name: 'الخميس' },
    { id: 'fri', name: 'الجمعة' },
  ];

  isSaving = signal(false);
  showToast = signal(false);

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      // Basic Info
      name: ['مؤسسة الأفق للتجارة', Validators.required],
      description: ['مؤسسة رائدة في مجال التجارة الإلكترونية وتقديم الحلول التقنية للشركات الصغيرة والمتوسطة.', Validators.required],
      category: ['تجارة التجزئة', Validators.required],
      
      // Contact Info
      phone: ['0501234567', Validators.required],
      email: ['contact@alofoq.com', [Validators.required, Validators.email]],
      address: ['الرياض، المملكة العربية السعودية'],
      
      // Social Links
      facebook: [''],
      instagram: ['alofoq_store'],
      x: ['alofoq'],
      youtube: [''],
      whatsapp: ['0501234567'],
    });

    // Working Hours Form Controls (simplified for mock)
    this.daysOfWeek.forEach(day => {
      this.profileForm.addControl(`isOpen_${day.id}`, this.fb.control(day.id !== 'fri'));
      this.profileForm.addControl(`open_${day.id}`, this.fb.control('09:00'));
      this.profileForm.addControl(`close_${day.id}`, this.fb.control('17:00'));
    });
  }

  getControl(name: string) {
    return this.profileForm.get(name);
  }

  saveForm() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    
    this.isSaving.set(true);
    
    // Mock save delay
    setTimeout(() => {
      this.isSaving.set(false);
      this.showToast.set(true);
      
      // Hide toast after 3s
      setTimeout(() => {
        this.showToast.set(false);
      }, 3000);
    }, 1000);
  }
}
