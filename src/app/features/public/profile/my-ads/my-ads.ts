import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-my-ads',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="my-ads-container">
      <div class="header-action">
        <h2>إعلاناتي</h2>
        <button class="btn-primary" routerLink="/add-ad">
          <span class="material-icons-round">add</span> إعلان جديد
        </button>
      </div>

      <div class="tabs">
        <button class="tab active">النشطة (0)</button>
        <button class="tab">قيد المراجعة (0)</button>
        <button class="tab">المنتهية (0)</button>
      </div>

      <div class="empty-state">
        <div class="empty-icon">📢</div>
        <h3>لم تقم بنشر أي إعلانات بعد!</h3>
        <p>ابدأ الآن ببيع أغراضك القديمة أو تقديم خدماتك للآلاف من المستخدمين بكل سهولة.</p>
        <button class="btn-outline" routerLink="/add-ad">أضف إعلانك الأول</button>
      </div>
    </div>
  `,
  styles: [`
    .my-ads-container { display: flex; flex-direction: column; gap: 1.5rem; }
    .header-action { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .header-action h2 { margin: 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    
    .tabs { display: flex; gap: 1rem; border-bottom: 2px solid var(--border-light); padding-bottom: 0px; }
    .tab { background: none; border: none; padding: 0.8rem 1.5rem; font-weight: 700; color: var(--text-muted); cursor: pointer; border-bottom: 3px solid transparent; margin-bottom: -2px; font-size: 1rem; transition: all 0.2s; }
    .tab:hover { color: var(--brand-water-green); }
    .tab.active { color: var(--brand-dark-teal); border-bottom-color: var(--brand-fiery-orange); }

    .empty-state { text-align: center; padding: 4rem 1rem; background: var(--brand-off-white, #f8fafc); border-radius: 1rem; margin-top: 1rem; border: 1px dashed var(--text-muted); }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: 0.8; }
    .empty-state h3 { font-size: 1.4rem; color: var(--text-primary); margin-bottom: 0.5rem; font-weight: 800;}
    .empty-state p { color: var(--text-secondary); margin-bottom: 1.5rem; max-width: 400px; margin-inline: auto; line-height: 1.5; }
    
    .btn-primary { background: linear-gradient(135deg, var(--brand-dark-teal), var(--brand-water-green)); color: white; padding: 0.6rem 1.2rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.4rem; border: none; font-weight: 700; cursor: pointer; transition: transform 0.2s; text-decoration: none; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); }
    
    .btn-outline { background: transparent; color: var(--brand-water-green); padding: 0.6rem 2rem; border-radius: 2rem; border: 2px solid var(--brand-water-green); font-weight: 700; cursor: pointer; transition: all 0.2s; }
    .btn-outline:hover { background: var(--brand-water-green); color: white; }
  `]
})
export class MyAds {}
