import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-content-comments',
  standalone: true,
  imports: [CommonModule, FormsModule],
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

  // Reply Drawer State
  replyingComment: any = null;
  replyText = '';

  get filteredComments() {
    if (this.filterStatus() === 'all') return this.comments();
    return this.comments().filter(c => c.status === this.filterStatus());
  }

  setFilter(status: string) {
    this.filterStatus.set(status);
  }

  // --- CRUD ACTIONS --- 
  
  deleteComment(id: number) {
    if (confirm('هل أنت متأكد من حذف هذا التعليق / المراجعة نهائياً؟')) {
      this.comments.update(list => list.filter(c => c.id !== id));
    }
  }

  markAsRead(id: number) {
    this.comments.update(list => list.map(c => {
      if (c.id === id) {
        return { ...c, status: 'read' };
      }
      return c;
    }));
  }

  openReplyDrawer(comment: any) {
    // If it's new, implicitly mark as read when we open it to reply
    if (comment.status === 'new') {
      this.markAsRead(comment.id);
    }
    
    this.replyingComment = comment;
    this.replyText = '';
  }

  closeReplyDrawer() {
    this.replyingComment = null;
    this.replyText = '';
  }

  sendReply() {
    if (this.replyingComment && this.replyText.trim()) {
      this.comments.update(list => list.map(c => {
        if (c.id === this.replyingComment.id) {
          return { ...c, status: 'replied' };
        }
        return c;
      }));
      this.closeReplyDrawer();
    }
  }
}
