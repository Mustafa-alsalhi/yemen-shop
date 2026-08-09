import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Transaction {
  id: string;
  userName: string;
  packageName: string;
  amount: number;
  currency: string;
  date: string;
  status: 'pending' | 'completed' | 'rejected';
  paymentMethod: string;
  transferNumber: string;
  receiptImage: string;
  rejectionReason?: string;
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent implements OnInit {

  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];

  // Filters
  searchTerm: string = '';
  activeFilter: 'all' | 'pending' | 'completed' | 'rejected' = 'all';

  // Modal State
  selectedTx: Transaction | null = null;
  isRejecting: boolean = false;
  rejectionReasonInput: string = '';

  constructor() {}

  ngOnInit(): void {
    this.loadMockData();
  }

  loadMockData(): void {
    this.transactions = [
      {
        id: 'TRX-10924',
        userName: 'مؤسسة الأفق للسيارات',
        packageName: 'التاجر الماسي (اشتراك منشأة)',
        amount: 300,
        currency: 'SAR',
        date: '2024-05-12 14:30',
        status: 'pending',
        paymentMethod: 'حوالة بنكية',
        transferNumber: 'BNK-77482910',
        receiptImage: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?q=80&w=400&auto=format&fit=crop'
      },
      {
        id: 'TRX-10925',
        userName: 'أحمد عبدالله',
        packageName: 'إعلان ذهبي',
        amount: 50,
        currency: 'SAR',
        date: '2024-05-12 09:15',
        status: 'pending',
        paymentMethod: 'إيداع صراف آلي',
        transferNumber: 'ATM-119330',
        receiptImage: 'https://images.unsplash.com/photo-1620912189868-307887e4168e?q=80&w=400&auto=format&fit=crop'
      },
      {
        id: 'TRX-10920',
        userName: 'عقارات المستقبل',
        packageName: 'تنشيط سريع',
        amount: 15,
        currency: 'SAR',
        date: '2024-05-11 16:45',
        status: 'completed',
        paymentMethod: 'حوالة بنكية',
        transferNumber: 'BNK-9923847',
        receiptImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop'
      },
      {
        id: 'TRX-10918',
        userName: 'معرض التقنية للطابعات',
        packageName: 'التاجر الذهبي',
        amount: 150,
        currency: 'SAR',
        date: '2024-05-10 11:20',
        status: 'rejected',
        paymentMethod: 'حوالة شبكة',
        transferNumber: 'NET-4458',
        receiptImage: 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=400&auto=format&fit=crop',
        rejectionReason: 'صورة السند غير واضحة ورقم الحوالة لا يطابق السجلات.'
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredTransactions = this.transactions.filter(tx => {
      // 1. Text Search
      const searchStr = this.searchTerm.toLowerCase();
      const matchSearch = tx.id.toLowerCase().includes(searchStr) || 
                          tx.userName.toLowerCase().includes(searchStr);
      
      // 2. Tab Filter
      if (this.activeFilter !== 'all' && tx.status !== this.activeFilter) return false;

      return matchSearch;
    });
  }

  setFilter(filter: 'all' | 'pending' | 'completed' | 'rejected'): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  openReviewModal(tx: Transaction): void {
    this.selectedTx = tx;
    this.isRejecting = false;
    this.rejectionReasonInput = '';
  }

  closeModal(): void {
    this.selectedTx = null;
    this.isRejecting = false;
  }

  toggleRejectFlow(): void {
    this.isRejecting = !this.isRejecting;
  }

  approveTransaction(): void {
    if (!this.selectedTx) return;
    
    // API Call simulation
    this.selectedTx.status = 'completed';
    this.applyFilters();
    this.closeModal();
    alert('تم اعتماد السند وتفعيل الباقة للمستخدم بنجاح!');
  }

  confirmRejection(): void {
    if (!this.selectedTx) return;
    if (this.rejectionReasonInput.trim().length < 5) {
      alert('يرجى كتابة سبب واضح للرفض (5 أحرف على الأقل).');
      return;
    }

    // API Call simulation
    this.selectedTx.status = 'rejected';
    this.selectedTx.rejectionReason = this.rejectionReasonInput;
    this.applyFilters();
    this.closeModal();
    alert('تم رفض العملية المالية وإشعار المستخدم بالسبب.');
  }
}
