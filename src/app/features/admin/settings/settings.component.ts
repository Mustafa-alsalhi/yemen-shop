import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent implements OnInit {
  settingsForm!: FormGroup;
  activeTab: 'general' | 'ads' | 'system' | 'social' = 'general';
  isSaving: boolean = false;
  
  // Mock image preview
  logoPreview: string = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockSettings();
  }

  initForm(): void {
    this.settingsForm = this.fb.group({
      // General Settings
      platformName: ['', [Validators.required, Validators.minLength(3)]],
      officialEmail: ['', [Validators.required, Validators.email]],
      supportPhone: ['', [Validators.required, Validators.pattern('^[0-9+]+$')]],
      
      // Social Media Links
      facebookLink: [''],
      twitterLink: [''],
      tiktokLink: [''],
      instagramLink: [''],
      youtubeLink: [''],
      whatsappNumber: [''],
      
      // Ads & Business Settings
      requireManualReview: [true],
      maxAdImages: [10, [Validators.required, Validators.min(1), Validators.max(50)]],
      daysBeforeExpiry: [30, [Validators.required, Validators.min(5), Validators.max(365)]],
      
      // System & Security Settings
      maintenanceMode: [false],
      maintenanceMessage: ['']
    });
  }

  loadMockSettings(): void {
    // Basic mock data
    const mockData = {
      platformName: 'اليمن شوب للخدمات',
      officialEmail: 'info@yemenshop.null',
      supportPhone: '+967700000000',
      facebookLink: 'https://facebook.com/yemenshop',
      twitterLink: 'https://twitter.com/yemenshop',
      tiktokLink: 'https://tiktok.com/@yemenshop',
      instagramLink: 'https://instagram.com/yemenshop',
      youtubeLink: 'https://youtube.com/c/yemenshop',
      whatsappNumber: '+967770000000',
      requireManualReview: true,
      maxAdImages: 10,
      daysBeforeExpiry: 30,
      maintenanceMode: false,
      maintenanceMessage: 'عذراً، الموقع تحت الصيانة المجدولة حالياً وسيتم إعادته للعمل قريباً.'
    };
    
    this.settingsForm.patchValue(mockData);
    this.logoPreview = 'https://ui-avatars.com/api/?name=YS&background=0F766E&color=fff&size=128';
  }

  switchTab(tab: 'general' | 'ads' | 'system' | 'social'): void {
    this.activeTab = tab;
  }

  onLogoChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Create object URL for local preview without backend
      this.logoPreview = URL.createObjectURL(file);
      // In a real app we would patch the file object into form or upload it separately
    }
  }

  saveSettings(): void {
    if (this.settingsForm.invalid) {
      this.settingsForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    
    // Simulate API Call delay
    setTimeout(() => {
      this.isSaving = false;
      // In a real app we'd display a toaster or snackbar here
      alert('تم حفظ إعدادات النظام بنجاح!');
    }, 1500);
  }
}
