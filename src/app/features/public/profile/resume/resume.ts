import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">السيرة الذاتية والخبرات</h2>
        <p class="page-subtitle">أكمل ملفك المهني للحصول على فرص عمل وعمولات أفضل</p>
      </div>

      <div class="resume-upload-box">
        <span class="material-icons-round upload-icon">cloud_upload</span>
        <h3>ارفع سيرتك الذاتية (PDF, DOCX)</h3>
        <p>الحد الأقصى لحجم الملف هو 5 ميجابايت.</p>
        <button class="btn-outline">اختر ملفاً</button>
      </div>

      <div class="resume-section">
        <div class="section-top">
          <h3>المهارات</h3>
          <button class="btn-icon"><span class="material-icons-round">add</span></button>
        </div>
        <div class="skills-list">
          <span class="skill-tag">التسويق الرقمي</span>
          <span class="skill-tag">إدارة المبيعات</span>
          <span class="skill-tag">التواصل</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .resume-upload-box { border: 2px dashed var(--brand-water-green); border-radius: 1rem; padding: 3rem 1.5rem; text-align: center; background: rgba(20, 184, 166, 0.03); transition: all 0.3s; }
    .resume-upload-box:hover { background: rgba(20, 184, 166, 0.08); border-color: var(--brand-dark-teal); }
    .upload-icon { font-size: 3.5rem; color: var(--brand-water-green); margin-bottom: 1rem; }
    .resume-upload-box h3 { margin: 0 0 0.5rem 0; font-size: 1.2rem; color: var(--text-primary); }
    .resume-upload-box p { margin: 0 0 1.5rem 0; color: var(--text-muted); font-size: 0.9rem; }
    
    .btn-outline { background: white; color: var(--brand-water-green); border: 2px solid var(--brand-water-green); padding: 0.7rem 2rem; border-radius: 2rem; font-weight: 800; cursor: pointer; transition: all 0.2s; }
    .btn-outline:hover { background: var(--brand-water-green); color: white; box-shadow: 0 4px 12px rgba(20, 184, 166, 0.2); }
    
    .resume-section { border-top: 1px solid var(--border-light); padding-top: 1.5rem; }
    .section-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .section-top h3 { margin: 0; color: var(--brand-dark-teal); font-size: 1.2rem; }
    .btn-icon { background: rgba(20, 184, 166, 0.1); color: var(--brand-water-green); border: none; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
    .btn-icon:hover { background: var(--brand-water-green); color: white; }
    
    .skills-list { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .skill-tag { background: var(--brand-off-white, #f8fafc); color: var(--text-primary); padding: 0.5rem 1rem; border-radius: 2rem; font-size: 0.85rem; font-weight: 700; border: 1px solid var(--border-light); }
  `]
})
export class Resume {}
