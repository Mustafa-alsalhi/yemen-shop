import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page-content">
      <div class="page-header">
        <h2 class="page-title">إعدادات الحساب</h2>
        <p class="page-subtitle">أدر معلوماتك الشخصية لضمان تجربة آمنة وموثوقة</p>
      </div>

      <div class="account-form">
        <div class="form-group">
          <label>الاسم بالكامل</label>
          <input type="text" class="input-modern" value="مصطفى الصالحي">
        </div>
        <div class="form-group">
          <label>البريد الإلكتروني</label>
          <input type="email" class="input-modern" value="mustafa@example.com">
        </div>
        <div class="form-group">
          <label>رقم الهاتف</label>
          <div class="phone-input-wrap">
            <input type="tel" class="input-modern" value="770000000">
            <span class="country-code">+967</span>
          </div>
        </div>
        <div class="form-group">
          <label>المدينة / المنطقة</label>
          <select class="input-modern">
            <option>صنعاء</option>
            <option>عدن</option>
            <option>تعز</option>
          </select>
        </div>
        
        <div class="form-actions">
          <button class="btn-save">حفظ التعديلات</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-page-content { display: flex; flex-direction: column; gap: 2rem; }
    .page-header h2 { margin: 0 0 0.5rem 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    .page-header p { margin: 0; color: var(--text-secondary); font-size: 0.95rem; }
    
    .account-form { display: grid; gap: 1.5rem; max-width: 600px; }
    .form-group { display: flex; flex-direction: column; gap: 0.6rem; }
    .form-group label { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }
    
    .input-modern { padding: 0.9rem 1.2rem; border-radius: 0.8rem; border: 1px solid var(--border-light); background: var(--brand-off-white, #f8fafc); font-family: inherit; font-size: 1rem; color: var(--text-primary); transition: all 0.3s; }
    .input-modern:focus { border-color: var(--brand-water-green); outline: none; box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.1); background: white; }
    
    .phone-input-wrap { display: flex; position: relative; }
    .phone-input-wrap .input-modern { flex: 1; padding-inline-start: 4rem; direction: ltr; }
    .country-code { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); font-weight: 700; color: var(--text-muted); direction: ltr; }

    .form-actions { margin-top: 1rem; padding-top: 1.5rem; border-top: 1px solid var(--border-light); }
    .btn-save { background: linear-gradient(135deg, var(--brand-dark-teal), var(--brand-water-green)); color: white; padding: 0.9rem 2.5rem; border-radius: 2rem; border: none; font-weight: 800; font-size: 1rem; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
    .btn-save:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(20, 184, 166, 0.25); }
  `]
})
export class AccountInfo {}
