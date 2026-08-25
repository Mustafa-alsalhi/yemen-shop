import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { LanguageService } from './core/services/language.service';
import { filter, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

import { ToastComponent } from './shared/components/toast/toast';
import { FooterComponent } from './shared/components/footer/footer';
import { routeAnimations } from './core/animations/route.animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent, FooterComponent, CommonModule],
  template: `
    <app-toast></app-toast>
    <main style="position: relative; overflow-x: hidden; min-height: 100vh;" [@routeAnimations]="prepareRoute(outlet)">
      <router-outlet #outlet="outlet"></router-outlet>
    </main>
    <app-footer *ngIf="showFooter"></app-footer>
  `,
  animations: [routeAnimations]
})
export class App implements OnInit, OnDestroy {
  showFooter = true;
  private routerSub!: Subscription;

  constructor(
    private themeService: ThemeService,
    private languageService: LanguageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.routerSub = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects;
      // Hide footer on admin, seller dashboard, and auth pages
      this.showFooter = !(
        url.includes('/admin') ||
        url.includes('/seller') ||
        url.includes('/login') ||
        url.includes('/register') ||
        url.includes('/forgot-password') ||
        url.includes('/business/pending')
      );
    });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet && outlet.isActivated ? outlet.activatedRoute : '';
  }
}
