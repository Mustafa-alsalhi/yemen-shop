import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wallet-container">
      <div class="header-action">
        <h2>المحفظة والرصيد</h2>
      </div>

      <div class="balance-card">
        <div class="balance-info">
          <p class="balance-label">الرصيد الكلي المتوفر</p>
          <h2 class="balance-amount">₪ 1,250.00</h2>
        </div>
        <div class="balance-actions">
          <button class="btn-primary">
            <span class="material-icons-round">add_circle</span> شحن الرصيد
          </button>
          <button class="btn-outline-white">
            <span class="material-icons-round">account_balance</span> سحب الرصيد
          </button>
        </div>
      </div>

      <h3 class="transactions-title">أحدث العمليات</h3>
      <div class="transactions-list">
        <div class="transaction-item">
          <div class="t-icon success"><span class="material-icons-round">arrow_downward</span></div>
          <div class="t-details">
            <h4>إيداع رصيد (فيزا)</h4>
            <p>12 أغسطس 2026</p>
          </div>
          <div class="t-amount success">+ ₪ 500</div>
        </div>
        <div class="transaction-item">
          <div class="t-icon danger"><span class="material-icons-round">arrow_upward</span></div>
          <div class="t-details">
            <h4>ترقية باقة الإعلانات (VIP)</h4>
            <p>10 أغسطس 2026</p>
          </div>
          <div class="t-amount danger">- ₪ 150</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wallet-container { display: flex; flex-direction: column; gap: 1.5rem; }
    .header-action h2 { margin: 0; font-size: 1.6rem; color: var(--brand-dark-teal); font-weight: 900; }
    
    .balance-card { background: linear-gradient(135deg, var(--brand-dark-teal) 0%, var(--brand-water-green) 100%); border-radius: 1.5rem; padding: 2.5rem; color: white; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem; box-shadow: 0 10px 30px rgba(16, 185, 129, 0.2); }
    .balance-label { font-size: 1rem; opacity: 0.9; margin-bottom: 0.5rem; font-weight: 600; }
    .balance-amount { font-size: 3rem; margin: 0; font-weight: 900; }
    .balance-actions { display: flex; gap: 1rem; }
    
    .btn-primary { background: white; color: var(--brand-dark-teal); padding: 0.8rem 1.5rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.5rem; border: none; font-weight: 800; cursor: pointer; transition: transform 0.2s; font-size: 1rem; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
    .btn-outline-white { background: rgba(255,255,255,0.1); color: white; border: 2px solid white; padding: 0.8rem 1.5rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.5rem; font-weight: 800; cursor: pointer; transition: background 0.2s; font-size: 1rem; }
    .btn-outline-white:hover { background: rgba(255,255,255,0.2); }
    
    .transactions-title { font-size: 1.2rem; font-weight: 800; color: var(--brand-dark-teal); margin-top: 1rem; margin-bottom: 0px; }
    .transactions-list { display: flex; flex-direction: column; gap: 1rem; }
    .transaction-item { display: flex; align-items: center; gap: 1rem; padding: 1rem; background: var(--brand-off-white, #f8fafc); border-radius: 1rem; border: 1px solid var(--border-light); }
    
    .t-icon { width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; }
    .t-icon.success { background: var(--brand-success, #10b981); }
    .t-icon.danger { background: var(--brand-fiery-orange, #ef4444); }
    
    .t-details { flex: 1; }
    .t-details h4 { margin: 0 0 0.3rem 0; font-size: 1rem; color: var(--text-primary); font-weight: 800; }
    .t-details p { margin: 0; font-size: 0.85rem; color: var(--text-secondary); }
    
    .t-amount { font-weight: 900; font-size: 1.1rem; }
    .t-amount.success { color: var(--brand-success, #10b981); }
    .t-amount.danger { color: var(--brand-fiery-orange, #ef4444); }

    @media (max-width: 768px) {
      .balance-card { flex-direction: column; align-items: flex-start; }
      .balance-actions { width: 100%; display: grid; grid-template-columns: 1fr 1fr; }
      .btn-primary, .btn-outline-white { justify-content: center; }
    }
  `]
})
export class Wallet {}
