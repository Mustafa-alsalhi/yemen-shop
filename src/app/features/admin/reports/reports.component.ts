import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

export interface ReportedContentSnapshot {
  id: string; // The ID of the ad/store/user
  title: string;
  image: string;
  ownerName: string;
}

export interface ComplaintReport {
  id: string; // e.g. REP-8921
  reporterName: string;
  reporterEmail: string;
  targetType: 'إعلان' | 'منشأة' | 'مستخدم';
  reasonCategory: 'محتوى غير لائق' | 'احتيال' | 'إعلان وهمي' | 'أخرى';
  shortReason: string;
  fullDescription: string;
  date: string;
  status: 'جديد' | 'قيد المراجعة' | 'تم اتخاذ إجراء' | 'ملغى';
  targetSnapshot: ReportedContentSnapshot;
  // History tracking
  adminNote?: string;
  actionTaken?: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  reports: ComplaintReport[] = [];
  filteredReports: ComplaintReport[] = [];

  // Filters
  searchQuery: string = '';
  selectedStatus: string = 'الكل';
  selectedTargetType: string = 'الكل';
  selectedReason: string = 'الكل';

  statusList = ['الكل', 'جديد', 'قيد المراجعة', 'تم اتخاذ إجراء', 'ملغى'];
  targetTypeList = ['الكل', 'إعلان', 'منشأة', 'مستخدم'];
  reasonList = ['الكل', 'محتوى غير لائق', 'احتيال', 'إعلان وهمي', 'أخرى'];

  // Modal States
  isResolutionModalOpen = false;
  selectedReport: ComplaintReport | null = null;
  resolutionForm!: FormGroup;

