import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-lf-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class AdminLFCategories implements OnInit {

  categories = [
    { id: 1, name: 'مركبات', icon: 'directions_car', lostCount: 120, foundCount: 45, status: 'نشط', createdAt: '2025-01-15' },
    { id: 2, name: 'وثائق ومحافظ', icon: 'badge', lostCount: 350, foundCount: 220, status: 'نشط', createdAt: '2025-02-10' },
    { id: 3, name: 'جوالات وإلكترونيات', icon: 'smartphone', lostCount: 512, foundCount: 134, status: 'نشط', createdAt: '2025-01-20' },
    { id: 4, name: 'مفاتيح', icon: 'vpn_key', lostCount: 89, foundCount: 300, status: 'نشط', createdAt: '2025-03-05' },
    { id: 5, name: 'حقائب', icon: 'work', lostCount: 76, foundCount: 41, status: 'نشط', createdAt: '2025-03-12' },
    { id: 6, name: 'مجوهرات وساعات', icon: 'watch', lostCount: 45, foundCount: 12, status: 'غير نشط', createdAt: '2025-06-22' }
  ];

  ngOnInit() {}

  toggleStatus(cat: any) {
    cat.status = cat.status === 'نشط' ? 'غير نشط' : 'نشط';
  }

  deleteCategory(cat: any) {
    if(confirm(`سيتم حذف تصنيف "${cat.name}". هل أنت متأكد؟`)) {
      this.categories = this.categories.filter(c => c.id !== cat.id);
    }
  }

  addCategory() {
    alert('نافذة إضافة تصنيف جديد...');
  }
}
