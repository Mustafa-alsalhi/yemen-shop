import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

interface ContactMessage {
  id: string;
  senderName: string;
  email: string;
  phone?: string;
  messageContent: string;
  date: string;
  status: 'unread' | 'read' | 'replied';
  replyContent?: string;
}

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.css'
})
export class MessagesComponent implements OnInit {

  messages: ContactMessage[] = [];
  filteredMessages: ContactMessage[] = [];
  
  // Selection
  selectedMessage: ContactMessage | null = null;

  // Filters
  searchTerm: string = '';
  activeFilter: 'all' | 'unread' | 'replied' = 'all';

  // Reply Form
  replyForm!: FormGroup;
  isSending: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.replyForm = this.fb.group({
      replyText: ['', [Validators.required, Validators.min(1)]]
    });
  }

  loadMockData(): void {
    this.messages = [
      {
        id: 'M001',
        senderName: 'عبدالله يحيى',
        email: 'abdullah@example.com',
        phone: '+967 712 345 678',
        messageContent: 'السلام عليكم، أواجه مشكلة في إضافة إعلان جديد حيث تظهر رسالة خطأ عند محاولة رفع الصور البانورامية للمتجر الخاص بي.',
        date: '12-05-2024 10:30 ص',
        status: 'unread'
      },
      {
        id: 'M002',
        senderName: 'مؤسسة السعادة التجارية',
        email: 'info@saadah-trd.com',
        phone: '+967 777 111 222',
        messageContent: 'نود الاستفسار عن باقات الإعلانات المفتوحة للشركات الكبيرة، وهل يوجد خصم عند الاشتراك السنوي؟',
        date: '10-05-2024 02:15 م',
        status: 'replied',
        replyContent: 'أهلاً بك، نعم يتوفر لدينا خصم يصل إلى 20% عند الاشتراك بالباقة الذهبية السنوية. سيتم التواصل معكم هاتفياً لترتيب التفاصيل.'
      },
      {
        id: 'M003',
        senderName: 'محمد أحمد',
        email: 'mohammed_ahmed@gmail.com',
        messageContent: 'واجهة المستخدم رائعة جداً والتصفح سريع، أردت فقط إرسال شكري لإدارة الموقع على هذا التطوير.',
        date: '08-05-2024 09:00 ص',
        status: 'read'
      },
      {
        id: 'M004',
        senderName: 'شركة النقل السريع',
        email: 'express@transport.com',
        messageContent: 'الرجاء تحديث موقعنا الجغرافي على خريطة المنشآت حيث تم انتقال المكتب إلى شارع حدة بدلاً من الزبيري.',
        date: '07-05-2024 11:20 ص',
        status: 'unread'
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredMessages = this.messages.filter(msg => {
      // 1. Text Search Filter
      const matchSearch = msg.senderName.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
                          msg.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      // 2. Status Filter
      if (this.activeFilter === 'unread' && msg.status !== 'unread') return false;
      if (this.activeFilter === 'replied' && msg.status !== 'replied') return false;

      return matchSearch;
    });
  }

  setFilter(filter: 'all' | 'unread' | 'replied'): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  selectMessage(msg: ContactMessage): void {
    this.selectedMessage = msg;
    
    // Automatically mark as read if it was unread
    if (msg.status === 'unread') {
      msg.status = 'read';
    }

    // Reset reply form
    this.replyForm.reset();
  }

  sendReply(): void {
    if (this.replyForm.invalid || !this.selectedMessage) return;

    this.isSending = true;

    // Simulate Network Request
    setTimeout(() => {
      if (this.selectedMessage) {
        this.selectedMessage.status = 'replied';
        this.selectedMessage.replyContent = this.replyForm.value.replyText;
      }
      this.isSending = false;
      this.replyForm.reset();
      this.applyFilters();
    }, 1200);
  }

  getSnippet(text: string): string {
    return text.length > 50 ? text.substring(0, 47) + '...' : text;
  }
}
