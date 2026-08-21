import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-content-news',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './content-news.html',
  styleUrl: './content-news.css'
})
export class ContentNews {
  newsList = [
    { id: 1, title: 'افتتاح فرعنا الجديد في مدينة الرياض', content: 'نحن سعداء بالإعلان عن افتتاح فرعنا الجديد والذي سيبدأ العمل في مطلع الشهر القادم ليغطي احتياجاتكم بأفضل صورة ممكنة.', date: '2023-11-15', status: 'published', views: 420 },
    { id: 2, title: 'شراكة إستراتيجية مع مقدمي خدمات الدفع', content: 'تم توقيع اتفاقية استراتيجية مع كبرى شركات الدفع لتسهيل عملية الشراء لعملائنا الكرام وتوفير خيارات متعددة وآمنة.', date: '2023-10-22', status: 'published', views: 315 },
    { id: 3, title: 'إطلاق النسخة المحدثة من سلسلة كورسات التجارة', content: 'انطلاق النسخة المحدثة بمزايا رائعة تشمل دروساً عملية جديدة واستشارات فردية خاصة مع خبراء التجارة الإلكترونية.', date: '2023-11-20', status: 'draft', views: 0 },
  ];

  selectedNews: any = null;
  showEditDrawer = false;
  showViewDrawer = false;

  openAddModal() {
    this.selectedNews = { id: 0, title: '', content: '', status: 'draft', date: '', views: 0 };
    this.showEditDrawer = true;
  }

  openEditModal(news: any) {
    this.selectedNews = { ...news };
    this.showEditDrawer = true;
  }

  openViewModal(news: any) {
    this.selectedNews = { ...news };
    this.showViewDrawer = true;
  }

  closeModals() {
    this.showEditDrawer = false;
    this.showViewDrawer = false;
    this.selectedNews = null;
  }

  saveNews() {
    if (this.selectedNews && this.selectedNews.title.trim()) {
      if (this.selectedNews.id === 0) {
        // Create logic
        const newId = this.newsList.length > 0 ? Math.max(...this.newsList.map(n => n.id)) + 1 : 1;
        this.selectedNews.id = newId;
        this.selectedNews.date = new Date().toISOString().split('T')[0];
        this.newsList.unshift({ ...this.selectedNews });
      } else {
        // Update logic
        const index = this.newsList.findIndex(n => n.id === this.selectedNews.id);
        if (index !== -1) {
          this.newsList[index] = { ...this.selectedNews };
        }
      }
      this.closeModals();
    }
  }

  deleteNews(id: number) {
    if (confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
      this.newsList = this.newsList.filter(n => n.id !== id);
    }
  }
}
