import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ratings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">التقييم والمراجعات</h2>
        <p class="page-subtitle">آراء العملاء والمستخدمين حول إعلاناتك وخدمتك</p>
      </div>

      <div class="overall-rating-card">
        <div class="rating-number">4.8</div>
        <div class="stars">
          <span class="material-icons-round active">star</span>
          <span class="material-icons-round active">star</span>
          <span class="material-icons-round active">star</span>
          <span class="material-icons-round active">star</span>
          <span class="material-icons-round half">star_half</span>
        </div>
        <p>بناءً على 124 تقييماً</p>
      </div>

      <div class="reviews-list">
        <div class="review-item">
          <div class="reviewer-meta">
            <img src="https://i.pravatar.cc/150?img=33" alt="User">
            <div class="info">
              <h4>أحمد علي</h4>
              <span>قبل يومين</span>
            </div>
            <div class="stars small">
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
            </div>
          </div>
          <p class="review-text">شخص موثوق وسريع في التعامل، البضاعة مطابقة للوصف تماماً. أنصح بالتعامل معه بقوة.</p>
        </div>
        
        <div class="review-item">
          <div class="reviewer-meta">
            <img src="https://i.pravatar.cc/150?img=12" alt="User">
            <div class="info">
              <h4>سالم محمد</h4>
              <span>قبل أسبوع</span>
            </div>
            <div class="stars small">
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round active">star</span>
              <span class="material-icons-round inactive">star</span>
            </div>
          </div>
          <p class="review-text">ممتاز جداً ولكن تأخر قليلاً في الرد على الرسائل، عدا ذلك كل شيء كان رائعاً وجاري التجربة.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .overall-rating-card { background: linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(20, 184, 166, 0.1)); padding: 2.5rem; border-radius: 1.5rem; text-align: center; border: 1px solid rgba(249, 115, 22, 0.2); }
    .rating-number { font-size: 3.5rem; font-weight: 900; color: var(--text-primary); line-height: 1; margin-bottom: 0.5rem; }
    .stars { color: #facc15; font-size: 1.5rem; margin-bottom: 0.5rem; }
    .stars .material-icons-round { vertical-align: middle; }
    .stars .inactive { color: #cbd5e1; }
    .overall-rating-card p { margin: 0; font-weight: 600; color: var(--text-muted); }
    
    .reviews-list { display: flex; flex-direction: column; gap: 1rem; }
    .review-item { padding: 1.5rem; border-radius: 1rem; background: var(--brand-off-white, #f8fafc); border: 1px solid var(--border-light); }
    .reviewer-meta { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
    .reviewer-meta img { width: 45px; height: 45px; border-radius: 50%; object-fit: cover; }
    .reviewer-meta .info { flex: 1; }
    .reviewer-meta h4 { margin: 0 0 0.2rem 0; font-size: 1rem; color: var(--text-primary); font-weight: 800; }
    .reviewer-meta span { font-size: 0.8rem; color: var(--text-muted); }
    
    .stars.small { font-size: 1.1rem; }
    .review-text { margin: 0; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem; }
  `]
})
export class Ratings {}
