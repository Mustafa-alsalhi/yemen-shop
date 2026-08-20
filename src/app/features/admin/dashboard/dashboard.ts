import { Component, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { RouterModule } from '@angular/router';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnDestroy, AfterViewInit {
  @ViewChild('lineChartCanvas') lineChartCanvas!: ElementRef;
  @ViewChild('pieChartCanvas') pieChartCanvas!: ElementRef;

  chartInstances: Chart[] = [];

  // KPI Data
  stats = [
    { label: 'إجمالي المستخدمين', value: '8,245', icon: 'M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', color: '#4f46e5', bg: 'linear-gradient(135deg, #eef2ff, #c7d2fe)' },
    { label: 'إجمالي المنشآت', value: '450', icon: 'M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.37 2.37 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-1.083A2.375 2.375 0 0 1 0 5.625V5.37c0-.38.144-.746.402-1.02z', color: '#10b981', bg: 'linear-gradient(135deg, #d1fae5, #6ee7b7)' },
    { label: 'الإعلانات النشطة اليوم', value: '342', icon: 'M1.5 2h13a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM2 3v10h12V3H2z', color: '#0f766e', bg: 'linear-gradient(135deg, #ccfbf1, #99f6e4)' },
    { label: 'إجمالي الإعلانات', value: '15,320', icon: 'M1.5 2h13a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM2 3v10h12V3H2z', color: '#f59e0b', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)' },
    { label: 'البلاغات الجديدة', value: '24', icon: 'M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1h12z', color: '#ef4444', bg: 'linear-gradient(135deg, #fee2e2, #fca5a5)' },
  ];

  // Financial KPIs Data
  financialStats = [
    { label: 'إيرادات اليوم', value: '2,450 ريال', icon: 'M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.922-.923-2.074-1.892H4z', color: '#f97316', bg: 'linear-gradient(135deg, #ffedd5, #fdba74)' },
    { label: 'إيرادات الأسبوع', value: '18,300 ريال', icon: 'M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.922-.923-2.074-1.892H4z', color: '#0ea5e9', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)' },
    { label: 'إيرادات الشهر', value: '64,920 ريال', icon: 'M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.922-.923-2.074-1.892H4z', color: '#8b5cf6', bg: 'linear-gradient(135deg, #ede9fe, #ddd6fe)' },
    { label: 'إيرادات السنة', value: '750,400 ريال', icon: 'M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.922-.923-2.074-1.892H4z', color: '#ec4899', bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)' },
  ];

  // Urgent Tasks / Lists Mock Data
  pendingAds = [
    { id: 1042, title: 'فيلا فاخرة للإيجار السنوي', advertiser: 'مؤسسة الأفق العقارية', date: 'منذ 30 دقيقة', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=100&q=80' },
    { id: 1043, title: 'تويوتا كامري 2023 فل كامل', advertiser: 'معرض السيارات', date: 'منذ ساعة', img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=100&q=80' },
    { id: 1044, title: 'لابتوب أبل ماك بوك برو M2', advertiser: 'أحمد تقنية', date: 'منذ ساعتين', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&q=80' },
  ];

  recentReports = [
    { id: 501, type: 'محتوى مضلل', details: 'إعلان يعرض صور غير حقيقية للمنتج', status: 'جديد', priority: 'high' },
    { id: 502, type: 'كلمات غير لائقة', details: 'تعليق في إعلان السيارات رقم 1043', status: 'قيد المراجعة', priority: 'medium' },
    { id: 503, type: 'تكرار إعلان', details: 'نفس الإعلان منشور 5 مرات متتالية', status: 'جديد', priority: 'low' },
  ];

  recentActivities = [
    { id: 1, user: 'أحمد صالح', action: 'قام بإضافة إعلان جديد', entity: 'سيارة كامري 2020', time: 'منذ 5 دقائق', color: '#3b82f6', icon: 'M1.5 2h13a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM2 3v10h12V3H2z' },
    { id: 2, user: 'مؤسسة الأفق', action: 'تم تسجيل المنشأة بانتظار الاعتماد', entity: '', time: 'منذ 15 دقيقة', color: '#10b981', icon: 'M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.37 2.37 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-1.083A2.375 2.375 0 0 1 0 5.625V5.37c0-.38.144-.746.402-1.02z' },
    { id: 3, user: 'سعد العتيبي', action: 'قام بالإبلاغ عن إعلان مخالف', entity: '#1044', time: 'منذ ساعة', color: '#ef4444', icon: 'M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1h12z' },
    { id: 4, user: 'سارة خالد', action: 'قامت بتحديث ملفها الشخصي', entity: '', time: 'منذ 3 ساعات', color: '#8b5cf6', icon: 'M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
  ];

  ngAfterViewInit(): void {
    // Render Line Chart
    const lineChart = new Chart(this.lineChartCanvas.nativeElement, {
      type: 'line',
      data: {
        labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو'],
        datasets: [{
          data: [1200, 2100, 1800, 2900, 3500, 4200, 5800],
          label: 'تسجيلات جديدة',
          fill: true,
          backgroundColor: 'rgba(79, 70, 229, 0.1)',
          borderColor: '#4f46e5',
          tension: 0.4,
          pointBackgroundColor: '#4f46e5'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: 'rgba(0,0,0,0.04)' }, beginAtZero: true }
        }
      }
    });

    // Render Pie Chart
    const pieChart = new Chart(this.pieChartCanvas.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['عقارات', 'سيارات', 'أجهزة إلكترونية', 'خدمات أعمال', 'أخرى'],
        datasets: [{
          data: [35, 25, 20, 10, 10],
          backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#cbd5e1'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
          legend: { position: 'right' }
        }
      }
    });

    this.chartInstances.push(lineChart, pieChart);
  }

  approveAd(id: number) { alert(`تم اعتماد الإعلان رقم ${id} بنجاح!`); }
  rejectAd(id: number) { prompt(`يرجى كتابة سبب رفض الإعلان رقم ${id}:`); }
  viewReport(id: number) { alert(`فتح نافذة تفاصيل البلاغ رقم ${id}...`); }

  ngOnDestroy(): void {
    this.chartInstances.forEach(chart => chart.destroy());
  }
}
