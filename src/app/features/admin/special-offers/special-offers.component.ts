import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface PromoOffer {
  id: string;
  imageUrl: string;
  targetUrl: string;
  altText: string;
}

@Component({
  selector: 'app-special-offers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './special-offers.component.html',
  styleUrl: './special-offers.component.css'
})
export class SpecialOffersComponent implements OnInit {
  offers: PromoOffer[] = [];
  
  // Modal State
  isModalOpen = false;
  offerForm!: FormGroup;
  editingId: string | null = null;
  imagePreview: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.offerForm = this.fb.group({
      imageUrl: ['', Validators.required],
      targetUrl: [''],
      altText: ['عرض ترويجي', Validators.required]
    });
  }

  loadMockData(): void {
    this.offers = [
      {
        id: 'O1',
        imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
        targetUrl: '/category/electronics',
        altText: 'عروض الإلكترونيات'
      },
      {
        id: 'O2',
        imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
        targetUrl: '/category/fashion',
        altText: 'خصومات الأزياء'
      },
      {
        id: 'O3',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
        targetUrl: '/category/furniture',
        altText: 'عروض الأثاث'
      }
    ];
  }

  deleteOffer(id: string): void {
    if (confirm('هل أنت متأكد من حذف هذا العرض (الصورة) نهائياً؟')) {
      this.offers = this.offers.filter(o => o.id !== id);
    }
  }

  openModal(offer?: PromoOffer): void {
    if (offer) {
      this.editingId = offer.id;
      this.imagePreview = offer.imageUrl;
      this.offerForm.patchValue({
        imageUrl: offer.imageUrl,
        targetUrl: offer.targetUrl,
        altText: offer.altText
      });
    } else {
      this.editingId = null;
      this.imagePreview = null;
      this.offerForm.reset({ altText: 'عرض ترويجي' });
    }
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.offerForm.reset();
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.imagePreview = URL.createObjectURL(file);
      this.offerForm.patchValue({ imageUrl: this.imagePreview });
    }
  }

  saveOffer(): void {
    if (this.offerForm.invalid) {
      this.offerForm.markAllAsTouched();
      return;
    }

    const val = this.offerForm.value;

    if (this.editingId) {
      const idx = this.offers.findIndex(o => o.id === this.editingId);
      if (idx > -1) {
        this.offers[idx] = { ...this.offers[idx], ...val };
      }
    } else {
      const newOffer: PromoOffer = {
        id: Math.random().toString(36).substr(2, 9),
        imageUrl: val.imageUrl,
        targetUrl: val.targetUrl,
        altText: val.altText
      };
      this.offers.unshift(newOffer);
    }

    this.closeModal();
  }
}
