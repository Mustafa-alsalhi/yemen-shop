import { Injectable, signal, computed } from '@angular/core';
import { LostFoundItem, LostFoundCategory } from '../models/lost-found.model';

@Injectable({
  providedIn: 'root'
})
export class LostFoundService {
  
  // Storage Key for LocalStorage Persistence
  private readonly STORAGE_KEY = 'yemen_shop_lost_found_v1';

  // Signals for state management
  private itemsSignal = signal<LostFoundItem[]>([]);
  
  // Computed Signals for easy access
  public lostItems = computed(() => this.itemsSignal().filter(i => i.type === 'lost'));
  public foundItems = computed(() => this.itemsSignal().filter(i => i.type === 'found'));
  public userMatches = computed(() => {
    // Basic Mock Logic for Matches (Return randomly generated matches for demo)
    return this.itemsSignal().filter(i => i.status === 'matched');
  });

  constructor() {
    this.initMockDatabase();
  }

  private initMockDatabase(): void {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.itemsSignal.set(JSON.parse(saved));
    } else {
      const mockItems = this.generateMockItems();
      this.itemsSignal.set(mockItems);
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.itemsSignal()));
    } catch (e) {
      console.warn('LocalStorage Quota Exceeded. Skipping persistence for large images.');
    }
  }

  // Generate hyper-realistic mock data
  private generateMockItems(): LostFoundItem[] {
    return [
      {
        id: 101,
        type: 'lost',
        title: 'محفظة سوداء جلدية ماركة لويس فيتون',
        description: 'فقدت محفظتي في شارع حدة بصنعاء بالقرب من المطعم الملكي. تحتوي على بطاقة شخصية ومبلغ مالي مهم. يرجى التواصل لمن يعثر عليها.',
        category: 'محافظ وأموال',
        city: 'صنعاء',
        area: 'حدة',
        date: '2026-08-27',
        time: 'مساءً',
        color: 'أسود',
        brand: 'لويس فيتون',
        status: 'active',
        images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80'],
        latitude: 15.3694,
        longitude: 44.1910,
        user: { id: 1, name: 'محمد علي', avatar: 'https://ui-avatars.com/api/?name=MH' }
      },
      {
        id: 102,
        type: 'found',
        title: 'هاتف ايفون 13 برو ماكس أزرق',
        description: 'تم العثور على هاتف آيفون على مقعد في حديقة السبعين. الهاتف مغلق برقم سري والبطارية جيدة. يرجى من المالك التواصل ووصف الخلفية للمطابقة.',
        category: 'جوالات وأجهزة إلكترونية',
        city: 'صنعاء',
        area: 'السبعين',
        date: '2026-08-28',
        time: 'صباحًا',
        color: 'أزرق',
        brand: 'Apple',
        model: 'iPhone 13 Pro Max',
        status: 'active',
        images: ['https://images.unsplash.com/photo-1603898037225-a134a6ae0d25?auto=format&fit=crop&w=600&q=80'],
        latitude: 15.3400,
        longitude: 44.2000,
        user: { id: 2, name: 'سالم عبدالله', avatar: 'https://ui-avatars.com/api/?name=SA' }
      },
      {
        id: 103,
        type: 'lost',
        title: 'مفاتيح سيارة تويوتا كامري',
        description: 'شعر بالمفاتيح ضاعت في مول العرب بجدة أثناء التسوق.',
        category: 'مفاتيح',
        city: 'جدة',
        area: 'مول العرب',
        date: '2026-08-26',
        color: 'أسود',
        status: 'active',
        images: [],
        latitude: 21.4858,
        longitude: 39.1925,
        user: { id: 3, name: 'عبدالله يحيى', avatar: 'https://ui-avatars.com/api/?name=AB' }
      }
    ];
  }

  // Expose API-like Methods
  public getAllItems(): LostFoundItem[] {
    return this.itemsSignal();
  }

  public getLostItemById(id: number): LostFoundItem | undefined {
    return this.itemsSignal().find(i => i.id === id && i.type === 'lost');
  }

  public getFoundItemById(id: number): LostFoundItem | undefined {
    return this.itemsSignal().find(i => i.id === id && i.type === 'found');
  }

  public getMyReports(userId: number): LostFoundItem[] {
    return this.itemsSignal().filter(i => i.user?.id === userId);
  }

  public searchItems(filters: any): LostFoundItem[] {
    let results = this.itemsSignal();
    
    if (filters.type && filters.type !== 'all') {
      results = results.filter(i => i.type === filters.type);
    }
    if (filters.keyword) {
      const q = filters.keyword.toLowerCase();
      results = results.filter(i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
    }
    if (filters.city) {
      results = results.filter(i => i.city === filters.city);
    }
    if (filters.category) {
      results = results.filter(i => i.category === filters.category);
    }
    
    return results;
  }

  public getCategories(): LostFoundCategory[] {
    return [
      { id: '1', name: 'جوالات وأجهزة إلكترونية', icon: 'smartphone' },
      { id: '2', name: 'وثائق وبطاقات', icon: 'badge' },
      { id: '3', name: 'محافظ وأموال', icon: 'account_balance_wallet' },
      { id: '4', name: 'مفاتيح', icon: 'key' },
      { id: '5', name: 'مجوهرات', icon: 'diamond' },
      { id: '6', name: 'حقائب', icon: 'work' },
      { id: '7', name: 'ملابس', icon: 'checkroom' },
      { id: '8', name: 'حيوانات', icon: 'pets' },
      { id: '9', name: 'مستلزمات شخصية', icon: 'watch' },
      { id: '10', name: 'أخرى', icon: 'category' }
    ];
  }

  public submitClaim(itemId: number, claimDetails: any): Promise<boolean> {
    // Mock API Call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 800);
    });
  }

  public addReport(report: any): void {
    const current = this.itemsSignal();
    const newItem: LostFoundItem = {
      id: Math.floor(Math.random() * 10000) + 1000,
      type: report.type,
      title: report.title || 'عنصر غير مسمى',
      description: report.description || '',
      category: report.category || 'أخرى',
      city: report.city || 'صنعاء',
      area: report.area || '',
      date: new Date().toISOString().split('T')[0],
      time: 'الآن',
      color: 'غير محدد',
      brand: 'غير محدد',
      status: this.mapArabicStatus(report.status || 'نشط'),
      images: report.images && report.images.length > 0 ? report.images : (report.type === 'lost' ? ['https://placehold.co/100x100?text=Lost'] : ['https://placehold.co/100x100?text=Found']),
      latitude: 0,
      longitude: 0,
      user: { id: 99, name: 'أنت (المستخدم الحالي)', avatar: 'https://ui-avatars.com/api/?name=YOU' }
    };
    
    this.itemsSignal.set([newItem, ...current]);
    this.saveToStorage();
  }

  private mapArabicStatus(arabicStr: string): any {
    switch (arabicStr.replace(/مفقود|معثور عليه|\(|\)/g, '').trim()) {
      case 'نشط': return 'active';
      case 'قيد المطابقة': return 'matched';
      case 'تمت الاستعادة':
      case 'تم التسليم': return 'recovered';
      case 'مغلق': return 'closed';
      default: return 'active';
    }
  }

  public updateItemStatus(id: string | number, newStatus: string): void {
    const current = this.itemsSignal();
    const index = current.findIndex(i => i.id.toString() === id.toString());
    if (index !== -1) {
       current[index] = { ...current[index], status: this.mapArabicStatus(newStatus) as any };
       this.itemsSignal.set([...current]);
       this.saveToStorage();
    }
  }
}
