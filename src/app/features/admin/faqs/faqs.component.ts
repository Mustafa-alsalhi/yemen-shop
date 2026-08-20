import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  isActive: boolean;
  expanded?: boolean;
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.css'
})
export class FaqsComponent implements OnInit {
  faqs: FAQ[] = [];
  filteredFaqs: FAQ[] = [];
  searchQuery: string = '';

  showModal: boolean = false;
  faqForm!: FormGroup;
  isEditMode: boolean = false;
  currentFaqId: number | null = null;
  
  categories = ['عام', 'الحسابات', 'الإعلانات', 'المنشآت', 'الدفع والتسوّق'];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.faqForm = this.fb.group({
      question: ['', [Validators.required, Validators.minLength(5)]],
      answer: ['', [Validators.required, Validators.minLength(10)]],
      category: ['عام', Validators.required],
      isActive: [true]
    });
  }

  loadMockData(): void {
    this.faqs = [
      { id: 1, question: 'كيف يمكنني نشر إعلان جديد؟', answer: 'يمكنك نشر إعلان جديد من خلال النقر على زر "إضافة إعلان" في أعلى الصفحة الرئيسية وتعبئة التفاصيل المطلوبة.', category: 'الإعلانات', isActive: true },
      { id: 2, question: 'طريقة توثيق المنشأة التجارية؟', answer: 'للتوثيق، اذهب إلى إعدادات حسابك ثم "بيانات المنشأة" وارفع صورة السجل التجاري والهوية.', category: 'المنشآت', isActive: true },
      { id: 3, question: 'هل يمكنني استرداد رسوم الباقة؟', answer: 'رسوم الباقات والاشتراكات غير مستردة بعد التفعيل حسب سياسة الاستخدام.', category: 'الدفع والتسوّق', isActive: true },
      { id: 4, question: 'نسيت كلمة المرور لحسابي', answer: 'انقر على "نسيت كلمة المرور" في شاشة تسجيل الدخول وسيتم إرسال رابط استعادة إلى بريدك الإلكتروني.', category: 'الحسابات', isActive: false }
    ];
    this.filteredFaqs = [...this.faqs];
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredFaqs = this.faqs.filter(f => 
      f.question.toLowerCase().includes(this.searchQuery) || 
      f.answer.toLowerCase().includes(this.searchQuery) ||
      f.category.toLowerCase().includes(this.searchQuery)
    );
  }

  toggleStatus(faq: FAQ, event: Event): void {
    event.stopPropagation();
    faq.isActive = !faq.isActive;
  }

  toggleExpand(faq: FAQ): void {
    faq.expanded = !faq.expanded;
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.currentFaqId = null;
    this.faqForm.reset({ category: 'عام', isActive: true });
    this.showModal = true;
  }

  openEditModal(faq: FAQ, event: Event): void {
    event.stopPropagation();
    this.isEditMode = true;
    this.currentFaqId = faq.id;
    this.faqForm.patchValue({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      isActive: faq.isActive
    });
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveFaq(): void {
    if (this.faqForm.invalid) {
      this.faqForm.markAllAsTouched();
      return;
    }

    const formData = this.faqForm.value;

    if (this.isEditMode && this.currentFaqId) {
      const index = this.faqs.findIndex(f => f.id === this.currentFaqId);
      if (index !== -1) {
        this.faqs[index] = { ...this.faqs[index], ...formData };
      }
    } else {
      const newId = Math.max(...this.faqs.map(f => f.id), 0) + 1;
      this.faqs.push({ id: newId, ...formData });
    }

    this.searchQuery = '';
    this.filteredFaqs = [...this.faqs];
    this.closeModal();
  }

  deleteFaq(id: number, event: Event): void {
    event.stopPropagation();
    if (confirm('هل أنت متأكد من حذف هذا السؤال الشائع تماماً؟')) {
      this.faqs = this.faqs.filter(f => f.id !== id);
      this.filteredFaqs = this.filteredFaqs.filter(f => f.id !== id);
    }
  }
}
