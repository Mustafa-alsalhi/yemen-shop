import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface AdminMenuItem {
  label: string;
  icon: string;
  route?: string;
  badge?: string;
  children?: { label: string; route: string }[];
}

interface AdminMenuSection {
  title: string;
  items: AdminMenuItem[];
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export class AdminLayout {
  isSidebarCollapsed = false;
  isMobileSidebarOpen = false;
  isProfileDropdownOpen = false;
  isNotificationsOpen = false;
  expandedMenus: { [key: string]: boolean } = {};

  userName = 'أحمد المدير';
  userRole = 'مدير النظام الأصلي';
  notificationsCount = 3;

  menuSections: AdminMenuSection[] = [
    {
      title: 'الرئيسية والمتابعة',
      items: [
        { label: 'الرئيسية (Dashboard)', icon: 'dashboard', route: '/admin/dashboard' }
      ]
    },
    {
      title: 'الإعلانات والتسويق',
      items: [
        {
          label: 'إدارة الإعلانات',
          icon: 'campaign',
          children: [
            { label: 'جميع الإعلانات', route: '/admin/ads' },
            { label: 'إضافة إعلان جديد', route: '/admin/create-ad' },
            { label: 'إدارة البنرات', route: '/admin/banners' },
            { label: 'العروض الخاصة', route: '/admin/special-offers' }
          ]
        }
      ]
    },
    {
      title: 'المنشآت التجارية',
      items: [
        {
          label: 'إدارة المنشآت',
          icon: 'store',
          children: [
            { label: 'جميع المنشآت', route: '/admin/stores' },
            { label: 'تأسيس منشأة جديدة', route: '/admin/create-business' },
            { label: 'الباقات والاشتراكات', route: '/admin/packages' }
          ]
        }
      ]
    },
    {
      title: 'المستخدمين والتقييم',
      items: [
        {
          label: 'إدارة المستخدمين',
          icon: 'people',
          children: [
            { label: 'جميع المستخدمين', route: '/admin/users' },
            { label: 'إدارة التقييمات', route: '/admin/ratings' }
          ]
        }
      ]
    },
    {
      title: 'إدارة المحتوى',
      items: [
        {
          label: 'التصنيفات والمحتوى',
          icon: 'category',
          children: [
            { label: 'إدارة التصنيفات', route: '/admin/categories' },
            { label: 'الصفحات والسياسات', route: '/admin/policies' },
            { label: 'الأسئلة الشائعة', route: '/admin/faqs' },
            { label: 'البيانات الأساسية', route: '/admin/lookups' }
          ]
        }
      ]
    },
    {
      title: 'الحسابات والمالية',
      items: [
        { label: 'إدارة الحوالات والسندات', icon: 'account_balance', route: '/admin/transactions' },
        { label: 'إدارة العملات', icon: 'currency_exchange', route: '/admin/currencies' }
      ]
    },
    {
      title: 'الدعم والتواصل',
      items: [
        { label: 'صندوق الوارد', icon: 'mail', route: '/admin/messages' },
        {
          label: 'البلاغات',
          icon: 'flag',
          children: [
            { label: 'إدارة البلاغات', route: '/admin/reports' },
            { label: 'أسباب التبليغ', route: '/admin/report-reasons' }
          ]
        }
      ]
    },
    {
      title: 'السجلات المتقدمة',
      items: [
        { label: 'إدارة الإشعارات', icon: 'notifications_active', route: '/admin/broadcast' },
        { label: 'سجل النشاطات', icon: 'history', route: '/admin/logs' }
      ]
    }
  ];

  constructor(private router: Router) {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 992) {
        this.isSidebarCollapsed = false;
      }
    }
  }

  toggleSidebar() {
    if (window.innerWidth < 992) {
      this.isMobileSidebarOpen = true;
    } else {
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
    }
  }

  closeMobileSidebar() {
    this.isMobileSidebarOpen = false;
  }

  toggleMenu(label: string) {
    this.expandedMenus[label] = !this.expandedMenus[label];
  }

  isMenuExpanded(label: string): boolean {
    return !!this.expandedMenus[label];
  }

  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
    if (this.isProfileDropdownOpen) this.isNotificationsOpen = false;
  }

  toggleNotifications() {
    this.isNotificationsOpen = !this.isNotificationsOpen;
    if (this.isNotificationsOpen) this.isProfileDropdownOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-profile-wrapper')) {
      this.isProfileDropdownOpen = false;
    }
    if (!target.closest('.notifications-wrapper')) {
      this.isNotificationsOpen = false;
    }
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
