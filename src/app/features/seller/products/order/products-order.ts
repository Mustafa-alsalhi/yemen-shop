import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-order.html',
  styleUrl: './products-order.css'
})
export class ProductsOrder {
  isSaving = signal(false);

  products = signal([
    { id: 101, name: 'تصميم موقع تعريفي للشركات', category: 'برمجيات وحلول رقمية', price: '2,500', stock: null, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&q=80' },
    { id: 102, name: 'جهاز حاسوب محمول للأعمال', category: 'إلكترونيات وأجهزة ذكية', price: '4,200', stock: 12, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80' },
    { id: 103, name: 'عقد صيانة سنوي - شامل', category: 'صيانة ودعم فني', price: '12,000', stock: null, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&q=80' },
    { id: 104, name: 'استشارة أمن سيبراني (ساعة)', category: 'استشارات تقنية', price: '500', stock: null, image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=100&q=80' },
    { id: 105, name: 'سيرفر تخزين محلي (NAS)', category: 'إلكترونيات وأجهزة ذكية', price: '3,800', stock: 4, image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=100&q=80' }
  ]);

  moveUp(index: number) {
    if (index === 0) return;
    this.products.update(list => {
      const newList = [...list];
      const temp = newList[index - 1];
      newList[index - 1] = newList[index];
      newList[index] = temp;
      return newList;
    });
  }

  moveDown(index: number) {
    if (index === this.products().length - 1) return;
    this.products.update(list => {
      const newList = [...list];
      const temp = newList[index + 1];
      newList[index + 1] = newList[index];
      newList[index] = temp;
      return newList;
    });
  }

  saveOrder() {
    this.isSaving.set(true);
    setTimeout(() => {
      this.isSaving.set(false);
      alert('تم حفظ الترتيب الجديد للمنتجات! سيظهر هذا الترتيب للزوار في الموقع.');
    }, 1000);
  }
}
