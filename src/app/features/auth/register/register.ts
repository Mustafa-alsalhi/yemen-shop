import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  registerForm!: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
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
    this.registerForm = this.fb.group(
      {
        fullName: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
        role: ['user', Validators.required],
        // Business Specific Dynamic Fields
        businessName: [''],
        commercialRegister: [''],
        licenseNumber: [''],
        acceptTerms: [false, Validators.requiredTrue]
      },
      { validators: this.passwordMatchValidator }
    );
  }

  /**
   * Custom Password Match Validator
   */
  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const pwd = group.get('password')?.value;
    const confirmPwd = group.get('confirmPassword')?.value;
    return pwd === confirmPwd ? null : { passwordMismatch: true };
  }

  selectRole(role: UserRole): void {
    this.selectedRole = role;
    this.registerForm.patchValue({ role });

    const businessNameControl = this.registerForm.get('businessName');
    const crControl = this.registerForm.get('commercialRegister');
    const licControl = this.registerForm.get('licenseNumber');

    if (role === 'business') {
      businessNameControl?.setValidators([Validators.required]);
      crControl?.setValidators([Validators.required]);
      licControl?.setValidators([Validators.required]);
    } else {
      businessNameControl?.clearValidators();
      crControl?.clearValidators();
      licControl?.clearValidators();
    }

    businessNameControl?.updateValueAndValidity();
    crControl?.updateValueAndValidity();
    licControl?.updateValueAndValidity();
  }

  togglePasswordVisibility(field: 'password' | 'confirm'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const formData = this.registerForm.value;

    this.authService.register(formData).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log('Registered successfully:', res.user);
        this.router.navigateByUrl(res.redirectUrl);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.message || 'حدث خطأ في التسجيل، يرجى إعادة المحاولة.';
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
