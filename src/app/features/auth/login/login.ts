import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  selectedRole: UserRole = 'user';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required],
      rememberMe: [false]
    });
  }

  selectRole(role: UserRole): void {
    this.selectedRole = role;
    this.loginForm.patchValue({ role });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Auto-fill one of the 3 pre-configured Mock Admin accounts for easy testing
   */
  fillAdminAccount(adminNumber: number): void {
    this.selectRole('admin' as any);
    this.loginForm.patchValue({
      email: `admin${adminNumber}@example.com`,
      password: 'Admin@123'
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const credentials = this.loginForm.value;

    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log('Login successful:', res.user);
        this.router.navigateByUrl(res.redirectUrl);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.message || 'بيانات الدخول غير صحيحة، يرجى المحاولة مجدداً.';
      }
    });
  }

  onGoogleSignIn(): void {
    this.isLoading = true;
    this.authService.loginWithGoogle(this.selectedRole).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.router.navigateByUrl(res.redirectUrl);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'حدث خطأ في التسجيل عبر جوجل.';
      }
    });
  }
}
