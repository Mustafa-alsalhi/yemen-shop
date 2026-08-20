import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// Validator for matching passwords
export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  registerForm!: FormGroup;
  selectedType: 'personal' | 'establishment' = 'personal';
  selectedFileName: string = '';
  showPassword: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group(
      {
        accountType: ['personal', Validators.required],
        fullName: ['', Validators.required],
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', Validators.required],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required],
        terms: [false, Validators.requiredTrue],
        establishmentName: [''],
        activityType: [''],
        commercialRegistry: [''],
        logo: [''],
      },
      { validators: passwordMatchValidator }
    );
  }

  selectAccountType(type: 'personal' | 'establishment'): void {
    this.selectedType = type;
    this.registerForm.get('accountType')?.setValue(type);

    const establishmentFields = ['establishmentName', 'activityType'];
    if (type === 'establishment') {
      establishmentFields.forEach((field) => {
        this.registerForm.get(field)?.setValidators([Validators.required]);
      });
    } else {
      establishmentFields.forEach((field) => {
        this.registerForm.get(field)?.clearValidators();
      });
    }

    establishmentFields.forEach((field) => {
      this.registerForm.get(field)?.updateValueAndValidity({ emitEvent: false });
    });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      this.registerForm.get('logo')?.setValue(input.files[0]);
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      console.log('بيانات التسجيل:', this.registerForm.value);
      alert('تم إنشاء الحساب بنجاح! مرحباً بك في منصة اليمن شوب.');
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
