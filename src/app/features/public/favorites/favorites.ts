import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.css']
})
export class Favorites {
  favorites = [
    { id: 101, title: 'آيفون 14 برو ماكس - 256 جيجا', price: '$900', img: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500', location: 'صنعاء', date: 'قبل ساعتين' },
    { id: 102, title: 'لابتوب ديل XPS 13 Core i7', price: '$1200', img: 'https://images.unsplash.com/photo-1593642702739-c3b246f6ce8f?w=500', location: 'عدن', date: 'أمس' },
    { id: 103, title: 'سماعات سوني WH-1000XM5 مانعة للضجيج', price: '$250', img: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500', location: 'تعز', date: 'قبل 3 أيام' },
    { id: 104, title: 'شاشة سامسونج سمارت 55 بوصة 4K', price: '$450', img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500', location: 'إب', date: 'قبل أسبوع' }
  ];

  remove(id: number) {
    this.favorites = this.favorites.filter(f => f.id !== id);
  }
}
