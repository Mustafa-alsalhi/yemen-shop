import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  ownerName = 'أحمد محمد';
  
  stats = [
    { title: 'المنتجات والخدمات', value: '45', icon: 'inventory_2', color: 'primary' },
    { title: 'المنتجات النشطة', value: '38', icon: 'check_circle', color: 'success' },
    { title: 'الأخبار المنشورة', value: '12', icon: 'article', color: 'info' },
    { title: 'العروض النشطة', value: '3', icon: 'local_offer', color: 'warning' },
    { title: 'التعليقات الجديدة', value: '7', icon: 'forum', color: 'secondary' },
    { title: 'زيارات الموقع (اليوم)', value: '142', icon: 'visibility', color: 'primary' },
  ];

  recentActivities = [
    { text: 'تمت إضافة منتج جديد: غسالة صحون بوش', time: 'منذ ساعتين', icon: 'add_circle', color: 'success' },
    { text: 'تم تعديل بيانات المنشأة', time: 'منذ 5 ساعات', icon: 'edit', color: 'primary' },
    { text: 'تم نشر عرض جديد: خصومات الصيف', time: 'أمس', icon: 'local_offer', color: 'warning' },
    { text: 'تم الرد على تعليق العميل (محمد عبدالله)', time: 'أمس', icon: 'reply', color: 'secondary' },
    { text: 'تم تحديث الصفحة الرئيسية للموقع', time: 'منذ يومين', icon: 'web', color: 'info' },
  ];
}
