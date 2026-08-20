import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-website-overview',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './website-overview.html',
  styleUrl: './website-overview.css'
})
export class WebsiteOverview {
  websiteStatus = 'live'; // 'live', 'maintenance', 'offline'
  websiteUrl = 'https://alofoq.nawa.sa';
  lastUpdated = 'منذ ساعتين';

  stats = [
    { label: 'عدد الصفحات', value: 8, icon: 'pages', color: 'primary' },
    { label: 'إجمالي الصور بمساحة التخزين', value: '45 صورة', icon: 'collections', color: 'info' },
    { label: 'المنتجات المنشورة', value: 38, icon: 'inventory', color: 'success' },
    { label: 'مواضيع الأخبار', value: 12, icon: 'feed', color: 'warning' },
  ];
}
