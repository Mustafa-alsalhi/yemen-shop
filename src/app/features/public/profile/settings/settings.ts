import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">إعدادات التطبيق</h2>
        <p class="page-subtitle">قم بتخصيص تجربتك وتفضيلات الإشعارات</p>
      </div>

      <div class="settings-group">
        <h3>إشعارات النظام (Push Notifications)</h3>
        
        <div class="setting-item">
          <div class="s-info">
            <h4>إشعارات الرسائل الجديدة</h4>
            <p>عندما يرسل لك شخص رسالة في الدردشة</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked>
            <span class="slider round"></span>
          </label>
        </div>
        
        <div class="setting-item">
          <div class="s-info">
            <h4>إشعارات التقييمات</h4>
            <p>عندما يقوم أحدهم بإضافة تقييم لحسابك</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked>
            <span class="slider round"></span>
          </label>
        </div>
        
        <div class="setting-item">
          <div class="s-info">
            <h4>إعلانات المتابعين</h4>
            <p>تنبيه عند قيام شخص تتابعه بإضافة إعلان جديد</p>
          </div>
          <label class="switch">
            <input type="checkbox">
            <span class="slider round"></span>
          </label>
        </div>
      </div>

      <div class="settings-group">
        <h3>الأمان والخصوصية</h3>
        
        <div class="setting-item">
          <div class="s-info">
            <h4>حالة الاتصال (متصل الآن)</h4>
            <p>السماح للآخرين برؤية تواجدك في التطبيق</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked>
            <span class="slider round"></span>
          </label>
        </div>
      </div>
      
      <div class="danger-zone">
        <button class="btn-danger">حذف الحساب نهائياً</button>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .settings-group { border: 1px solid var(--border-light); border-radius: 1rem; overflow: hidden; }
    .settings-group h3 { margin: 0; padding: 1.2rem 1.5rem; background: var(--brand-off-white, #f8fafc); font-size: 1.1rem; color: var(--brand-dark-teal); font-weight: 800; border-bottom: 1px solid var(--border-light); }
    
    .setting-item { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border-bottom: 1px solid var(--border-light); }
    .setting-item:last-child { border-bottom: none; }
    
    .s-info h4 { margin: 0 0 0.3rem 0; font-size: 1rem; color: var(--text-primary); }
    .s-info p { margin: 0; font-size: 0.85rem; color: var(--text-muted); }
    
    /* Toggle Switch */
    .switch { position: relative; display: inline-block; width: 50px; height: 28px; }
    .switch input { opacity: 0; width: 0; height: 0; }
    .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #cbd5e1; transition: .4s; }
    .slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 4px; bottom: 4px; background-color: white; transition: .4s; }
    input:checked + .slider { background-color: var(--brand-water-green); }
    input:focus + .slider { box-shadow: 0 0 1px var(--brand-water-green); }
    input:checked + .slider:before { transform: translateX(22px); }
    .slider.round { border-radius: 34px; }
    .slider.round:before { border-radius: 50%; }
    
    .danger-zone { margin-top: 1rem; padding-top: 2rem; border-top: 1px dashed #ef4444; }
    .btn-danger { background: transparent; color: #ef4444; border: 2px solid #ef4444; padding: 0.8rem 2rem; border-radius: 2rem; font-weight: 800; cursor: pointer; transition: all 0.2s; font-size: 1rem; }
    .btn-danger:hover { background: #ef4444; color: white; }
  `]
})
export class Settings {}
