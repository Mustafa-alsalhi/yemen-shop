import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {
  @Output() toggleSidebar = new EventEmitter<void>();
  
  ownerName = 'أحمد محمد';
  ownerImage = 'https://i.pravatar.cc/150?u=a042581f4e29026704d';
  facilityName = 'مؤسسة الأفق للتجارة';
  isProfileDropdownOpen = false;
  
  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  toggleProfileDropdown() {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
  }
}

