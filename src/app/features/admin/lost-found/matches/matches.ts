import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-lf-matches',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './matches.html',
  styleUrls: ['./matches.css']
})
export class AdminLFMatches implements OnInit {
  
  matches = [
    {
      id: 'M-101',
      similarity: 92,
      locationProximity: 'نفس الشارع',
      dateProximity: 'نفس اليوم',
      status: 'قيد الانتظار',
      lostItem: { title: 'ايفون 13 برو أزرق', category: 'جوالات وإلكترونيات', city: 'صنعاء - حدة', date: '2026-08-25', image: 'https://placehold.co/100x100?text=Iphone+Lost' },
      foundItem: { title: 'جوال ابل 13 ازرق اللون', category: 'جوالات وإلكترونيات', city: 'صنعاء - حدة', date: '2026-08-25', image: 'https://placehold.co/100x100?text=Iphone+Found' }
    },
    {
      id: 'M-102',
      similarity: 75,
      locationProximity: 'نفس المدينة',
      dateProximity: 'يبعد 3 أيام',
      status: 'قيد الانتظار',
      lostItem: { title: 'محفظة جلدية للرجال', category: 'وثائق ومحافظ', city: 'عدن - المنصورة', date: '2026-08-15', image: 'https://placehold.co/100x100?text=Wallet+Lost' },
      foundItem: { title: 'محفظة بنية يوجد بها بطاقة', category: 'وثائق ومحافظ', city: 'عدن - كريتر', date: '2026-08-18', image: 'https://placehold.co/100x100?text=Wallet+Found' }
    },
    {
      id: 'M-103',
      similarity: 40,
      locationProximity: 'مدينة مختلفة',
      dateProximity: 'نفس الأسبوع',
      status: 'مرفوض',
      lostItem: { title: 'حقيبة سفر سوداء', category: 'حقائب', city: 'تعز', date: '2026-08-10', image: 'https://placehold.co/100x100?text=Bag+Lost' },
      foundItem: { title: 'شنطة ظهر لون اسود', category: 'حقائب', city: 'صنعاء', date: '2026-08-14', image: 'https://placehold.co/100x100?text=Bag+Found' }
    }
  ];

  ngOnInit() {}

  confirmAction(match: any, action: 'مؤكد' | 'مرفوض') {
    if (confirm(`هل أنت متأكد أنك تريد جعل المطابقة: ${action}؟`)) {
      match.status = action;
    }
  }

  viewDetails(match: any) {
    alert('سيتم فتح نافذة تفاصيل المطابقة الشاملة...');
  }

}
