import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pages-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pages-list.html',
  styleUrl: './pages-list.css'
})
export class PagesList {
  pages = [
    { id: 1, name: 'سياسة الخصوصية', status: 'published', lastUpdate: '2023-10-15', views: 342 },
    { id: 2, name: 'الشروط والأحكام', status: 'published', lastUpdate: '2023-09-20', views: 890 },
    { id: 3, name: 'الأسئلة الشائعة', status: 'draft', lastUpdate: '2023-11-01', views: 0 },
    { id: 4, name: 'فروعنا', status: 'published', lastUpdate: '2023-10-30', views: 1205 },
  ];
}
