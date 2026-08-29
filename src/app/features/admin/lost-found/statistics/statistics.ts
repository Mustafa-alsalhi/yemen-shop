import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-lf-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.html',
  styleUrls: ['./statistics.css']
})
export class AdminLFStatistics {

  categoryStats = [
    { name: 'وثائق ومحافظ', value: 890, percentage: 85, color: 'bg-blue' },
    { name: 'جوالات وإلكترونيات', value: 642, percentage: 65, color: 'bg-indigo' },
    { name: 'مفاتيح', value: 320, percentage: 40, color: 'bg-amber' },
    { name: 'مركبات', value: 165, percentage: 25, color: 'bg-red' },
    { name: 'حقائب وأخرى', value: 104, percentage: 15, color: 'bg-green' },
  ];

  monthlyStats = [
    { month: 'أغسطس 2026', successRate: 72 },
    { month: 'يوليو 2026', successRate: 68 },
    { month: 'يونيو 2026', successRate: 60 },
    { month: 'مايو 2026', successRate: 55 },
  ];

}
