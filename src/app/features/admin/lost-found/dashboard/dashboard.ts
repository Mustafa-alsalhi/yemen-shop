import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-lf-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class AdminLostFoundDashboard implements OnInit {
  
  statCards = [
    { label: 'إجمالي المفقودات', value: '1,245', icon: 'search_off', colorClass: 'bg-blue' },
    { label: 'إجمالي المعثورات', value: '876', icon: 'fact_check', colorClass: 'bg-green' },
    { label: 'البلاغات النشطة', value: '342', icon: 'notifications_active', colorClass: 'bg-amber' },
    { label: 'المطابقات المحتملة', value: '28', icon: 'join_inner', colorClass: 'bg-indigo' },
    { label: 'طلبات الاستعادة', value: '15', icon: 'assignment_return', colorClass: 'bg-cyan' },
    { label: 'تمت الاستعادة', value: '530', icon: 'handshake', colorClass: 'bg-teal' },
    { label: 'البلاغات المغلقة', value: '890', icon: 'task_alt', colorClass: 'bg-slate' },
    { label: 'البلاغات المرفوضة', value: '12', icon: 'block', colorClass: 'bg-red' },
  ];

  recentActivities = [
    { text: 'تم العثور على عنصر جديد مطابق (سيارة تويوتا)', time: 'منذ 5 دقائق', icon: 'directions_car', color: '#10b981', colorLight: '#d1fae5' },
    { text: 'تم إنشاء مطابقة محتملة لجهاز (ايفون 13)', time: 'منذ 15 دقيقة', icon: 'smartphone', color: '#6366f1', colorLight: '#e0e7ff' },
    { text: 'تم تقديم طلب استعادة لعنصر (حقيبة سوداء)', time: 'منذ ساعتين', icon: 'work', color: '#f59e0b', colorLight: '#fef3c7' },
    { text: 'تمت استعادة عنصر (محفظة جلدية) بنجاح وإغلاق الطلب', time: 'منذ 4 ساعات', icon: 'check_circle', color: '#14b8a6', colorLight: '#ccfbf1' },
    { text: 'تم إغلاق بلاغ مفقودات (جواز سفر)', time: 'منذ 6 ساعات', icon: 'cancel', color: '#64748b', colorLight: '#f1f5f9' },
  ];

  ngOnInit() {}
}
