import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-following-ads',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">إعلانات المتابعون</h2>
        <p class="page-subtitle">أحدث العروض من الحسابات والمتاجر التي تتابعها</p>
      </div>

      <div class="empty-state">
        <div class="empty-icon">🔔</div>
        <h3>لا توجد إعلانات جديدة حالياً</h3>
        <p>قم بمتابعة المزيد من المتاجر والأشخاص الموثوقين لتصلك إعلاناتهم فور نشرها.</p>
        <button class="btn-primary">ابحث عن متاجر</button>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .empty-state { text-align: center; padding: 5rem 1rem; background: var(--brand-off-white, #f8fafc); border-radius: 1rem; border: 1px dashed var(--text-muted); }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: 0.8; }
    .empty-state h3 { font-size: 1.4rem; color: var(--text-primary); margin-bottom: 0.5rem; font-weight: 800;}
    .empty-state p { color: var(--text-secondary); margin-bottom: 1.5rem; max-width: 400px; margin-inline: auto; line-height: 1.5; }
    
    .btn-primary { background: linear-gradient(135deg, var(--brand-dark-teal), var(--brand-water-green)); color: white; padding: 0.8rem 2rem; border-radius: 2rem; display: inline-block; border: none; font-weight: 800; cursor: pointer; transition: transform 0.2s; font-size: 1rem; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(20, 184, 166, 0.25); }
  `]
})
export class FollowingAds {}
