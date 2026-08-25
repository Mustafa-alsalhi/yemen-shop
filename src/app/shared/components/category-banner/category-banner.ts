import { Component, SecurityContext } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../core/services/translation.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface CategoryItem {
  id: string; // For translation key mapping
  routeId: string; // For actual router link mapping to backend IDs
  name: string;
  iconSvg: string | SafeHtml;
}

@Component({
  selector: 'app-category-banner',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './category-banner.html',
  styleUrl: './category-banner.css'
})
export class CategoryBannerComponent {
  // Category Banner Mock Data
  // Excluded "Delivery Driver" or related items per the requirement.
  categories: CategoryItem[] = [
    {
      id: 'vehicles',
      routeId: '1',
      name: 'سيارات ومركبات',
      iconSvg: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'
    },
    {
      id: 'real-estate',
      routeId: '2',
      name: 'عقارات وأراضي',
      iconSvg: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'
    },
    {
      id: 'electronics',
      routeId: '4',
      name: 'إلكترونيات',
      iconSvg: '<rect width="16" height="12" x="4" y="4" rx="2"/><rect width="6" height="18" x="14" y="2" rx="2"/><path d="M8 16v4"/><path d="M6 20h4"/><path d="M17 18h.01"/>'
    },
    {
      id: 'services',
      routeId: '6',
      name: 'خدمات',
      iconSvg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
    },
    {
      id: 'furniture',
      routeId: '7',
      name: 'أثاث ومفروشات',
      iconSvg: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>'
    },
    {
      id: 'fashion',
      routeId: '8',
      name: 'أزياء وملابس',
      iconSvg: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>'
    },
    {
      id: 'jobs',
      routeId: '5',
      name: 'وظائف وتوظيف',
      iconSvg: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'
    },
    {
      id: 'appliances',
      routeId: '9',
      name: 'أجهزة منزلية',
      iconSvg: '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M8 22h8"/><path d="M12 18v4"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>'
    },
    {
      id: 'health',
      routeId: '10',
      name: 'صحة وجمال',
      iconSvg: '<path d="M20.4 18.9c.2-.5-.1-1.1-.6-1.3l-1.9-.7c-.5-.2-1.1.1-1.3.6L11.1 22H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v14.1l-2.6 1.1z"/><path d="M10 9h4"/><path d="M12 7v4"/>'
    },
    {
      id: 'pets',
      routeId: '11',
      name: 'حيوانات أليفة',
      iconSvg: '<path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 2.539-4 4 .146 1.983 1.871 3 3.5 3 1.907 0 4-1.22-4-4.828z"/><path d="M14 5.172C14 3.782 15.577 2.679 17.5 3c2.823.47 4.113 2.539 4 4-.146 1.983-1.871 3-3.5 3-1.907 0-4-1.22-4-4.828z"/><path d="M17.07 10C16 10 14 11 12 11s-4-1-5.07-1c-1.872.03-3.082 1.96-3.832 3.66C2 15.682 2.768 18 5 18c1.55 0 2 2 4 2h2c2 0 2.45-2 4-2 2.232 0 3-.318 1.902-4.34C16.152 11.96 14.942 10.03 17.07 10z"/>'
    },
    {
      id: 'books',
      routeId: '12',
      name: 'كتب وهوايات',
      iconSvg: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'
    },
    {
      id: 'sports',
      routeId: '13',
      name: 'رياضة ولياقة',
      iconSvg: '<path d="m11 10 3-3 2 2M15 14h.01M5 16l4-4M3 6l4-4 2 2M19 18l4-4-2-2"/><path d="m20.2 13.8 2.1 2.1c.8.8.8 2 0 2.8l-1.3 1.3c-.8.8-2 .8-2.8 0l-2.1-2.1c-.8-.8-.8-2 0-2.8l1.3-1.3c.8-.8 2-.8 2.8 0Z"/><path d="m10.2 3.8 2.1 2.1c.8.8.8 2 0 2.8l-1.3 1.3c-.8.8-2 .8-2.8 0l-2.1-2.1c-.8-.8-.8-2 0-2.8l1.3-1.3c.8-.8 2-.8 2.8 0Z"/>'
    }
  ];

  isExpanded: boolean = false;

  constructor(private sanitizer: DomSanitizer) {
    this.categories = this.categories.map(cat => ({
      ...cat,
      iconSvg: this.sanitizer.bypassSecurityTrustHtml(cat.iconSvg as string)
    }));
  }

  get visibleCategories() {
    return this.isExpanded ? this.categories : this.categories.slice(0, 7);
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }
}
