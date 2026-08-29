import { Routes } from '@angular/router';

export const lostFoundAdminRoutes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(c => c.AdminLostFoundDashboard) },
  { path: 'lost', loadComponent: () => import('./lost-items/lost-items').then(c => c.AdminLostItems) },
  { path: 'found', loadComponent: () => import('./found-items/found-items').then(c => c.AdminFoundItems) },
  { path: 'categories', loadComponent: () => import('./categories/categories').then(c => c.AdminLFCategories) },
  { path: 'matches', loadComponent: () => import('./matches/matches').then(c => c.AdminLFMatches) },
  { path: 'claims', loadComponent: () => import('./claims/claims').then(c => c.AdminLFClaims) },
  { path: 'statistics', loadComponent: () => import('./statistics/statistics').then(c => c.AdminLFStatistics) }
];
