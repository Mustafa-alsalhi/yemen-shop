import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-business-pending',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './business-pending.html',
  styleUrl: './business-pending.css'
})
export class BusinessPending {
  authService = inject(AuthService);
  router = inject(Router);

  currentUser = this.authService.currentUser;

  /**
   * Mock Admin Approval Simulator (تسهيل التقديم والعرض في المناقشة)
   */
  simulateAdminApproval(): void {
    const user = this.currentUser();
    if (user) {
      this.authService.updateBusinessStatus(user.id, 'active').subscribe(() => {
        alert('🎉 تم إجازة تفعيل حساب المنشأة بنجاح! سيتم توجيهك الآن للوحة التحكم.');
        this.router.navigate(['/admin/create-business']);
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}
