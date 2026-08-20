import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Output() expandSidebar = new EventEmitter<void>();
  facilityName = 'مؤسسة الأفق للتجارة';
  facilityLogo = 'https://ui-avatars.com/api/?name=مؤسسة+الأفق&background=1A365D&color=fff&size=100';

  menuItems = [
    {
      label: 'المنشأة',
      icon: 'store',
      children: [
        { label: 'بيانات المنشأة', route: '/seller/business-profile' }
      ]
    },
    {
      label: 'الموقع الإلكتروني',
      icon: 'web',
      children: [
        { label: 'نظرة عامة', route: '/seller/website' },
        { label: 'من نحن', route: '/seller/website/about' },
        { label: 'اتصل بنا', route: '/seller/website/contact' },
        { label: 'الصفحات التعريفية', route: '/seller/website/pages' },
        { label: 'معرض الصور', route: '/seller/website/gallery' },
        { label: 'أقسام الموقع', route: '/seller/website/sections' },
        { label: 'تصميم الموقع', route: '/seller/website/design' }
      ]
    },
    {
      label: 'المنتجات والخدمات',
      icon: 'inventory_2',
      children: [
        { label: 'جميع المنتجات والخدمات', route: '/seller/products' },
        { label: 'إضافة منتج / خدمة', route: '/seller/products/create' },
        { label: 'التصنيفات', route: '/seller/products/categories' },
        { label: 'ترتيب المنتجات', route: '/seller/orders' }
      ]
    },
    {
      label: 'المحتوى',
      icon: 'article',
      children: [
        { label: 'الأخبار', route: '/seller/content-news' },
        { label: 'التعليقات', route: '/seller/content-comments' }
      ]
    },
    { label: 'الإحصائيات', icon: 'analytics', route: '/seller/analytics' },
    { label: 'إعدادات الحساب', icon: 'settings', route: '/seller/account-settings' }
  ];

  isExpanded: { [key: string]: boolean } = {
    'المنشأة': false,
    'الموقع الإلكتروني': false,
    'المنتجات والخدمات': false,
    'المحتوى': false
  };

  toggleExpand(label: string) {
    this.isExpanded[label] = !this.isExpanded[label];
    if (this.isExpanded[label]) {
      this.expandSidebar.emit();
    }
  }
}
