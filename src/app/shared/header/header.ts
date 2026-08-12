import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LocationService } from '../../core/services/location.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  public langService = inject(LanguageService);

  /* ── Theme & Language ── */
  @Input() isDarkMode = false;

  get currentLang() {
    return this.langService.currentLang();
  }

  /* ── User Profile ── */
  userProfile = {
    name: 'مستخدم 1',
    email: 'user@yemenshop.com',
    phone: '770000000',
    city: 'صنعاء',
    avatar: 'https://ui-avatars.com/api/?name=User&background=0F766E&color=fff&size=80'
  };
  isProfileEditOpen = false;

  /* ── Notice Modal ── */
  activeNotice: string | null = null;

  /* ── Search & Filters ── */
  searchQuery = '';
  selectedCity = 'all';
  cities: string[] = [
    'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
    'حضرموت', 'ذمار', 'عمران', 'مأرب', 'صعدة',
    'المحويت', 'حجة', 'البيضاء', 'شبوة', 'لحج',
  ];
  favoriteCount = 0;

  @Output() themeToggle = new EventEmitter<void>();

  constructor(private router: Router, private locationService: LocationService) {}

  onSearch(): void {
    if (this.selectedCity !== 'all') {
      this.locationService.setCity(this.selectedCity);
    } else {
      this.locationService.setCity('all');
    }
    console.log('Searching for:', this.searchQuery, 'in', this.selectedCity);
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.themeToggle.emit();
  }

  toggleLanguage(): void {
    this.langService.toggleLanguage();
  }

  t(key: string): string {
    return this.langService.translate(key);
  }

  /* ── Profile Actions ── */
  openProfileEdit(): void {
    this.isProfileEditOpen = true;
  }
  
  closeProfileEdit(): void {
    this.isProfileEditOpen = false;
  }

  onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.userProfile.avatar = e.target.result;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  saveProfile(): void {
    this.isProfileEditOpen = false;
    alert('✅ تم تحديث بيانات الملف الشخصي بنجاح!');
  }

  showNotice(type: string): void {
    this.activeNotice = type;
  }



  navigateToAddAd(): void {
    this.router.navigate(['/add-ad']);
  }
}
