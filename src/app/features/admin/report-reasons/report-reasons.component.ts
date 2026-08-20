import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface ReportReason {
  id: number;
  text: string;
  targetCategory: string;
  isActive: boolean;
}

@Component({
  selector: 'app-report-reasons',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './report-reasons.component.html',
  styleUrl: './report-reasons.component.css'
})
export class ReportReasonsComponent implements OnInit {
  reasons: ReportReason[] = [];
  filteredReasons: ReportReason[] = [];
  searchQuery: string = '';

  showModal: boolean = false;
  reasonForm!: FormGroup;
  isEditMode: boolean = false;
  currentReasonId: number | null = null;
  targetCategories = ['إعلانات', 'منشآت', 'تقييمات المستخدمين'];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.reasonForm = this.fb.group({
      text: ['', [Validators.required, Validators.minLength(3)]],
      targetCategory: ['إعلانات', Validators.required],
      isActive: [true]
    });
  }

  loadMockData(): void {
    this.reasons = [
      { id: 1, text: 'احتيال مالي أو طلبات مشبوهة', targetCategory: 'إعلانات', isActive: true },
      { id: 2, text: 'محتوى غير لائق أو مسيء', targetCategory: 'إعلانات', isActive: true },
      { id: 3, text: 'منشأة وهمية لا وجود لها', targetCategory: 'منشآت', isActive: true },
      { id: 4, text: 'تقييم كيدي أو مزعج', targetCategory: 'تقييمات المستخدمين', isActive: false },
      { id: 5, text: 'سلع ممنوعة أو مخالفة للقانون', targetCategory: 'إعلانات', isActive: true },
    ];
    this.filteredReasons = [...this.reasons];
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredReasons = this.reasons.filter(reason => 
      reason.text.toLowerCase().includes(this.searchQuery) || 
      reason.targetCategory.toLowerCase().includes(this.searchQuery)
    );
  }

  toggleStatus(reason: ReportReason): void {
    reason.isActive = !reason.isActive;
    // Call API to update status here
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.currentReasonId = null;
    this.reasonForm.reset({ targetCategory: 'إعلانات', isActive: true });
    this.showModal = true;
  }

  openEditModal(reason: ReportReason): void {
    this.isEditMode = true;
    this.currentReasonId = reason.id;
    this.reasonForm.patchValue({
      text: reason.text,
      targetCategory: reason.targetCategory,
      isActive: reason.isActive
    });
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveReason(): void {
    if (this.reasonForm.invalid) {
      this.reasonForm.markAllAsTouched();
      return;
    }

    const formData = this.reasonForm.value;

    if (this.isEditMode && this.currentReasonId) {
      const index = this.reasons.findIndex(r => r.id === this.currentReasonId);
      if (index !== -1) {
        this.reasons[index] = { ...this.reasons[index], ...formData };
      }
    } else {
      const newId = Math.max(...this.reasons.map(r => r.id), 0) + 1;
      this.reasons.push({ id: newId, ...formData });
    }

    // Reset list and close modal
    this.searchQuery = '';
    this.filteredReasons = [...this.reasons];
    this.closeModal();
  }

  deleteReason(id: number): void {
    if (confirm('هل أنت متأكد من حذف سبب البلاغ هذا؟')) {
      this.reasons = this.reasons.filter(r => r.id !== id);
      this.filteredReasons = this.filteredReasons.filter(r => r.id !== id);
      // Call API to delete here
    }
  }
}
