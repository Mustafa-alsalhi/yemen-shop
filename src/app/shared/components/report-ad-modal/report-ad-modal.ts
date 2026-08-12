import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

export interface ReportReason {
  id: number;
  label: string;
}

@Component({
  selector: 'app-report-ad-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './report-ad-modal.html',
  styleUrl: './report-ad-modal.css'
})
export class ReportAdModalComponent implements OnInit {
  @Input() adId!: number;
  @Input() adTitle: string = '';
  @Output() closeModal = new EventEmitter<void>();
  @Output() reportSubmitted = new EventEmitter<{ adId: number; reasonId: number; details: string }>();

  // Mock reasons — in production these come from API
  reportReasons: ReportReason[] = [
    { id: 1, label: 'إعلان احتيالي أو نصب' },
    { id: 2, label: 'محتوى مسيء أو غير لائق' },
    { id: 3, label: 'سلع ممنوعة أو محظورة' },
    { id: 4, label: 'معلومات مضللة أو كاذبة' },
    { id: 5, label: 'صور غير حقيقية أو مسروقة' },
    { id: 6, label: 'سعر غير واقعي (تلاعب)' },
    { id: 7, label: 'إعلان مكرر / سبام' },
    { id: 8, label: 'انتحال هوية منشأة أو شخص' },
    { id: 9, label: 'سبب آخر' }
  ];

  reportForm!: FormGroup;
  isSubmitting = false;
  showSuccessToast = false;

  ngOnInit(): void {
    this.reportForm = new FormGroup({
      reasonId: new FormControl('', Validators.required),
      details: new FormControl('')
    });
  }

  onBackdropClick(event: Event): void {
    // Only close if clicking the backdrop itself, not child content
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close();
    }
  }

  close(): void {
    this.closeModal.emit();
  }

  submitReport(): void {
    if (this.reportForm.invalid) {
      // Mark fields as touched to show validation
      this.reportForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    // Simulate API call delay
    setTimeout(() => {
      const payload = {
        adId: this.adId,
        reasonId: +this.reportForm.value.reasonId,
        details: this.reportForm.value.details || ''
      };

      this.reportSubmitted.emit(payload);
      this.isSubmitting = false;
      this.showSuccessToast = true;

      // Auto-close after showing success
      setTimeout(() => {
        this.showSuccessToast = false;
        this.close();
      }, 2500);
    }, 1200);
  }
}
