import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '../../../core/services/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe, ReactiveFormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent implements OnInit {
  currentYear = new Date().getFullYear();
  newsletterForm!: FormGroup;
  subscribeMessage = '';
  isSuccessMessage = false;

  socialLinks = {
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me/1234567890',
    twitter: 'https://twitter.com'
  };

  appLinks = {
    googlePlay: 'https://play.google.com/store',
    appStore: 'https://www.apple.com/app-store/'
  };

  constructor(
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  selectCategory(categoryId: string): void {
    this.router.navigate(['/category', categoryId]);
  }

  onSubscribe(): void {
    if (this.newsletterForm.invalid) {
      this.subscribeMessage = 'الرجاء إدخال بريد إلكتروني صحيح.';
      this.isSuccessMessage = false;
      return;
    }

    // Mock API call
    this.subscribeMessage = 'تم الاشتراك بنجاح! شكراً لك.';
    this.isSuccessMessage = true;
    this.newsletterForm.reset();

    setTimeout(() => {
      this.subscribeMessage = '';
    }, 4000);
  }
}