  // Visual state
  isSubmitting = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.resolutionForm = this.fb.group({
      adminNote: ['', [Validators.required, Validators.minLength(5)]]
    });
    this.loadMockData();
  }

  loadMockData(): void {
    this.reports = [
      {
        id: 'REP-1024',
        reporterName: 'عبدالله السقاف',
        reporterEmail: 'abdullah.s@example.com',
        targetType: 'إعلان',
        reasonCategory: 'احتيال',
        shortReason: 'طلب تحويل مبلغ مالي كعربون',
        fullDescription: 'المعلن يطلب تحويل مبلغ 100 دولار كعربون لحجز الهاتف قبل المعاينة، وهذا يخالف سياسة المنصة ويبدو كعملية نصب واضحة.',
        date: '2023-11-25 14:30',
        status: 'جديد',
        targetSnapshot: {
          id: 'AD-3392',
          title: 'ايفون 14 برو ماكس بسعر مغري جداً',
          image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=200&fit=crop',
          ownerName: 'المعلن: زائر مجهول'
        }
      },
      {
        id: 'REP-1025',
        reporterName: 'مريم سعيد',
        reporterEmail: 'maryam99@example.com',
        targetType: 'منشأة',
        reasonCategory: 'محتوى غير لائق',
        shortReason: 'صور غير لائقة في معرض المتجر',
        fullDescription: 'المنشأة تضع صوراً ترويجية لا تتناسب مع الذوق العام وتحتوي على مشاهد غير مقبولة ضمن معرض صور منتجاتها.',
        date: '2023-11-26 09:15',
        status: 'قيد المراجعة',
        targetSnapshot: {
          id: 'STR-551',
          title: 'متجر ليالي للأناقة',
          image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=200&fit=crop',
          ownerName: 'المالك: أحمد فؤاد'
        }
      },
      {
        id: 'REP-1028',
        reporterName: 'سالم أحمد',
        reporterEmail: 'salem.a@example.com',
        targetType: 'إعلان',
        reasonCategory: 'إعلان وهمي',
        shortReason: 'السيارة غير متوفرة',
        fullDescription: 'قمت بالاتصال بالمعلن وأخبرني أن السيارة غير موجودة أصلاً وأنه استخدم الصورة لجذب الانتباه فقط لبيع سيارات أخرى.',
        date: '2023-11-24 16:45',
        status: 'تم اتخاذ إجراء',
        adminNote: 'تم التحقق من البلاغ وثبتت المخالفة. تم توجيه إنذار أخير للمعلن وحذف الإعلان المضلل.',
        actionTaken: 'توجيه إنذار وحذف الإعلان',
        targetSnapshot: {
          id: 'AD-8402',
          title: 'تويوتا كامري 2023 وكالة',
          image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=300&h=200&fit=crop',
          ownerName: 'المعلن: معرض القمة'
        }
      },
      {
        id: 'REP-1033',
        reporterName: 'نظام الكشف الآلي (AI)',
        reporterEmail: 'system@yemenshop.null',
        targetType: 'مستخدم',
        reasonCategory: 'احتيال',
        shortReason: 'نشاط مشبوه، إنشاء إعلانات مكررة',
        fullDescription: 'المستخدم قام بنشر 50 إعلان متطابق خلال 3 دقائق من عناوين IP مختلفة. احتمالية وجود بوت ضار.',
        date: '2023-11-27 11:00',
        status: 'جديد',
        targetSnapshot: {
          id: 'USR-992',
          title: 'حساب المستخدم: User_949X',
          image: 'https://ui-avatars.com/api/?name=User+949X&background=0D8ABC&color=fff',
          ownerName: 'مستخدم مسجل حديثاً'
        }
      }
    ];
    this.filterReports();
  }

  // Filtering Logic
  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.filterReports();
  }

  onFilterChange(): void {
    this.filterReports();
  }

  filterReports(): void {
    this.filteredReports = this.reports.filter(report => {
      const matchSearch = report.id.toLowerCase().includes(this.searchQuery) || 
                          report.reporterName.toLowerCase().includes(this.searchQuery);
      
      const matchStatus = this.selectedStatus === 'الكل' || report.status === this.selectedStatus;
      const matchTarget = this.selectedTargetType === 'الكل' || report.targetType === this.selectedTargetType;
      const matchReason = this.selectedReason === 'الكل' || report.reasonCategory === this.selectedReason;
      
      return matchSearch && matchStatus && matchTarget && matchReason;
    });
  }

  // Review Modal Logic
  openReviewModal(report: ComplaintReport): void {
    this.selectedReport = report;
    
    // Auto-update status to 'Under Review' if it was new
    if (this.selectedReport.status === 'جديد') {
      const idx = this.reports.findIndex(r => r.id === this.selectedReport!.id);
      if (idx > -1) {
        this.reports[idx].status = 'قيد المراجعة';
        this.selectedReport.status = 'قيد المراجعة';
      }
    }
    
    // Preset form if note exists
    this.resolutionForm.reset({
      adminNote: this.selectedReport.adminNote || ''
    });
    
    this.isSubmitting = false;
    this.isResolutionModalOpen = true;
  }

  closeReviewModal(): void {
    this.isResolutionModalOpen = false;
    this.selectedReport = null;
  }

  submitAction(actionType: 'حذف' | 'إنذار' | 'تجاهل'): void {
    if (this.resolutionForm.invalid) {
      this.resolutionForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const note = this.resolutionForm.value.adminNote;
    
    // Simulate API Delay
    setTimeout(() => {
      if (this.selectedReport) {
        const idx = this.reports.findIndex(r => r.id === this.selectedReport!.id);
        if (idx > -1) {
          const repToUpdate = this.reports[idx];
          
          if (actionType === 'تجاهل') {
            repToUpdate.status = 'ملغى';
            repToUpdate.actionTaken = 'تم تجاهل البلاغ';
          } else {
            repToUpdate.status = 'تم اتخاذ إجراء';
            if (actionType === 'حذف') {
              repToUpdate.actionTaken = 'حذف المحتوى المخالف بشكل نهائي';
            } else if (actionType === 'إنذار') {
              repToUpdate.actionTaken = 'توجيه إنذار رسمي';
            }
          }
          
          repToUpdate.adminNote = note;
        }
      }
      
      this.filterReports();
      this.isSubmitting = false;
      this.closeReviewModal();
    }, 500); // 500ms delay for visual feedback
  }
}
