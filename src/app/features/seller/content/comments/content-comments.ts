import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-comments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-comments.html',
  styleUrl: './content-comments.css'
})
export class ContentComments {
  comments = signal([
    { id: 1, author: 'أحمد سعيد', email: 'ahmed@example.com', date: 'منذ ساعتين', content: 'هل يتوفر ضمان على المنتج؟', type: 'product', target: 'لابتوب ديل XPS 13', status: 'new' },
    { id: 2, author: 'نورة العبدالله', email: 'noura@example.com', date: 'أمس', content: 'خدمة ممتازة وفريق الدعم متعاون جداً', type: 'general', target: 'المنشأة', status: 'read' },
    { id: 3, author: 'سعود فهد', email: 'saud@example.com', date: 'منذ يومين', content: 'أريد الاستفسار عن خدمة الشحن لمناطق الجنوب', type: 'service', target: 'شحن المنتجات', status: 'replied' }
  ]);

  filterStatus = signal('all');

  get filteredComments() {
    if (this.filterStatus() === 'all') return this.comments();
    return this.comments().filter(c => c.status === this.filterStatus());
  }

  setFilter(status: string) {
    this.filterStatus.set(status);
  }
}
