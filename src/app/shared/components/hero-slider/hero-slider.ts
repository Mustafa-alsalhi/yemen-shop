import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface HeroSlide {
  id: number;
  imageUrl: string;
  linkUrl: string;
  altText: string;
}

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-slider.html',
  styleUrl: './hero-slider.css'
})
export class HeroSliderComponent implements OnInit, OnDestroy {
  // Mock Data for promotional banners (No delivery driver logic attached)
  slides: HeroSlide[] = [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
      linkUrl: '/category/electronics',
      altText: 'عروض الإلكترونيات الذهبية'
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1549317661-bc32c5e5c515?auto=format&fit=crop&w=1200&q=80',
      linkUrl: '/category/vehicles',
      altText: 'أحدث السيارات'
    },
    {
      id: 3,
<<<<<<< HEAD
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
=======
      imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80',
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      linkUrl: '/category/all',
      altText: 'اكتشف أقوى العروض'
    }
  ];

  currentIndex: number = 0;
  slideIntervalSeconds: number = 5;
  private intervalId: any;

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  startAutoPlay(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, this.slideIntervalSeconds * 1000);
  }

  stopAutoPlay(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    // Reset timer when manually interacting
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  onHoverEnter(): void {
    this.stopAutoPlay();
  }

  onHoverLeave(): void {
    this.startAutoPlay();
  }

  onSlideClick(url: string): void {
    // Open in same tab natively or route. Given prompt just says link to redirect URL:
    if (url.startsWith('http')) {
      window.open(url, '_blank');
    } else {
      window.location.href = url;
    }
  }
}
