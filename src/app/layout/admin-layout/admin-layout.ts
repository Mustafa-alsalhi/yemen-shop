import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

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
  
  // Example dummy data
  userName = 'أحمد المدير';
  userRole = 'مدير النظام الأصلي';
  notificationsCount = 3;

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

  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
    if (this.isProfileDropdownOpen) this.isNotificationsOpen = false;
  }

  toggleNotifications() {
    this.isNotificationsOpen = !this.isNotificationsOpen;
    if (this.isNotificationsOpen) this.isProfileDropdownOpen = false;
  }

  // Close dropdowns when clicking outside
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
    // Clean up tokens and redirect
    this.router.navigate(['/login']);
  }
}
