import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './account-settings.html',
  styleUrl: './account-settings.css'
})
export class AccountSettings {
  activeTab = signal<'basic' | 'security' | 'notifications'>('basic');
  
  accountForm: FormGroup;
  passwordForm: FormGroup;
  isSaving = signal(false);

  constructor(private fb: FormBuilder) {
    this.accountForm = this.fb.group({
      fullName: ['أحمد محمد', Validators.required],
      email: ['ahmed.m@example.com', [Validators.required, Validators.email]],
      phone: ['+966 50 123 4567', Validators.required],
      language: ['ar'],
      notifications: [true]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    });
  }

  saveAccountData() {
    if (this.accountForm.valid) {
      this.isSaving.set(true);
      setTimeout(() => {
        this.isSaving.set(false);
      }, 1000);
    }
  }

  updatePassword() {
    if (this.passwordForm.valid) {
      this.passwordForm.reset();
      alert('تم تحديث كلمة المرور بنجاح');
    }
  }
}
