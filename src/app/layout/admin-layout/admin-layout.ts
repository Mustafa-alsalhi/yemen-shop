import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

<<<<<<< HEAD
=======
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

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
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
<<<<<<< HEAD
  
  // Example dummy data
=======
  isSearchActive = false;
  searchQuery = '';
  expandedMenus: { [key: string]: boolean } = {};

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  userName = 'أحمد المدير';
  userRole = 'مدير النظام الأصلي';
  notificationsCount = 3;

<<<<<<< HEAD
=======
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

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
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

<<<<<<< HEAD
=======
  toggleMenu(label: string) {
    this.expandedMenus[label] = !this.expandedMenus[label];
  }

  isMenuExpanded(label: string): boolean {
    return !!this.expandedMenus[label];
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
    if (this.isProfileDropdownOpen) this.isNotificationsOpen = false;
  }

  toggleNotifications() {
    this.isNotificationsOpen = !this.isNotificationsOpen;
    if (this.isNotificationsOpen) this.isProfileDropdownOpen = false;
  }

<<<<<<< HEAD
  // Close dropdowns when clicking outside
=======
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    // Ctrl + K or Cmd + K to open search
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault();
      this.openSearch();
    }
    // Escape to close search
    if (event.key === 'Escape' && this.isSearchActive) {
      this.closeSearch();
    }
  }

  openSearch() {
    this.isSearchActive = true;
    setTimeout(() => {
      const searchInput = document.getElementById('global-search-input');
      if (searchInput) searchInput.focus();
    }, 50);
  }

  closeSearch() {
    this.isSearchActive = false;
    this.searchQuery = '';
  }

  onSearchInput(event: Event) {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-profile-wrapper')) {
      this.isProfileDropdownOpen = false;
    }
    if (!target.closest('.notifications-wrapper')) {
      this.isNotificationsOpen = false;
    }
<<<<<<< HEAD
  }

  logout() {
    // Clean up tokens and redirect
=======
    if (!target.closest('.search-container') && !target.closest('.toggle-search-btn')) {
       // Close search drop later if needed. But we might keep it active until Escape or explicit close.
       if (this.isSearchActive && !this.searchQuery) {
         this.closeSearch();
       }
    }
  }

  logout() {
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    this.router.navigate(['/login']);
  }
}
