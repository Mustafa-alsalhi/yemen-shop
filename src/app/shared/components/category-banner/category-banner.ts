import { Component, SecurityContext } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../core/services/translation.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface CategoryItem {
  id: string;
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
      name: 'سيارات ومركبات',
      iconSvg: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'
    },
    {
      id: 'real-estate',
      name: 'عقارات وأراضي',
      iconSvg: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'
    },
    {
      id: 'electronics',
      name: 'إلكترونيات',
      iconSvg: '<rect width="16" height="12" x="4" y="4" rx="2"/><rect width="6" height="18" x="14" y="2" rx="2"/><path d="M8 16v4"/><path d="M6 20h4"/><path d="M17 18h.01"/>'
    },
    {
      id: 'services',
      name: 'خدمات',
      iconSvg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
    },
    {
      id: 'furniture',
      name: 'أثاث ومفروشات',
      iconSvg: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>'
    },
    {
      id: 'fashion',
      name: 'أزياء وملابس',
      iconSvg: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>'
    },
    {
      id: 'jobs',
      name: 'وظائف وتوظيف',
      iconSvg: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'
    }
  ];

  constructor(private sanitizer: DomSanitizer) {
    this.categories = this.categories.map(cat => ({
      ...cat,
      iconSvg: this.sanitizer.bypassSecurityTrustHtml(cat.iconSvg as string)
    }));
  }
}
