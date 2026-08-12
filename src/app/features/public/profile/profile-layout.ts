import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile-layout.html',
  styleUrls: ['./profile-layout.css']
})
export class ProfileLayout {
  user = {
    name: 'مصطفى الصالحي',
    avatar: 'https://i.pravatar.cc/150?img=11',
    joinDate: 'أغسطس 2026',
    balance: '₪ 1,250'
  };

  menuItems = [
    { title: 'إعلاناتي', icon: 'campaign', route: '/profile/my-ads' },
    { title: 'الإعلانات المشاهدة', icon: 'history', route: '/profile/viewed' },
    { title: 'إعلانات المتابعون', icon: 'people', route: '/profile/following-ads' },
    { title: 'طلبات التوظيف', icon: 'work', route: '/profile/jobs' },
    { title: 'حسابي', icon: 'manage_accounts', route: '/profile/account' },
    { title: 'السيرة الذاتية', icon: 'description', route: '/profile/resume' },
    { title: 'التقييم', icon: 'star_rate', route: '/profile/ratings' },
    { title: 'المحفظة', icon: 'account_balance_wallet', route: '/profile/wallet' },
    { title: 'المتابِعون', icon: 'group_add', route: '/profile/followers' },
    { title: 'المتابَعون', icon: 'how_to_reg', route: '/profile/following' },
    { title: 'الإعدادات', icon: 'settings', route: '/profile/settings' },
  ];
}
