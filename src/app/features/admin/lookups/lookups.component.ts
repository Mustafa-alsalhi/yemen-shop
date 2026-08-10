import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

interface Region {
  id: string;
  nameAr: string;
  nameEn?: string;
  isActive: boolean;
}

interface AdAttribute {
  id: string;
  name: string;
  inputType: 'text' | 'number' | 'dropdown' | 'boolean';
  category: string;
}

@Component({
  selector: 'app-lookups',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './lookups.component.html',
  styleUrl: './lookups.component.css'
})
export class LookupsComponent implements OnInit {
  
  activeTab: 'regions' | 'attributes' = 'regions';

  // Data Arrays
  regions: Region[] = [];
  attributes: AdAttribute[] = [];
  
  // Modals & Forms
  isRegionModalOpen = false;
  isAttrModalOpen = false;
  
  regionForm!: FormGroup;
  attrForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForms();
    this.loadMockData();
  }

  initForms(): void {
    this.regionForm = this.fb.group({
      nameAr: ['', [Validators.required, Validators.minLength(2)]],
      nameEn: [''],
      isActive: [true]
    });

    this.attrForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      inputType: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  loadMockData(): void {
    this.regions = [
      { id: 'R1', nameAr: 'صنعاء', nameEn: 'Sanaa', isActive: true },
      { id: 'R2', nameAr: 'عدن', nameEn: 'Aden', isActive: true },
      { id: 'R3', nameAr: 'تعز', nameEn: 'Taiz', isActive: true },
      { id: 'R4', nameAr: 'إب', nameEn: 'Ibb', isActive: false }
    ];

    this.attributes = [
      { id: 'A1', name: 'اللون الخارجي', inputType: 'dropdown', category: 'السيارات والمركبات' },
      { id: 'A2', name: 'سنة الصنع', inputType: 'number', category: 'السيارات والمركبات' },
      { id: 'A3', name: 'المساحة (متر مربع)', inputType: 'number', category: 'العقارات' },
      { id: 'A4', name: 'يوجد مصعد', inputType: 'boolean', category: 'العقارات' },
      { id: 'A5', name: 'نوع المعالج', inputType: 'text', category: 'الالكترونيات' }
    ];
  }

  switchTab(tab: 'regions' | 'attributes'): void {
    this.activeTab = tab;
  }

  // --- Region Logic ---
  openRegionModal(): void {
    this.regionForm.reset({ isActive: true });
    this.isRegionModalOpen = true;
  }

  closeRegionModal(): void {
    this.isRegionModalOpen = false;
  }

  saveRegion(): void {
    if(this.regionForm.invalid) {
      this.regionForm.markAllAsTouched();
      return;
    }
    const newRegion: Region = {
      id: 'R' + Math.floor(Math.random() * 900 + 100),
      ...this.regionForm.value
    };
    this.regions.unshift(newRegion);
    this.closeRegionModal();
  }

  toggleRegionStatus(region: Region): void {
    region.isActive = !region.isActive;
  }

  // --- Attribute Logic ---
  openAttrModal(): void {
    this.attrForm.reset({ inputType: '', category: '' });
    this.isAttrModalOpen = true;
  }

  closeAttrModal(): void {
    this.isAttrModalOpen = false;
  }

  saveAttribute(): void {
    if(this.attrForm.invalid) {
      this.attrForm.markAllAsTouched();
      return;
    }
    const newAttr: AdAttribute = {
      id: 'A' + Math.floor(Math.random() * 900 + 100),
      ...this.attrForm.value
    };
    this.attributes.unshift(newAttr);
    this.closeAttrModal();
  }

  getTypeLabel(type: string): string {
    const types: Record<string, string> = {
      'text': 'نص (Text)',
      'number': 'رقم (Number)',
      'dropdown': 'قائمة منسدلة (Dropdown)',
      'boolean': 'نعم / لا (Boolean)'
    };
    return types[type] || type;
  }
}
