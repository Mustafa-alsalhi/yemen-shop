import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-followers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">المتابعون (3)</h2>
        <p class="page-subtitle">قائمة بالأشخاص الذين يتابعون أعمالك وإعلاناتك الجديدة</p>
      </div>

      <div class="followers-grid">
        <div class="follower-card">
          <img src="https://i.pravatar.cc/150?img=60" alt="Avatar">
          <div class="f-info">
            <h4>محمد القحطاني</h4>
            <p>15 إعلان نشط</p>
          </div>
          <button class="btn-follow">متابعة</button>
        </div>
        
        <div class="follower-card">
          <img src="https://i.pravatar.cc/150?img=33" alt="Avatar">
          <div class="f-info">
            <h4>أحمد علي</h4>
            <p>3 إعلانات نشطة</p>
          </div>
          <button class="btn-follow following">متابع</button>
        </div>
        
        <div class="follower-card">
          <img src="https://i.pravatar.cc/150?img=47" alt="Avatar">
          <div class="f-info">
            <h4>خالد عبدالله</h4>
            <p>بدون إعلانات</p>
          </div>
          <button class="btn-follow">متابعة</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .followers-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
    
    .follower-card { display: flex; align-items: center; gap: 1rem; padding: 1.2rem; background: var(--brand-off-white, #f8fafc); border-radius: 1rem; border: 1px solid var(--border-light); transition: transform 0.2s; cursor: pointer; }
    .follower-card:hover { transform: translateY(-3px); box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
    
    .follower-card img { width: 55px; height: 55px; border-radius: 50%; object-fit: cover; }
    .f-info { flex: 1; }
    .f-info h4 { margin: 0 0 0.2rem 0; font-size: 1rem; color: var(--text-primary); font-weight: 800; }
    .f-info p { margin: 0; font-size: 0.8rem; color: var(--text-muted); }
    
    .btn-follow { background: rgba(20, 184, 166, 0.1); color: var(--brand-water-green); padding: 0.5rem 1rem; border-radius: 2rem; font-weight: 700; font-size: 0.85rem; border: none; cursor: pointer; transition: all 0.2s; }
    .btn-follow:hover { background: var(--brand-water-green); color: white; }
    
    .btn-follow.following { background: var(--brand-off-white); border: 1px solid var(--border-light); color: var(--text-muted); }
    .btn-follow.following:hover { border-color: var(--brand-fiery-orange); color: var(--brand-fiery-orange); }
  `]
})
export class Followers {}
