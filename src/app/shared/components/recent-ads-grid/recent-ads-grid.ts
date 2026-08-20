import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AdCardComponent, AdCardItem } from '../ad-card/ad-card';
import { TranslatePipe } from '../../../core/services/translation.service';

@Component({
  selector: 'app-recent-ads-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, AdCardComponent, TranslatePipe],
  templateUrl: './recent-ads-grid.html',
  styleUrl: './recent-ads-grid.css'
})
export class RecentAdsGridComponent implements OnInit {
  ads: AdCardItem[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // 8 Mock data items matching requirements closely
    this.ads = [
      {
        id: 1,
        title: 'تويوتا كامري 2023 وكالة شبه جديدة',
        price: 85000,
        city: 'الرياض',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M6.438 10H1.67a6.223 6.223 0 0 1-1.077-1.127 1.83 1.83 0 0 1 .15-1.928 9.3 9.3 0 0 1 .536-.708l.583-.69c.338-.396.791-.708 1.258-.87L5.592 3.86a2.036 2.036 0 0 1 1.764.126l.848.47 5.161-1.392a1.59 1.59 0 0 1 1.956.843l1.523 3.655c.196.472.222 1 .074 1.488-.13.435-.457.777-.899.932l-.99.356c-.052.482-.164 1.15-.365 2A2.437 2.437 0 0 1 12.551 14h-.735a2.436 2.436 0 0 1-2.903-1.63L8.683 11z"/></svg>',
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'منذ ساعتين',
        publisherName: 'معرض السفير للسيارات',
        publisherType: 'establishment',
        isFeatured: true,
        isFavorite: false
      },
      {
        id: 2,
        title: 'فيلا فاخرة للإيجار السنوي بحي الملقا',
        price: 150000,
        city: 'الرياض',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.707 1.5Z"/></svg>',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'منذ 5 ساعات',
        publisherName: 'مكتب الإنجاز العقاري',
        publisherType: 'establishment',
        isFeatured: false,
        isFavorite: true
      },
      {
        id: 3,
        title: 'آيفون 14 برو ماكس 256 جيجا نظيف',
        price: 3500,
        city: 'جدة',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5zm3 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
<<<<<<< HEAD
        image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=600&q=80',
=======
        image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80',
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
        timeAgo: 'منذ ساعة',
        publisherName: 'أحمد عبدالله',
        publisherType: 'individual',
        isFeatured: true,
        isFavorite: false
      },
      {
        id: 4,
        title: 'طقم كنب زاوية مودرن استخدام نظيف',
        price: 1800,
        city: 'الدمام',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3 2a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3H3V2zm0 4v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6H3zm11 4v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2H5v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/></svg>',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'أمس',
        publisherName: 'خالد اليامي',
        publisherType: 'individual',
        isFeatured: false,
        isFavorite: false
      },
      {
        id: 5,
        title: 'لابتوب ديل XPS 15 للألعاب والتصميم',
        price: 4500,
        city: 'الرياض',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5zm3 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'أمس',
        publisherName: 'شركة النظم الذكية',
        publisherType: 'establishment',
        isFeatured: true,
        isFavorite: false
      },
      {
        id: 6,
        title: 'شقة فاخرة للعوائل قريبة من الخدمات',
        price: 35000,
        city: 'جدة',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.707 1.5Z"/></svg>',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1c24240f38?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'منذ 3 ساعات',
        publisherName: 'شركة الأفق للعقارات',
        publisherType: 'establishment',
        isFeatured: false,
        isFavorite: false
      },
      {
        id: 7,
        title: 'كيا سبورتاج 2021 فل كامل',
        price: 65000,
        city: 'الدمام',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M6.438 10H1.67a6.223 6.223 0 0 1-1.077-1.127 1.83 1.83 0 0 1 .15-1.928 9.3 9.3 0 0 1 .536-.708l.583-.69c.338-.396.791-.708 1.258-.87L5.592 3.86a2.036 2.036 0 0 1 1.764.126l.848.47 5.161-1.392a1.59 1.59 0 0 1 1.956.843l1.523 3.655c.196.472.222 1 .074 1.488-.13.435-.457.777-.899.932l-.99.356c-.052.482-.164 1.15-.365 2A2.437 2.437 0 0 1 12.551 14h-.735a2.436 2.436 0 0 1-2.903-1.63L8.683 11z"/></svg>',
        image: 'https://images.unsplash.com/photo-1503376710359-5cbd1752b123?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'منذ يومين',
        publisherName: 'ياسر محمد',
        publisherType: 'individual',
        isFeatured: false,
        isFavorite: false
      },
      {
        id: 8,
        title: 'ساعة آبل الإصدار الثامن مستخدمة إسبوع',
        price: 1200,
        city: 'الرياض',
        categoryIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5zm3 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80',
        timeAgo: 'منذ 10 دقائق',
        publisherName: 'سعيد القحطاني',
        publisherType: 'individual',
        isFeatured: true,
        isFavorite: false
      }
    ];
  }

  handleCardClick(adId: number): void {
    this.router.navigate(['/ad-details', adId]);
  }

  handleFavoriteToggle(updatedAd: AdCardItem): void {
    // We already mutated in the child for instant UI reaction.
    // In real app, trigger an API call to save state here.
    console.log(`Toggled favorite for Ad #${updatedAd.id}. New state: ${updatedAd.isFavorite}`);
  }
}
