import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { BusinessLocationPickerComponent } from '../business-location-picker/business-location-picker.component';

interface MockUser {
  id: string;
  name: string;
  email: string;
}

interface MockLocation {
  id: string;
  name: string;
}

interface MockBusinessCategory {
  id: string;
  name: string;
}

@Component({
  selector: 'app-create-business',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BusinessLocationPickerComponent],
  templateUrl: './create-business.component.html',
  styleUrl: './create-business.component.css'
})
export class CreateBusinessComponent implements OnInit {

  businessForm!: FormGroup;
  isSaving: boolean = false;
  
  // Data lists
  users: MockUser[] = [];
  cities: MockLocation[] = [];
  categories: MockBusinessCategory[] = [];
  
  // Images Support
  logoPreview: string | null = null;
  coverPreview: string | null = null;

  // Verification Documents
  crPreview: string | null = null; // Commercial Register
  idPreview: string | null = null; // ID / Passport

  constructor(private fb: FormBuilder, private location: Location) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.businessForm = this.fb.group({
      ownerId: ['', Validators.required],
      businessName: ['', [Validators.required, Validators.minLength(3)]],
      categoryId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
      cityId: ['', Validators.required],
      address: ['', Validators.required],
      latitude: ['', Validators.required],
      longitude: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{9,15}$')]],
    });
  }

  loadMockData(): void {
    this.users = [
      { id: 'U301', name: 'أحمد عبدالله', email: 'ahmed@example.com' },
      { id: 'U302', name: 'محمد صالح', email: 'mohammed@example.com' },
      { id: 'U303', name: 'ياسر علي', email: 'yasser@example.com' }
    ];

    this.cities = [
      { id: 'C10', name: 'صنعاء' },
      { id: 'C11', name: 'عدن' },
      { id: 'C12', name: 'تعز' },
      { id: 'C13', name: 'حضرموت' }
    ];

    this.categories = [
      { id: 'BC1', name: 'معارض السيارات' },
      { id: 'BC2', name: 'المكاتب العقارية' },
      { id: 'BC3', name: 'متاجر الإلكترونيات' },
      { id: 'BC4', name: 'الخدمات العامة' }
    ];
  }

  goBack(): void {
    this.location.back();
  }

  onLogoUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.logoPreview = URL.createObjectURL(file);
    }
  }

  onCoverUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.coverPreview = URL.createObjectURL(file);
    }
  }

  removeLogo(event: Event): void {
    event.stopPropagation();
    this.logoPreview = null;
  }

  removeCover(event: Event): void {
    event.stopPropagation();
    this.coverPreview = null;
  }

  onCrUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.crPreview = URL.createObjectURL(file);
    }
  }

  onIdUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.idPreview = URL.createObjectURL(file);
    }
  }

  removeCr(event: Event): void {
    event.stopPropagation();
    this.crPreview = null;
  }

  removeId(event: Event): void {
    event.stopPropagation();
    this.idPreview = null;
  }

  saveBusiness(): void {
    if (this.businessForm.invalid) {
      this.businessForm.markAllAsTouched();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    if (!this.logoPreview) {
      alert("يرجى إرفاق شعار المنشأة كحد أدنى.");
      return;
    }

    if (!this.idPreview) {
      alert("لأغراض الموثوقية والمصداقية، إرفاق صورة هوية المالك أو البطاقة الوطنية إلزامي.");
      return;
    }

    this.isSaving = true;

    // Simulate API call
    setTimeout(() => {
      this.isSaving = false;
      alert('تم إنشاء واعتماد المنشأة التجارية بنجاح!');
      this.goBack();
    }, 1500);
  }

  onLocationSelected(locationData: {lat: number, lng: number, address: string}): void {
    this.businessForm.patchValue({
      latitude: locationData.lat,
      longitude: locationData.lng,
      address: locationData.address
    });
  }

}
