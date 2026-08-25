import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { TranslatePipe } from '../../../core/services/translation.service';

interface StoreProduct {
  id: string;
  title: string;
  price: number;
  img: string;
  category: string;
  createdAt: Date;
}

@Component({
  selector: 'app-store-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent, TranslatePipe],
  templateUrl: './store-profile.html',
  styleUrl: './store-profile.css'
})
export class StoreProfile implements OnInit {
  storeId: string | null = null;
  activeTab: 'products' | 'news' | 'offers' | 'about' = 'products';
  
  // Filter States
  searchQuery: string = '';
  sortBy: 'newest' | 'oldest' | 'priceAsc' | 'priceDesc' = 'newest';
  selectedCategories: string[] = [];
  minPrice: number | null = null;
  maxPrice: number | null = null;
  isMobileFilterOpen: boolean = false;

  // Mock Data
  storeDetails = {
    name: 'مؤسسة الأفق للتجارة',
    category: 'الكترونيات وصيانة',
    coverImage: 'https://images.unsplash.com/photo-1550565118-3a14e8d0386f?q=80&w=2000&auto=format&fit=crop',
    logo: 'https://ui-avatars.com/api/?name=مؤسسة+الأفق&background=1A365D&color=fff&size=200',
    followers: 1250,
    isVerified: true,
    description: 'أفضل الأجهزة الإلكترونية بأسعار الجملة. نضمن لك الجودة والمصداقية العالية بخدمة ما بعد البيع. نقوم بتوفير أحدث التقنيات لعملائنا في جميع المحافظات.',
    email: 'info@alofok.com',
    phone: '+967 770 000 000',
    location: 'صنعاء، شارع الزبيري'
  };

  availableCategories = ['غسالات', 'شاشات', 'أجهزة صغيرة', 'مكيفات', 'ثلاجات'];

  products: StoreProduct[] = [
    { id: '1', title: 'غسالة ال جي أوتوماتيك 9 كيلو', price: 150000, img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=500&auto=format&fit=crop', category: 'غسالات', createdAt: new Date('2023-11-01') },
    { id: '2', title: 'شاشة سامسونج 55 بوصة ذكية 4K', price: 210000, img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=500&auto=format&fit=crop', category: 'شاشات', createdAt: new Date('2024-01-15') },
    { id: '3', title: 'خلاط فواكه احترافي 1000 واط', price: 45000, img: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=500&auto=format&fit=crop', category: 'أجهزة صغيرة', createdAt: new Date('2023-12-10') },
    { id: '4', title: 'ميكروويف إل جي ديجيتال', price: 65000, img: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=500&auto=format&fit=crop', category: 'أجهزة صغيرة', createdAt: new Date('2024-02-05') },
    { id: '5', title: 'مكيف جري اسبليت 1.5 طن', price: 280000, img: 'https://images.unsplash.com/photo-1663459992015-c19a9dbd3cd5?q=80&w=500&auto=format&fit=crop', category: 'مكيفات', createdAt: new Date('2023-09-20') },
    { id: '6', title: 'شاشة ال جي 65 بوصة OLED', price: 450000, img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=500&auto=format&fit=crop', category: 'شاشات', createdAt: new Date('2024-03-01') },
    { id: '7', title: 'ثلاجة سامسونج 24 قدم دبل دور', price: 350000, img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=500&auto=format&fit=crop', category: 'ثلاجات', createdAt: new Date('2023-10-15') },
  ];

  news = [
    { text: 'تمت إضافة تشكيلة جديدة من شاشات سامسونج! زوروا معرضنا الآن للاستفادة من أجدد التقنيات والموديلات.', date: 'قبل يومين', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=700&auto=format&fit=crop' },
    { text: 'نود التنويه أن أوقات الدوام لشهر رمضان المبارك ستكون من الثامنة صباحاً للرابعة عصراً.', date: 'قبل أسبوع', image: '' }
  ];

  // Computed property for filtered products
  get filteredProducts(): StoreProduct[] {
    let filtered = [...this.products];

    // 1. Search Query
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q));
    }

    // 2. Categories
    if (this.selectedCategories.length > 0) {
      filtered = filtered.filter(p => this.selectedCategories.includes(p.category));
    }

    // 3. Min Price
    if (this.minPrice !== null && this.minPrice > 0) {
      filtered = filtered.filter(p => p.price >= this.minPrice!);
    }

    // 4. Max Price
    if (this.maxPrice !== null && this.maxPrice > 0) {
      filtered = filtered.filter(p => p.price <= this.maxPrice!);
    }

    // 5. Sorting
    filtered.sort((a, b) => {
      if (this.sortBy === 'newest') return b.createdAt.getTime() - a.createdAt.getTime();
      if (this.sortBy === 'oldest') return a.createdAt.getTime() - b.createdAt.getTime();
      if (this.sortBy === 'priceAsc') return a.price - b.price;
      if (this.sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });

    return filtered;
  }

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.storeId = params.get('id');
    });
  }

  setTab(tab: 'products' | 'news' | 'offers' | 'about') {
    this.activeTab = tab;
  }

  toggleCategory(cat: string) {
    const idx = this.selectedCategories.indexOf(cat);
    if (idx > -1) {
      this.selectedCategories.splice(idx, 1);
    } else {
      this.selectedCategories.push(cat);
    }
  }

  toggleMobileFilter() {
    this.isMobileFilterOpen = !this.isMobileFilterOpen;
    // Prevent body scrolling when filter is open on mobile
    if (this.isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }
}
