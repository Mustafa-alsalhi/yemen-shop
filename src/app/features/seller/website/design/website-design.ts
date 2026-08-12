import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-website-design',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './website-design.html',
  styleUrl: './website-design.css'
})
export class WebsiteDesign {
  designForm: FormGroup;
  activeTab = signal('templates');
  
  templates = [
    { id: 't1', name: 'الكلاسيكي', active: true, image: 'https://placehold.co/150x100/1A365D/FFF?text=Classic' },
    { id: 't2', name: 'الحديث', active: false, image: 'https://placehold.co/150x100/0ea5e9/FFF?text=Modern' },
    { id: 't3', name: 'الإبداعي', active: false, image: 'https://placehold.co/150x100/10B981/FFF?text=Creative' },
  ];

  colors = ['#1A365D', '#0ea5e9', '#10B981', '#F59E0B', '#EF4444', '#0F172A'];

  fonts = ['Cairo', 'Tajawal', 'Almarai', 'Changa', 'Readex Pro'];

  constructor(private fb: FormBuilder) {
    this.designForm = this.fb.group({
      templateId: ['t1'],
      primaryColor: ['#1A365D'],
      secondaryColor: ['#0ea5e9'],
      fontFamily: ['Cairo'],
      headerStyle: ['sticky'],
      showFooter: [true],
      buttonStyle: ['rounded'],
    });

    this.designForm.valueChanges.subscribe(val => {
      // Logic to update live preview state goes here
    });
  }

  selectTemplate(id: string) {
    this.templates.forEach(t => t.active = t.id === id);
    this.designForm.patchValue({ templateId: id });
  }

  selectColor(type: 'primary' | 'secondary', color: string) {
    if (type === 'primary') this.designForm.patchValue({ primaryColor: color });
    else this.designForm.patchValue({ secondaryColor: color });
  }

  saveDesign() {
    // Mock save
    alert('تم حفظ إعدادات التصميم بنجاح');
  }

  get activeTemplateName() {
    return this.templates.find(t => t.active)?.name || 'الكلاسيكي';
  }
}

