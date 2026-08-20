import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout/admin-layout';
<<<<<<< HEAD
=======
import { PublicLayout } from './layout/public-layout/public-layout';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

export const routes: Routes = [
  // Auth Routes
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(c => c.Login) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(c => c.Register) },
<<<<<<< HEAD
  
  // Admin Routes
  {
    path: 'admin',
    component: AdminLayout,
=======
  { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password').then(c => c.ForgotPassword) },
  { path: 'business/pending', loadComponent: () => import('./features/auth/business-pending/business-pending').then(c => c.BusinessPending) },

  // Admin Routes (Protected with authGuard & roleGuard)
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard(['admin', 'business'])],
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/admin/dashboard/dashboard').then(c => c.DashboardComponent) },
      { path: 'users', loadComponent: () => import('./features/admin/users/users.component').then(c => c.UsersComponent) },
      { path: 'categories', loadComponent: () => import('./features/admin/categories/categories.component').then(c => c.CategoriesComponent) },
      { path: 'stores', loadComponent: () => import('./features/admin/stores/stores.component').then(c => c.StoresComponent) },
      { path: 'ads', loadComponent: () => import('./features/admin/ads/ads.component').then(c => c.AdsComponent) },
      { path: 'reports', loadComponent: () => import('./features/admin/reports/reports.component').then(c => c.ReportsComponent) },
      { path: 'ratings', loadComponent: () => import('./features/admin/ratings/ratings.component').then(c => c.RatingsComponent) },
      { path: 'profile', loadComponent: () => import('./features/admin/profile/profile.component').then(c => c.ProfileComponent) },
      { path: 'broadcast', loadComponent: () => import('./features/admin/broadcast/broadcast.component').then(c => c.BroadcastComponent) },
      { path: 'packages', loadComponent: () => import('./features/admin/packages/packages.component').then(c => c.PackagesComponent) },
      { path: 'transactions', loadComponent: () => import('./features/admin/transactions/transactions.component').then(c => c.TransactionsComponent) },
      { path: 'messages', loadComponent: () => import('./features/admin/messages/messages.component').then(c => c.MessagesComponent) },
      { path: 'create-ad', loadComponent: () => import('./features/admin/create-ad/create-ad.component').then(c => c.CreateAdComponent) },
      { path: 'create-business', loadComponent: () => import('./features/admin/create-business/create-business.component').then(c => c.CreateBusinessComponent) },
      { path: 'banners', loadComponent: () => import('./features/admin/banners/banners.component').then(c => c.BannersComponent) },
      { path: 'special-offers', loadComponent: () => import('./features/admin/special-offers/special-offers.component').then(c => c.SpecialOffersComponent) },
      { path: 'policies', loadComponent: () => import('./features/admin/policies/policies.component').then(c => c.PoliciesComponent) },
      { path: 'currencies', loadComponent: () => import('./features/admin/currencies/currencies.component').then(c => c.CurrenciesComponent) },
      { path: 'report-reasons', loadComponent: () => import('./features/admin/report-reasons/report-reasons.component').then(c => c.ReportReasonsComponent) },
      { path: 'faqs', loadComponent: () => import('./features/admin/faqs/faqs.component').then(c => c.FaqsComponent) },
      { path: 'lookups', loadComponent: () => import('./features/admin/lookups/lookups.component').then(c => c.LookupsComponent) },
      { path: 'logs', loadComponent: () => import('./features/admin/logs/logs.component').then(c => c.LogsComponent) },
      { path: 'settings', loadComponent: () => import('./features/admin/settings/settings.component').then(c => c.SettingsComponent) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Seller Dashboard Routes
  {
    path: 'seller',
    loadComponent: () => import('./layout/dashboard-layout/dashboard-layout').then(c => c.DashboardLayout),
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/seller/dashboard/dashboard').then(c => c.Dashboard) },
<<<<<<< HEAD
      
      // Business Profile
      { path: 'business-profile', loadComponent: () => import('./features/seller/business/profile/business-profile').then(c => c.BusinessProfile) },
      
=======

      // Business Profile
      { path: 'business-profile', loadComponent: () => import('./features/seller/business/profile/business-profile').then(c => c.BusinessProfile) },

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      // Products/Services
      { path: 'products', loadComponent: () => import('./features/seller/products/list/products-list').then(c => c.ProductsList) },
      { path: 'products/create', loadComponent: () => import('./features/seller/products/create/product-create').then(c => c.ProductCreate) },
      { path: 'products/categories', loadComponent: () => import('./features/seller/products/categories/products-categories').then(c => c.ProductsCategories) },
      { path: 'orders', loadComponent: () => import('./features/seller/products/order/products-order').then(c => c.ProductsOrder) },
<<<<<<< HEAD
      
      // Content & Interaction
      { path: 'content-news', loadComponent: () => import('./features/seller/content/news/content-news').then(c => c.ContentNews) },
      { path: 'content-comments', loadComponent: () => import('./features/seller/content/comments/content-comments').then(c => c.ContentComments) },
      
=======

      // Content & Interaction
      { path: 'content-news', loadComponent: () => import('./features/seller/content/news/content-news').then(c => c.ContentNews) },
      { path: 'content-comments', loadComponent: () => import('./features/seller/content/comments/content-comments').then(c => c.ContentComments) },

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      // Website Builder
      { path: 'website', loadComponent: () => import('./features/seller/website/overview/website-overview').then(c => c.WebsiteOverview) },
      { path: 'website/pages', loadComponent: () => import('./features/seller/website/pages-list/pages-list').then(c => c.PagesList) },
      { path: 'website/sections', loadComponent: () => import('./features/seller/website/sections/website-sections').then(c => c.WebsiteSections) },
      { path: 'website/gallery', loadComponent: () => import('./features/seller/website/gallery/website-gallery').then(c => c.WebsiteGallery) },
      { path: 'website/design', loadComponent: () => import('./features/seller/website/design/website-design').then(c => c.WebsiteDesign) },
      { path: 'website/about', loadComponent: () => import('./features/seller/website/about/website-about').then(c => c.WebsiteAbout) },
      { path: 'website/contact', loadComponent: () => import('./features/seller/website/contact/website-contact').then(c => c.WebsiteContact) },

      // Analytics
      { path: 'analytics', loadComponent: () => import('./features/seller/analytics/analytics').then(c => c.Analytics) },
<<<<<<< HEAD
      
=======

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      // Settings
      { path: 'account-settings', loadComponent: () => import('./features/seller/account/account-settings').then(c => c.AccountSettings) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  // Public/Consumer Routes
  { path: 'home', loadComponent: () => import('./features/public/home/home').then(c => c.Home) },
<<<<<<< HEAD
  { path: 'store/:id', loadComponent: () => import('./features/public/store-profile/store-profile').then(c => c.StoreProfile) },
  { path: 'add-ad', loadComponent: () => import('./features/public/add-ad/add-ad').then(c => c.AddAd) },
  { path: 'ad-details/:id', loadComponent: () => import('./features/public/ad-details/ad-details').then(c => c.AdDetails) },
  { path: 'category/:id', loadComponent: () => import('./features/public/category-details/category-details').then(c => c.CategoryDetails) },
  
=======
  { path: 'add-ad', loadComponent: () => import('./features/public/add-ad/add-ad').then(c => c.AddAd), canActivate: [authGuard] },
  { path: 'ad-details/:id', loadComponent: () => import('./features/public/ad-details/ad-details').then(c => c.AdDetails) },
  { path: 'category/:id', loadComponent: () => import('./features/public/category-details/category-details').then(c => c.CategoryDetails) },
  { path: 'chat', loadComponent: () => import('./features/public/chat/chat').then(c => c.Chat) },
  { path: 'favorites', loadComponent: () => import('./features/public/favorites/favorites').then(c => c.Favorites) },
  { path: 'notifications', loadComponent: () => import('./features/public/notifications/notifications').then(c => c.Notifications) },
  // User Profile Routes (Public Dashboard)
  {
    path: 'profile',
    loadComponent: () => import('./features/public/profile/profile-layout').then(c => c.ProfileLayout),
    children: [
      { path: 'my-ads', loadComponent: () => import('./features/public/profile/my-ads/my-ads').then(c => c.MyAds) },
      { path: 'wallet', loadComponent: () => import('./features/public/profile/wallet/wallet').then(c => c.Wallet) },
      { path: 'account', loadComponent: () => import('./features/public/profile/account-info/account-info').then(c => c.AccountInfo) },
      { path: 'resume', loadComponent: () => import('./features/public/profile/resume/resume').then(c => c.Resume) },
      { path: 'ratings', loadComponent: () => import('./features/public/profile/ratings/ratings').then(c => c.Ratings) },
      { path: 'settings', loadComponent: () => import('./features/public/profile/settings/settings').then(c => c.Settings) },
      { path: 'followers', loadComponent: () => import('./features/public/profile/followers/followers').then(c => c.Followers) },
      { path: 'following', loadComponent: () => import('./features/public/profile/following/following').then(c => c.Following) },
      { path: 'jobs', loadComponent: () => import('./features/public/profile/jobs/jobs').then(c => c.Jobs) },
      { path: 'following-ads', loadComponent: () => import('./features/public/profile/following-ads/following-ads').then(c => c.FollowingAds) },
      { path: 'viewed', loadComponent: () => import('./features/public/profile/viewed/viewed').then(c => c.ViewedAds) },

      { path: '', redirectTo: 'my-ads', pathMatch: 'full' }
    ]
  },
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  // Default Route
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home', pathMatch: 'full' }
];