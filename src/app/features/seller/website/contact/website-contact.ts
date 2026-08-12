import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-website-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './website-contact.html',
  styleUrl: './website-contact.css'
})
export class WebsiteContact {
  contactForm: FormGroup;
  isSaving = signal(false);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      pageTitle: ['تواصل معنا', Validators.required],
      pageSubtitle: ['نحن هنا للإجابة على استفساراتك وتقديم الدعم اللازم'],
      email: ['info@al-ufuq.com', [Validators.required, Validators.email]],
      phone: ['+966 50 123 4567', Validators.required],
      address: ['الرياض - شارع الملك فهد - مبنى الأفق التجاري'],
      whatsapp: ['+966 50 123 4567'],
      mapUrl: ['https://www.google.com/maps/embed?pb=!1m18...']
    });
  }

  saveContent() {
    if (this.contactForm.valid) {
      this.isSaving.set(true);
      setTimeout(() => {
        this.isSaving.set(false);
      }, 1000);
    }
  }
}
