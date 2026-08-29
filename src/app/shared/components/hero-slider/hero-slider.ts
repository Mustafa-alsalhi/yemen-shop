import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface HeroSlide {
  id: number;
  imageUrl: string;
  linkUrl: string;
  altText: string;
}

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
      imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80',
      linkUrl: '/category/all',
      altText: 'اكتشف أقوى العروض'
    }
  ];

  currentIndex: number = 0;
  slideIntervalSeconds: number = 5;
  private intervalId: any;
  
  // Search state
  searchQuery = '';
  selectedCity = 'كل المدن';
  selectedCategory = 'كل الأقسام';
  activeDropdown: string | null = null;
  
  cities = ['صنعاء', 'عَدَن', 'تَعِز', 'الحديدة', 'إب', 'المكلا'];
  categories = [
    { 
      name: 'مركبات', 
      icon: 'directions_car',
      subs: ['سيارات للبيع', 'سيارات للإيجار', 'دراجات نارية', 'قطع غيار واكسسوارات']
    },
    { 
      name: 'عقارات', 
      icon: 'home',
      subs: ['شقق للإيجار', 'شقق للبيع', 'أراضي ومزارع', 'محلات ومكاتب']
    },
    { 
      name: 'هواتف', 
      icon: 'smartphone',
      subs: ['آبل - آيفون', 'سامسونج', 'شاومي/هواوي', 'ساعات ذكية']
    },
    { 
      name: 'إلكترونيات', 
      icon: 'computer',
      subs: ['لابتوب وكمبيوتر', 'شاشات وبروجكتور', 'أجهزة منزلية', 'أجهزة ألعاب']
    },
    { 
      name: 'وظائف', 
      icon: 'work',
      subs: ['وظائف شاغرة', 'باحثين عن عمل', 'خدمات أعمال']
    }
  ];

  activeCategorySubs: string[] = [];
  selectedSubCategory = '';


  constructor(private router: Router) {}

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
    if (url.startsWith('http')) {
      window.open(url, '_blank');
    } else {
      window.location.href = url;
    }
  }

  // --- Search Bar Behavior ---
  toggleDropdown(type: string): void {
    if (this.activeDropdown === type) {
      this.activeDropdown = null;
      this.activeCategorySubs = [];
    } else {
      this.activeDropdown = type;
      this.activeCategorySubs = [];
    }
  }

  selectCity(c: string) {
    this.selectedCity = c;
    this.activeDropdown = null;
  }

  selectCategory(cat: any) {
    this.selectedCategory = cat.name;
    this.selectedSubCategory = '';
    
    // If it has subs, show them and keep dropdown open
    if (cat.subs && cat.subs.length > 0) {
      this.activeCategorySubs = cat.subs;
    } else {
      this.activeDropdown = null;
    }
  }

  selectSubCategory(event: Event, sub: string) {
    event.stopPropagation();
    this.selectedSubCategory = sub;
    this.activeDropdown = null; // Close after selecting a specific subcategory
  }

  executeSearch() {
    // Navigate with query params
    const queryParams: any = {};
    if (this.searchQuery) queryParams.q = this.searchQuery;
    if (this.selectedCity !== 'كل المدن') queryParams.city = this.selectedCity;
    if (this.selectedCategory !== 'كل الأقسام') queryParams.category = this.selectedCategory;
    if (this.selectedSubCategory) queryParams.sub = this.selectedSubCategory;
    
    this.router.navigate(['/search'], { queryParams });
  }
}
