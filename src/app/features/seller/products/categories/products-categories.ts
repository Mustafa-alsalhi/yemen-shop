import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-products-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products-categories.html',
  styleUrl: './products-categories.css'
})
export class ProductsCategories {
  isAdding = signal(false);
  categories = signal([
    { id: 1, name: 'إلكترونيات وأجهزة ذكية', productsCount: 15, isActive: true, icon: 'devices' },
    { id: 2, name: 'صيانة ودعم فني', productsCount: 8, isActive: true, icon: 'build' },
    { id: 3, name: 'برمجيات وحلول رقمية', productsCount: 4, isActive: true, icon: 'integration_instructions' },
    { id: 4, name: 'استشارات تقنية', productsCount: 2, isActive: false, icon: 'psychology' }
  ]);

  availableIcons = ['devices', 'build', 'integration_instructions', 'psychology', 'smartphone', 'laptop_mac', 'headphones', 'camera_alt', 'print', 'router', 'construction', 'engineering'];

  // Modal State
  editingCategory = signal<any>(null);
  editForm: FormGroup;
  isSaving = signal(false);

  constructor(private fb: FormBuilder) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      icon: ['category', Validators.required]
    });
  }

  toggleStatus(index: number) {
    this.categories.update(list => {
      const newList = [...list];
      newList[index].isActive = !newList[index].isActive;
      return newList;
    });
  }

  deleteCategory(index: number) {
    if (confirm('هل أنت متأكد من حذف هذا التصنيف؟')) {
      this.categories.update(list => list.filter((_, i) => i !== index));
    }
  }

  saveNewCategory() {
    this.isAdding.set(true);
    setTimeout(() => {
      this.categories.update(list => [
        { id: Date.now(), name: 'تصنيف إضافي', productsCount: 0, isActive: true, icon: 'category' },
        ...list
      ]);
      this.isAdding.set(false);
    }, 800);
  }

  openEditModal(category: any) {
    this.editingCategory.set(category);
    this.editForm.patchValue({
      name: category.name,
      icon: category.icon || 'category'
    });
  }

  closeModal() {
    this.editingCategory.set(null);
    this.editForm.reset();
  }

  selectIcon(icon: string) {
    this.editForm.patchValue({ icon });
  }

  saveEdit() {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    setTimeout(() => {
      const updatedData = this.editForm.value;
      this.categories.update(list => list.map(c => {
        if (c.id === this.editingCategory()?.id) {
          return { ...c, ...updatedData };
        }
        return c;
      }));
      this.isSaving.set(false);
      this.closeModal();
    }, 600);
  }
}
