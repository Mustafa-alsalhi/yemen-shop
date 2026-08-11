import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-news.html',
  styleUrl: './content-news.css'
})
export class ContentNews {
  newsList = [
    { id: 1, title: 'افتتاح فرعنا الجديد في مدينة الرياض', date: '2023-11-15', status: 'published', views: 420 },
    { id: 2, name: 'شراكة إستراتيجية مع مقدمي خدمات الدفع', title: 'شراكة إستراتيجية مع مقدمي خدمات الدفع', date: '2023-10-22', status: 'published', views: 315 },
    { id: 3, title: 'إطلاق النسخة المحدثة من سلسلة كورسات التجارة', date: '2023-11-20', status: 'draft', views: 0 },
  ];
}
