import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDark = false;
  private isDarkModeSubject = new BehaviorSubject<boolean>(false);
  
  isDarkMode$ = this.isDarkModeSubject.asObservable();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.initTheme();
    }
  }

  private initTheme(): void {
    const savedTheme = localStorage.getItem('app-theme');
    if (savedTheme === 'dark') {
      this.setDarkTheme(true);
    } else if (savedTheme === 'light') {
      this.setDarkTheme(false);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setDarkTheme(prefersDark);
    }
  }

  toggleTheme(): void {
    this.setDarkTheme(!this.isDark);
  }

  private setDarkTheme(isDark: boolean): void {
    this.isDark = isDark;
    this.isDarkModeSubject.next(isDark);
    
    if (this.isDark) {
      this.document.body.classList.add('dark-theme');
      this.document.body.classList.add('dark-mode');
      localStorage.setItem('app-theme', 'dark');
    } else {
      this.document.body.classList.remove('dark-theme');
      this.document.body.classList.remove('dark-mode');
      localStorage.setItem('app-theme', 'light');
    }
  }

  get isDarkMode(): boolean {
    return this.isDark;
  }
}
