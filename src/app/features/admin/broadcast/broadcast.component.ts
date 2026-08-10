import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface BroadcastNotification {
  id: string;
  title: string;
  targetAudience: 'all' | 'consumers' | 'advertisers';
  timestamp: string;
  status: 'success' | 'failed' | 'pending';
}

@Component({
  selector: 'app-broadcast',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './broadcast.component.html',
  styleUrl: './broadcast.component.css'
})
export class BroadcastComponent implements OnInit {
  broadcastForm!: FormGroup;
  historyLogs: BroadcastNotification[] = [];
  
  isSending: boolean = false;
  showToast: boolean = false;
  toastMessage: string = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockHistory();
  }

  initForm(): void {
    this.broadcastForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      targetAudience: ['', Validators.required]
    });
  }

  loadMockHistory(): void {
    this.historyLogs = [
      {
        id: 'N101',
        title: 'تحديث سياسة الخصوصية الجديدة',
        targetAudience: 'all',
        timestamp: '2024-03-22 10:00:00',
        status: 'success'
      },
      {
        id: 'N102',
        title: 'خصم 50% على جميع باقات الإعلانات المميزة',
        targetAudience: 'advertisers',
        timestamp: '2024-03-21 15:30:22',
        status: 'success'
      },
      {
        id: 'N103',
        title: 'عطل فني في خوادم الدفع',
        targetAudience: 'consumers',
        timestamp: '2024-03-20 09:12:00',
        status: 'failed'
      },
      {
        id: 'N104',
        title: 'عروض شهر رمضان المبارك قريباً!',
        targetAudience: 'all',
        timestamp: '2024-03-19 18:45:00',
        status: 'success'
      },
      {
        id: 'N105',
        title: 'تنبيه: مراجعة تراخيص المتاجر',
        targetAudience: 'advertisers',
        timestamp: '2024-03-18 11:20:00',
        status: 'success'
      }
    ];
  }

  getTargetName(key: string): string {
    const targets: Record<string, string> = {
       'all': 'كافة المستخدمين',
       'consumers': 'المستهلكين فقط',
       'advertisers': 'المعلنين وأصحاب المنشآت'
    };
    return targets[key] || 'غير معروف';
  }

  triggerToast(msg: string): void {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 4000); // hide after 4 sec
  }

  sendBroadcast(): void {
    if (this.broadcastForm.invalid) {
      this.broadcastForm.markAllAsTouched();
      return;
    }

    this.isSending = true;

    // Simulate API request
    setTimeout(() => {
      this.isSending = false;
      
      const newLog: BroadcastNotification = {
        id: 'N' + Math.floor(Math.random() * 1000 + 200),
        title: this.broadcastForm.value.title,
        targetAudience: this.broadcastForm.value.targetAudience,
        timestamp: new Date().toLocaleString('en-US', { hour12: false }).replace(',', ''),
        status: 'success'
      };

      // Add to top of array
      this.historyLogs.unshift(newLog);
      
      this.broadcastForm.reset();
      this.broadcastForm.get('targetAudience')?.setValue(''); // reset dropdown default
      
      this.triggerToast('تم إرسال الإشعار الجماعي بنجاح!');
    }, 2000);
  }
}
