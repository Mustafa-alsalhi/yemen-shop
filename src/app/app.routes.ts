import { Routes } from '@angular/router';
import { Register } from './component/register/register';
import { Login } from './component/login/login';
import { AdminLayout } from './layout/admin-layout/admin-layout';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      // يمكنك استبدال المكونات الوهمية (dummy) لاحقاً بمكوناتك الفعلية لكل قسم
      { path: 'dashboard', loadComponent: () => import('./component/dashboard/dashboard').then(c => c.DashboardComponent) },
      { path: 'users', loadComponent: () => import('./component/users/users.component').then(c => c.UsersComponent) },
      { path: 'categories', loadComponent: () => import('./component/categories/categories.component').then(c => c.CategoriesComponent) },
      { path: 'stores', loadComponent: () => import('./component/stores/stores.component').then(c => c.StoresComponent) },
      { path: 'ads', loadComponent: () => import('./component/ads/ads.component').then(c => c.AdsComponent) },
      { path: 'reports', loadComponent: () => import('./component/reports/reports.component').then(c => c.ReportsComponent) },
      { path: 'ratings', loadComponent: () => import('./component/ratings/ratings.component').then(c => c.RatingsComponent) },
      { path: 'profile', loadComponent: () => import('./component/profile/profile.component').then(c => c.ProfileComponent) },
      { path: 'broadcast', loadComponent: () => import('./component/broadcast/broadcast.component').then(c => c.BroadcastComponent) },
      { path: 'packages', loadComponent: () => import('./component/packages/packages.component').then(c => c.PackagesComponent) },
      { path: 'transactions', loadComponent: () => import('./component/transactions/transactions.component').then(c => c.TransactionsComponent) },
      { path: 'messages', loadComponent: () => import('./component/messages/messages.component').then(c => c.MessagesComponent) },
      { path: 'create-ad', loadComponent: () => import('./component/create-ad/create-ad.component').then(c => c.CreateAdComponent) },
      { path: 'create-business', loadComponent: () => import('./component/create-business/create-business.component').then(c => c.CreateBusinessComponent) },
      { path: 'banners', loadComponent: () => import('./component/banners/banners.component').then(c => c.BannersComponent) },
      { path: 'policies', loadComponent: () => import('./component/policies/policies.component').then(c => c.PoliciesComponent) },
      { path: 'currencies', loadComponent: () => import('./component/currencies/currencies.component').then(c => c.CurrenciesComponent) },
      { path: 'report-reasons', loadComponent: () => import('./component/report-reasons/report-reasons.component').then(c => c.ReportReasonsComponent) },
      { path: 'faqs', loadComponent: () => import('./component/faqs/faqs.component').then(c => c.FaqsComponent) },
      { path: 'lookups', loadComponent: () => import('./component/lookups/lookups.component').then(c => c.LookupsComponent) },
      { path: 'logs', loadComponent: () => import('./component/logs/logs.component').then(c => c.LogsComponent) },
      { path: 'settings', loadComponent: () => import('./component/settings/settings.component').then(c => c.SettingsComponent) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: 'home', loadComponent: () => import('./features/home/home').then(c => c.Home) },
  { path: 'add-ad', loadComponent: () => import('./features/add-ad/add-ad').then(c => c.AddAd) },
  { path: 'ad-details/:id', loadComponent: () => import('./features/ad-details/ad-details').then(c => c.AdDetails) },
  { path: 'category/:id', loadComponent: () => import('./features/category-details/category-details').then(c => c.CategoryDetails) },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];