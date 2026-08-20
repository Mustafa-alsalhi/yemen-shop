import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../../core/services/translation.service';

export interface AdCardItem {
  id: number;
  title: string;
  price: number;
  city: string;
  categoryIcon: string; 
  image: string;
  timeAgo: string;
  publisherName: string;
  publisherType: 'individual' | 'establishment';
  isFeatured: boolean;
  isFavorite: boolean;
<<<<<<< HEAD
=======
  isSponsored?: boolean;
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
}

@Component({
  selector: 'app-ad-card',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './ad-card.html',
  styleUrl: './ad-card.css'
})
export class AdCardComponent {
  @Input() ad!: AdCardItem;
  @Output() cardClick = new EventEmitter<number>();
  @Output() favoriteToggle = new EventEmitter<AdCardItem>();

  onCardClick(): void {
    this.cardClick.emit(this.ad.id);
  }

  toggleFavorite(event: Event): void {
    event.stopPropagation();
    this.ad.isFavorite = !this.ad.isFavorite;
    this.favoriteToggle.emit(this.ad);
  }

  formatPrice(price: number): string {
    if (price === 0) return 'اتصل لمعرفة السعر';
    return price.toLocaleString('ar-YE') + ' ر.ي';
  }
}
