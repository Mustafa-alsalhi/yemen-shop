import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css'
})
export class ProductCreate {
  productForm: FormGroup;
  isSaving = signal(false);
  
  categories = [
    { id: 1, name: 'إلكترونيات' },
    { id: 2, name: 'صيانة' },
    { id: 3, name: 'برمجيات' }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.productForm = this.fb.group({
      type: ['product', Validators.required],
      name: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      discountPrice: [''],
      stock: [''],
      isActive: [true]
    });

    this.productForm.get('type')?.valueChanges.subscribe(type => {
      const stockControl = this.productForm.get('stock');
      if (type === 'product') {
        stockControl?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        stockControl?.setValidators(null);
        stockControl?.setValue('');
      }
      stockControl?.updateValueAndValidity();
    });
  }

  uploadedImages = signal<string[]>([]);

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: any) => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.uploadedImages.update(images => [...images, e.target.result]);
        };
        reader.readAsDataURL(file);
      });
    }
  }

  removeImage(index: number) {
    this.uploadedImages.update(images => images.filter((_, i) => i !== index));
  }

  save() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      alert('يوجد خطأ: الرجاء تعبئة جميع الحقول الإلزامية التي تحتوي على النجمة الحمراء.');
      return;
    }
    
    this.isSaving.set(true);
    setTimeout(() => {
      this.isSaving.set(false);
      alert('تم حفظ ونشر العنصر بنجاح! \n(ملاحظة: البيانات هنا تجريبية وسيتم نقلك للقائمة)');
      this.router.navigate(['/products']);
    }, 1000);
  }

  cancel() {
    this.router.navigate(['/products']);
  }
}
