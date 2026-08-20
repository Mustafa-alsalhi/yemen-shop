import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AuditLog {
  id: string;
  adminName: string;
  adminAvatar: string;
  actionType: 'add' | 'edit' | 'delete' | 'approve' | 'suspend';
  details: string;
  timestamp: string;
  ipAddress: string;
}

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logs.component.html',
  styleUrl: './logs.component.css'
})
export class LogsComponent implements OnInit {
  logs: AuditLog[] = [];
  filteredLogs: AuditLog[] = [];

  // Filters
  searchTerm: string = '';
  filterActionType: string = 'all';

  ngOnInit(): void {
    this.loadMockData();
  }

  loadMockData(): void {
    this.logs = [
      {
        id: 'L001',
        adminName: 'أحمد المدير',
        adminAvatar: 'https://ui-avatars.com/api/?name=Admin&background=0F766E&color=fff',
        actionType: 'approve',
        details: 'قام باعتماد المنشأة التجارية "مطعم السعادة"',
        timestamp: '2024-03-20 14:30:00',
        ipAddress: '192.168.1.5'
      },
      {
        id: 'L002',
        adminName: 'سارة خالد',
        adminAvatar: 'https://ui-avatars.com/api/?name=SK&background=14B8A6&color=fff',
        actionType: 'delete',
        details: 'قامت بحذف الإعلان المخالف رقم #10599',
        timestamp: '2024-03-20 12:15:22',
        ipAddress: '192.168.1.12'
      },
      {
        id: 'L003',
        adminName: 'خالد عبدالله',
        adminAvatar: 'https://ui-avatars.com/api/?name=KA&background=4f46e5&color=fff',
        actionType: 'edit',
        details: 'قام بتحديث إعدادات النظام وتغيير أرقام الدعم الفني',
        timestamp: '2024-03-19 09:45:10',
        ipAddress: '192.168.1.18'
      },
      {
        id: 'L004',
        adminName: 'أحمد المدير',
        adminAvatar: 'https://ui-avatars.com/api/?name=Admin&background=0F766E&color=fff',
        actionType: 'suspend',
        details: 'قام بإيقاف البائع "خالد شوب" بسبب بلاغات الاحتيال',
        timestamp: '2024-03-18 16:20:00',
        ipAddress: '192.168.1.5'
      },
      {
        id: 'L005',
        adminName: 'سارة خالد',
        adminAvatar: 'https://ui-avatars.com/api/?name=SK&background=14B8A6&color=fff',
        actionType: 'add',
        details: 'قامت بإضافة تصنيف جديد للإعلانات "معدات طبية"',
        timestamp: '2024-03-17 11:10:05',
        ipAddress: '192.168.1.12'
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredLogs = this.logs.filter(log => {
      const matchSearch = log.adminName.includes(this.searchTerm) || log.details.includes(this.searchTerm);
      const matchAction = this.filterActionType === 'all' || log.actionType === this.filterActionType;
      return matchSearch && matchAction;
    });
  }
}
