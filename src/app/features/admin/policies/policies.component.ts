import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface PageItem {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
}

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.css'
})
export class PoliciesComponent implements OnInit {
  
  pages: PageItem[] = [];
  activePageId: string = '';
  
  policyForm!: FormGroup;
  isSaving: boolean = false;
  showToast: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
    if(this.pages.length > 0) {
      this.selectPage(this.pages[0]);
    }
  }

  initForm(): void {
    this.policyForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required]
    });
  }

  loadMockData(): void {
    this.pages = [
      {
        id: 'P01',
        title: 'شروط الاستخدام',
        lastUpdated: '12-03-2024',
        content: '<h1>شروط الاستخدام لمنصة اليمن شوب</h1><p>مرحباً بك في منصتنا. باستخدامك لهذه المنصة، فإنك توافق على الشروط والأحكام التالية...</p><ul><li>الالتزام بالقوانين المحلية.</li><li>عدم نشر محتوى مسيء.</li></ul>'
      },
      {
        id: 'P02',
        title: 'سياسة الخصوصية',
        lastUpdated: '15-01-2024',
        content: '<h1>سياسة الخصوصية وحماية البيانات</h1><p>نحن نأخذ خصوصيتك على محمل الجد. يتم تشفير بياناتك ولا يتم مشاركتها مع أطراف ثالثة إلا في الحالات الموضحة أدناه.</p>'
      },
      {
        id: 'P03',
        title: 'من نحن',
        lastUpdated: '01-11-2023',
        content: '<p>منصة اليمن شوب هي المنصة الرقمية الأولى التي تجمع بين المستهلكين وأصحاب المنشآت في بيئة تقنية حديثة وموثوقة.</p>'
      },
      {
        id: 'P04',
        title: 'سياسة الاسترجاع المالي',
        lastUpdated: '20-02-2024',
        content: '<p>يحق للعميل طلب استرجاع الأموال المدفوعة مقابل الإعلانات خلال 24 ساعة من الدفع في حال عدم تفعيل الإعلان.</p>'
      }
    ];
  }

  selectPage(page: PageItem): void {
    this.activePageId = page.id;
    this.policyForm.patchValue({
      title: page.title,
      content: page.content // In a real app with ngx-quill, this HTML binds perfectly. For now, it's bound to a standard format wrapper.
    });
  }

  getActivePageName(): string {
    return this.pages.find(p => p.id === this.activePageId)?.title || '';
  }

  savePage(): void {
    if (this.policyForm.invalid) {
      this.policyForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    // Simulate API request
    setTimeout(() => {
      const idx = this.pages.findIndex(p => p.id === this.activePageId);
      if (idx !== -1) {
        this.pages[idx].title = this.policyForm.value.title;
        this.pages[idx].content = this.policyForm.value.content;
        this.pages[idx].lastUpdated = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
      }

      this.isSaving = false;
      this.triggerToast();
    }, 1500);
  }

  triggerToast(): void {
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
  
  // Fake Rich Text Editor Toolbar actions (Simulation)
  execCommand(cmd: string): void {
    // In a pure angular setup without ngx-quill, we can gently mock formatting if needed,
    // but the actual reactive form binding handles the HTML data output for the component.
    alert(`This simulates the WYSIWYG toolbar action: ${cmd}. For full functionality, npm install ngx-quill is required in production.`);
  }
}
