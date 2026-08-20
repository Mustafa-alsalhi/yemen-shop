import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private lang = 'ar';
  private currentLangSubject = new BehaviorSubject<string>('ar');

  currentLang$ = this.currentLangSubject.asObservable();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.initLanguage();
    }
  }

  private initLanguage(): void {
    const savedLang = localStorage.getItem('app-lang') || 'ar';
    this.setLanguage(savedLang);
  }

  toggleLanguage(): void {
    const newLang = this.lang === 'ar' ? 'en' : 'ar';
    this.setLanguage(newLang);
  }

  setLanguage(lang: string): void {
    this.lang = lang;
    this.currentLangSubject.next(lang);

    // Save to LocalStorage
    localStorage.setItem('app-lang', lang);

    // Set Direction globally on the HTML / Body
    this.document.documentElement.lang = lang;
    this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  get currentLang(): string {
    return this.lang;
  }

  isRtl(): boolean {
    return this.lang === 'ar';
  }
}
