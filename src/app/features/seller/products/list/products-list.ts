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
      discountPrice: ['', [Validators.min(0)]],
      stock: [''],
      image: [''],
      status: ['active'],
      type: ['product'],
      description: [''],
      category: ['']
    });

    // Reactively update stock validators based on type
    this.editForm.get('type')?.valueChanges.subscribe(type => {
      const stockControl = this.editForm.get('stock');
      if (type === 'product') {
        stockControl?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        stockControl?.clearValidators();
      }
      stockControl?.updateValueAndValidity();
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
      discountPrice: product.discountPrice || '',
      stock: product.stock,
      image: product.image,
      status: product.status,
      type: product.type,
      description: product.description || '',
      category: product.category || ''
    });
  }

  openAddModal() {
    this.editingProduct.set({ id: 0, name: '', type: 'product', price: 0, discountPrice: null, stock: null, status: 'active', image: '', description: '', category: '' });
    this.editForm.reset({
      name: '',
      price: '',
      discountPrice: '',
      stock: '',
      image: '',
      status: 'active',
      type: 'product',
      description: '',
      category: ''
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        // Display base64 string as temporary image immediately
        this.editForm.patchValue({
          image: e.target.result
        });
        this.editForm.get('image')?.updateValueAndValidity();
      };
      reader.readAsDataURL(file);
    }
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
      const current = this.editingProduct();
      
      if (current?.id === 0) {
        // Create New Product
        const newId = this.products().length > 0 ? Math.max(...this.products().map(p => p.id)) + 1 : 1;
        const newItem = { id: newId, ...updatedData };
        this.products.update(list => [newItem, ...list]);
      } else {
        // Update Existing Product
        this.products.update(list => list.map(p => {
          if (p.id === current?.id) {
            return { ...p, ...updatedData };
          }
          return p;
        }));
      }
      
      this.isSaving.set(false);
      this.closeModal();
    }, 600);
  }
}
