import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-website-about',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './website-about.html',
  styleUrl: './website-about.css'
})
export class WebsiteAbout {
  aboutForm: FormGroup;
  isSaving = signal(false);
  uploadedImage = signal<string | null>('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=300&q=80');

  constructor(private fb: FormBuilder) {
    this.aboutForm = this.fb.group({
      headline: ['من نحن - قصة طموح ونجاح', Validators.required],
      description: ['تأسست مؤسسة الأفق عام ٢٠٢٠ بهدف تقديم حلول تقنية وخدمات مميزة تواكب تطلعات السوق. نسعى دائماً لابتكار أساليب حديثة تلبي احتياجات عملائنا بأعلى معايير الجودة والإتقان.', Validators.required],
      vision: ['أن نكون الخيار الأول والرائد في مجالنا على مستوى الشرق الأوسط بحلول عام ٢٠٣٠.', Validators.required],
      mission: ['تقديم قيمة مضافة حقيقية لعملائنا من خلال خدمات احترافية، مستدامة، وموثوقة تحترم تطلعاتهم وتساهم في نمو أعمالهم.', Validators.required]
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.uploadedImage.set(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage() {
    this.uploadedImage.set(null);
  }

  saveContent() {
    if (this.aboutForm.valid) {
      this.isSaving.set(true);
      setTimeout(() => {
        this.isSaving.set(false);
        // Show success alert logic can go here
      }, 1000);
    }
  }
}
