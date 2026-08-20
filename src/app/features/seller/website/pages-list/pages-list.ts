import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pages-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pages-list.html',
  styleUrl: './pages-list.css'
})
export class PagesList {
  pages = [
    { id: 1, name: 'سياسة الخصوصية', content: 'نحن نهتم بخصوصيتك ونعمل على حمايتها بما يتوافق مع القوانين.', status: 'published', lastUpdate: '2023-10-15', views: 342 },
    { id: 2, name: 'الشروط والأحكام', content: 'شروط استخدام المنصة والتعامل مع الخدمات والمنتجات المقدمة.', status: 'published', lastUpdate: '2023-09-20', views: 890 },
    { id: 3, name: 'الأسئلة الشائعة', content: 'كيف أطلب؟ متى يصل طلبي؟ تعرف على أهم الأسئلة وإجاباتها.', status: 'draft', lastUpdate: '2023-11-01', views: 0 },
    { id: 4, name: 'فروعنا', content: 'المركز الفلاني، شارع كذا... تواصل معنا لزيارة أقرب فرع.', status: 'published', lastUpdate: '2023-10-30', views: 1205 },
  ];

  selectedPage: any = null;
  showEditModal = false;
  showViewModal = false;

  openViewModal(page: any) {
    this.selectedPage = { ...page };
    this.showViewModal = true;
  }

  openEditModal(page: any) {
    this.selectedPage = { ...page };
    this.showEditModal = true;
  }

  openAddModal() {
    this.selectedPage = { id: 0, name: '', content: '', status: 'draft', lastUpdate: '', views: 0 };
    this.showEditModal = true;
  }

  closeModals() {
    this.showEditModal = false;
    this.showViewModal = false;
    this.selectedPage = null;
  }

  savePage() {
    if (this.selectedPage) {
      this.selectedPage.lastUpdate = new Date().toISOString().split('T')[0];
      if (this.selectedPage.id === 0) {
        // Add new page
        this.selectedPage.id = this.pages.length > 0 ? Math.max(...this.pages.map(p => p.id)) + 1 : 1;
        this.pages.unshift({ ...this.selectedPage });
      } else {
        // Update existing
        const index = this.pages.findIndex(p => p.id === this.selectedPage.id);
        if (index !== -1) {
          this.pages[index] = { ...this.selectedPage };
        }
      }
    }
    this.closeModals();
  }

  deletePage(id: number) {
    if (confirm('هل أنت متأكد من رغبتك في حذف هذه الصفحة نهائياً؟ لا يمكن التراجع عن هذا الإجراء.')) {
      this.pages = this.pages.filter(p => p.id !== id);
    }
  }
}
