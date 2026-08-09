import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  basicInfoForm!: FormGroup;
  passwordForm!: FormGroup;
  profileImagePreview: string = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForms();
    this.loadMockData();
  }

  initForms(): void {
    // Basic Info Form
    this.basicInfoForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });

    // Password Form
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const newPassword = control.get('newPassword')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      control.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  loadMockData(): void {
    const mockUser = {
      fullName: 'أحمد المدير',
      email: 'admin@yemenshop.null'
    };
    this.basicInfoForm.patchValue(mockUser);
    this.profileImagePreview = 'https://ui-avatars.com/api/?name=Admin&background=0F766E&color=fff&size=150';
  }

  onImageChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.profileImagePreview = URL.createObjectURL(file);
    }
  }

  saveBasicInfo(): void {
    if (this.basicInfoForm.valid) {
      alert('تم تحديث البيانات الأساسية بنجاح!');
    } else {
      this.basicInfoForm.markAllAsTouched();
    }
  }

  savePassword(): void {
    if (this.passwordForm.valid) {
      alert('تم تغيير كلمة المرور بنجاح!');
      this.passwordForm.reset();
    } else {
      this.passwordForm.markAllAsTouched();
    }
  }
}
