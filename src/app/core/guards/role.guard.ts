import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const user = authService.currentUser();

    if (!user) {
      return router.createUrlTree(['/login']);
    }

    if (allowedRoles.includes(user.role)) {
      // Check business status if user is business
      if (user.role === 'business' && user.businessStatus === 'pending') {
        return router.createUrlTree(['/business/pending']);
      }
      return true;
    }

    // Role not authorized, redirect to home or login
    alert('عفواً، لا تملك الصلاحية الكافية للوصول إلى هذه الصفحة!');
    return router.createUrlTree(['/home']);
  };
};
