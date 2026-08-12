import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.css']
})
export class Notifications {
  notifications = [
    { id: 1, title: 'احرص على أمان حسابك', message: 'لقد تم تسجيل دخول جديد لحسابك من جهاز (Windows) في صنعاء. إذا لم تكن أنت، يرجى تغيير كلمة المرور فوراً.', time: 'منذ 5 دقائق', isRead: false, icon: 'security', type: 'warning' },
    { id: 2, title: 'تحديث حالة الطلب السريع', message: 'طلبك رقم #8932 في الطريق إليك الآن. يمكنك تتبع مسار السائق عبر صفحة الطلبات.', time: 'منذ ساعتين', isRead: false, icon: 'local_shipping', type: 'info' },
    { id: 3, title: 'تخفيضات نهاية العام! 🔥', message: 'لا تفوت الفرصة، خصومات تصل إلى 50% على جميع الأجهزة الإلكترونية والهواتف الذكية.', time: 'أمس', isRead: true, icon: 'local_offer', type: 'promo' },
    { id: 4, title: 'رسالة من البائع', message: 'بائع "متجر الشفاء" قام بالرد على استفسارك بخصوص جهاز الليزر الطبي.', time: 'قبل يومين', isRead: true, icon: 'chat', type: 'message' },
    { id: 5, title: 'تهانينا! المستوى الفضي 🥈', message: 'لقد ارتقيت إلى المستوى الفضي في برنامج الولاء. استمتع بشحن مجاني على أول 3 طلبات القادمة.', time: 'قبل أسبوع', isRead: true, icon: 'workspace_premium', type: 'success' }
  ];

  get unreadCount() {
    return this.notifications.filter(n => !n.isRead).length;
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.isRead = true);
  }

  markAsRead(id: number) {
    const notice = this.notifications.find(n => n.id === id);
    if (notice) notice.isRead = true;
  }

  deleteNotification(id: number, event: Event) {
    event.stopPropagation();
    this.notifications = this.notifications.filter(n => n.id !== id);
  }
}
