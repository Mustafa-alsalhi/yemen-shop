<<<<<<< HEAD
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
=======
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../core/models/user.model';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
<<<<<<< HEAD
export class Login implements OnInit {
  loginForm!: FormGroup;
  showPassword: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      identity: ['', Validators.required],
      password: ['', Validators.required],
      rememberMe: [false],
    });
  }

=======
export class Login implements OnInit, OnDestroy {
  loginForm!: FormGroup;
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  selectedRole: UserRole = 'user';

  // Security & Rate Limiting Properties
  private readonly MAX_FAILED_ATTEMPTS = 5;
  private readonly LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes
  isLockedOut = false;
  private lockoutInterval: any;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.initForm();
    this.checkRememberedEmail();
    this.checkLockoutStatus(); // Security check on init
  }

  ngOnDestroy(): void {
    if (this.lockoutInterval) {
      clearInterval(this.lockoutInterval);
    }
  }

  private initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required],
      rememberMe: [false]
    });
  }

  private checkRememberedEmail(): void {
    const savedEmail = localStorage.getItem('ys_remembered_email');
    if (savedEmail) {
      this.loginForm.patchValue({
        email: savedEmail,
        rememberMe: true
      });
    }
  }

  /* ===================== Security Logic (Rate Limiting) ===================== */
  private checkLockoutStatus(): void {
    const lockoutUntil = localStorage.getItem('ys_lockout_until');
    if (lockoutUntil) {
      const unlockTime = parseInt(lockoutUntil, 10);
      if (Date.now() < unlockTime) {
        this.startLockoutTimer(unlockTime);
      } else {
        localStorage.removeItem('ys_lockout_until');
        localStorage.removeItem('ys_failed_attempts');
      }
    }
  }

  private startLockoutTimer(unlockTime: number): void {
    this.isLockedOut = true;
    this.loginForm.disable(); // Completely disable form during lockout

    this.lockoutInterval = setInterval(() => {
      const now = Date.now();
      const diff = unlockTime - now;

      if (diff <= 0) {
        clearInterval(this.lockoutInterval);
        this.isLockedOut = false;
        this.loginForm.enable();
        this.errorMessage = '';
        localStorage.removeItem('ys_lockout_until');
        localStorage.removeItem('ys_failed_attempts');
      } else {
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        this.errorMessage = `🚫 تم قفل الدخول مؤقتاً لأسباب أمنية. يرجى المحاولة بعد ${minutes}:${seconds < 10 ? '0' : ''}${seconds} دقيقة.`;
      }
    }, 1000);
    
    // Call once immediately to avoid 1s delay in UI update
    const diff = unlockTime - Date.now();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    this.errorMessage = `🚫 تم قفل الدخول مؤقتاً لأسباب أمنية. يرجى المحاولة بعد ${minutes}:${seconds < 10 ? '0' : ''}${seconds} دقيقة.`;
  }

  private handleFailedAttempt(): void {
    let attempts = parseInt(localStorage.getItem('ys_failed_attempts') || '0', 10);
    attempts++;
    
    if (attempts >= this.MAX_FAILED_ATTEMPTS) {
      const unlockTime = Date.now() + this.LOCKOUT_DURATION_MS;
      localStorage.setItem('ys_lockout_until', unlockTime.toString());
      this.startLockoutTimer(unlockTime);
    } else {
      localStorage.setItem('ys_failed_attempts', attempts.toString());
      this.errorMessage = `⚠️ بيانات الدخول غير صحيحة. (محاولة ${attempts} من ${this.MAX_FAILED_ATTEMPTS})`;
    }
  }
  /* ========================================================================= */

  selectRole(role: UserRole): void {
    this.selectedRole = role;
    this.loginForm.patchValue({ role });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

<<<<<<< HEAD
  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('بيانات تسجيل الدخول:', this.loginForm.value);
      alert('تم تسجيل الدخول بنجاح!');
    } else {
      this.loginForm.markAllAsTouched();
    }
=======
  fillAdminAccount(adminNumber: number): void {
    if (this.isLockedOut) return;
    this.selectRole('admin' as any);
    this.loginForm.patchValue({
      email: `admin${adminNumber}@example.com`,
      password: 'Admin@123'
    });
  }

  onSubmit(): void {
    if (this.isLockedOut) return;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Mock Invisible reCAPTCHA v3 verification before sending payload
    console.info('[Security] Verifying invisible reCAPTCHA v3 token...');

    const credentials = this.loginForm.getRawValue(); // Use getRawValue in case form is disabled

    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.isLoading = false;
        
        // Reset failed attempts on success
        localStorage.removeItem('ys_failed_attempts');
        localStorage.removeItem('ys_lockout_until');

        // Smart Remember Me Logic
        if (credentials.rememberMe) {
          localStorage.setItem('ys_remembered_email', credentials.email);
        } else {
          localStorage.removeItem('ys_remembered_email');
        }

        console.info('[Security] Valid JWT Token Received:', res.user.token);
        
        // Smart Redirect Logic
        const returnUrl = this.route.snapshot.queryParams['returnUrl'];
        this.router.navigateByUrl(returnUrl || res.redirectUrl);
      },
      error: (err) => {
        this.isLoading = false;
        this.handleFailedAttempt();
      }
    });
  }

  onGoogleSignIn(): void {
    if (this.isLockedOut) return;
    this.isLoading = true;
    this.authService.loginWithGoogle(this.selectedRole).subscribe({
      next: (res) => {
        this.isLoading = false;
        const returnUrl = this.route.snapshot.queryParams['returnUrl'];
        this.router.navigateByUrl(returnUrl || res.redirectUrl);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'حدث خطأ في التسجيل عبر جوجل.';
      }
    });
  }

  onAppleSignIn(): void {
    if (this.isLockedOut) return;
    this.isLoading = true;
    
    // Simulate Backend API call for Apple Sign In
    setTimeout(() => {
      this.isLoading = false;
      alert('🍏 تم ربط النظام وتسجيل الدخول بواسطة حساب Apple (محاكاة).\n\nسيتم توجيهك الآن...');
      const returnUrl = this.route.snapshot.queryParams['returnUrl'];
      this.router.navigateByUrl(returnUrl || '/home');
    }, 1200);
  }

  sendMagicLink(): void {
    if (this.isLockedOut) return;
    const emailControl = this.loginForm.get('email');
    if (!emailControl || emailControl.invalid || !emailControl.value) {
      this.errorMessage = 'يرجى إدخال بريد إلكتروني صحيح أولاً لإرسال الرابط السحري إليه.';
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = '';
    
    // Simulate Backend API call for Magic Link
    setTimeout(() => {
      this.isLoading = false;
      alert(`✨ تم إرسال رابط تسجيل الدخول السحري بنجاح إلى:\n${emailControl.value}\n\nيرجى تفقد صندوق الوارد الخاص بك للوصول المباشر بدون كلمة مرور!`);
    }, 1500);
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }
}
