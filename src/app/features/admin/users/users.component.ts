import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'مدير' | 'معلن' | 'مستهلك';
  status: 'نشط' | 'معطل';
  avatar: string;
  createdAt: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  
  searchQuery: string = '';
  selectedRole: string = 'الكل';
  
  userForm!: FormGroup;
  isModalOpen = false;
  isDeleteModalOpen = false;
  isEditing = false;
  selectedUserId: number | null = null;
  
  constructor(private fb: FormBuilder) {}
  
  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }
  
  initForm(): void {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      role: ['مستهلك', Validators.required]
    });
  }
  
  loadMockData(): void {
    this.users = [
      { id: 1, name: 'أحمد صالح', email: 'ahmed@example.com', role: 'مدير', status: 'نشط', avatar: 'https://ui-avatars.com/api/?name=أحمد+صالح&background=4f46e5&color=fff', createdAt: '2023-01-15' },
      { id: 2, name: 'شركة الأفق للتجارة', email: 'info@ufoq.com', role: 'معلن', status: 'نشط', avatar: 'https://ui-avatars.com/api/?name=شركة+الأفق&background=10b981&color=fff', createdAt: '2023-03-22' },
      { id: 3, name: 'سارة خالد', email: 'sara@example.com', role: 'مستهلك', status: 'نشط', avatar: 'https://ui-avatars.com/api/?name=سارة+خالد&background=ec4899&color=fff', createdAt: '2023-05-10' },
      { id: 4, name: 'خالد عبدالله', email: 'khalid@example.com', role: 'معلن', status: 'معطل', avatar: 'https://ui-avatars.com/api/?name=خالد+عبدالله&background=94a3b8&color=fff', createdAt: '2023-06-05' },
      { id: 5, name: 'فاطمة علي', email: 'fatima@example.com', role: 'مستهلك', status: 'نشط', avatar: 'https://ui-avatars.com/api/?name=فاطمة+علي&background=8b5cf6&color=fff', createdAt: '2023-07-01' },
      { id: 6, name: 'مؤسسة التقنية', email: 'tech@domain.com', role: 'معلن', status: 'نشط', avatar: 'https://ui-avatars.com/api/?name=مؤسسة+التقنية&background=f59e0b&color=fff', createdAt: '2023-08-11' }
    ];
    this.filterData();
  }
  
  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
    this.filterData();
  }
  
  onRoleFilterChange(event: Event): void {
    this.selectedRole = (event.target as HTMLSelectElement).value;
    this.filterData();
  }
  
  filterData(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = user.name.includes(this.searchQuery) || user.email.includes(this.searchQuery);
      const matchesRole = this.selectedRole === 'الكل' || user.role === this.selectedRole;
      return matchesSearch && matchesRole;
    });
  }
  
  openAddModal(): void {
    this.isEditing = false;
    this.selectedUserId = null;
    this.userForm.reset({ role: 'مستهلك' });
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.isModalOpen = true;
  }
  
  openEditModal(user: User): void {
    this.isEditing = true;
    this.selectedUserId = user.id;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      role: user.role,
      password: '' // empty because we don't display it, optional to change
    });
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
    this.isModalOpen = true;
  }
  
  closeModal(): void {
    this.isModalOpen = false;
  }
  
  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    
    const formValues = this.userForm.value;
    
    if (this.isEditing && this.selectedUserId !== null) {
      const index = this.users.findIndex(u => u.id === this.selectedUserId);
      if (index !== -1) {
        this.users[index] = { 
          ...this.users[index], 
          name: formValues.name, 
          email: formValues.email, 
          role: formValues.role 
        };
      }
    } else {
      const newUser: User = {
        id: this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1,
        name: formValues.name,
        email: formValues.email,
        role: formValues.role,
        status: 'نشط',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formValues.name)}&background=4f46e5&color=fff`,
        createdAt: new Date().toISOString().split('T')[0]
      };
      this.users.unshift(newUser);
    }
    
    this.filterData();
    this.closeModal();
  }
  
  toggleStatus(user: User): void {
    user.status = user.status === 'نشط' ? 'معطل' : 'نشط';
    this.filterData();
  }
  
  openDeleteModal(id: number): void {
    this.selectedUserId = id;
    this.isDeleteModalOpen = true;
  }
  
  closeDeleteModal(): void {
    this.isDeleteModalOpen = false;
    this.selectedUserId = null;
  }
  
  confirmDelete(): void {
    if (this.selectedUserId !== null) {
      this.users = this.users.filter(u => u.id !== this.selectedUserId);
      this.filterData();
      this.closeDeleteModal();
    }
  }
}
