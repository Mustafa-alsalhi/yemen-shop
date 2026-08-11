import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../core/services/translation.service';

interface PromoBanner {
  id: number;
  imageUrl: string;
  targetUrl: string;
  altText: string;
}

@Component({
  selector: 'app-special-offers-viewer',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './special-offers-viewer.html',
  styleUrl: './special-offers-viewer.css'
})
export class SpecialOffersViewerComponent {
  selectedImage: string | null = null;
  
  openImage(url: string, event: Event): void {
    event.preventDefault();
    this.selectedImage = url;
  }

  closeImage(): void {
    this.selectedImage = null;
  }

  banners: PromoBanner[] = [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
      targetUrl: '/category/electronics',
      altText: 'عروض الإلكترونيات'
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
      targetUrl: '/category/fashion',
      altText: 'خصومات الأزياء'
    },
    {
      id: 3,
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      targetUrl: '/category/furniture',
      altText: 'عروض الأثاث'
    }
  ];
}
