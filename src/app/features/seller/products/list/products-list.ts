import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css'
})
export class ProductsList {
  products = signal([
    { id: 1, name: 'خادم ويب احترافي', type: 'service', price: 1500, stock: null, status: 'active', image: 'https://placehold.co/100/1A365D/FFF?text=Service' },
    { id: 2, name: 'لابتوب ديل XPS 13', type: 'product', price: 5500, stock: 15, status: 'active', image: 'https://placehold.co/100/10B981/FFF?text=Laptop' },
    { id: 3, name: 'اشتراك صيانة سنوي', type: 'service', price: 900, stock: null, status: 'inactive', image: 'https://placehold.co/100/1A365D/FFF?text=Service' },
    { id: 4, name: 'شاشة سامسونج 27 بوصة', type: 'product', price: 1200, stock: 5, status: 'active', image: 'https://placehold.co/100/10B981/FFF?text=Monitor' },
  ]);

  filterType = signal('all');

  // Modal State
  editingProduct = signal<any>(null);
  editForm: FormGroup;
  isSaving = signal(false);

  constructor(private fb: FormBuilder) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      stock: ['']
    });
  }

  get filteredProducts() {
    if (this.filterType() === 'all') return this.products();
    return this.products().filter(p => p.type === this.filterType());
  }

  setFilter(type: string) {
    this.filterType.set(type);
  }

  openEditModal(product: any) {
    this.editingProduct.set(product);
    this.editForm.patchValue({
      name: product.name,
      price: product.price,
      stock: product.stock
    });
    // Dynamically adjust validator for stock based on type
    if (product.type === 'product') {
      this.editForm.get('stock')?.setValidators([Validators.required, Validators.min(0)]);
    } else {
      this.editForm.get('stock')?.clearValidators();
    }
    this.editForm.get('stock')?.updateValueAndValidity();
  }

  closeModal() {
    this.editingProduct.set(null);
    this.editForm.reset();
  }

  saveEdit() {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    setTimeout(() => {
      const updatedData = this.editForm.value;
      this.products.update(list => list.map(p => {
        if (p.id === this.editingProduct()?.id) {
          return { ...p, ...updatedData };
        }
        return p;
      }));
      this.isSaving.set(false);
      this.closeModal();
    }, 600);
  }
}
