import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LostFoundService } from '../../../../core/services/lost-found.service';

@Component({
  selector: 'app-admin-found-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './found-items.html',
  styleUrls: ['./found-items.css']
})
export class AdminFoundItems implements OnInit {
  private lostFoundService = inject(LostFoundService);
  
  mockItems: any[] = [];
  filteredItems: any[] = [];
  
  categories = ['مركبات', 'وثائق ومحافظ', 'جوالات وإلكترونيات', 'مفاتيح', 'حقائب', 'أخرى'];
  cities = ['صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب'];
  
  searchQuery = '';
  selectedCategory = 'الكل';
  selectedCity = 'الكل';
  selectedStatus = 'الكل';

  ngOnInit() {
    this.loadData();
    setInterval(() => { if(!this.showModal) this.loadData(); }, 5000);
  }

  loadData() {
    this.mockItems = this.lostFoundService.foundItems().map(item => {
      let arabicStatus = 'نشط (معثور عليه)';
      if (item.status === 'matched') arabicStatus = 'قيد المطابقة';
      if (item.status === 'recovered') arabicStatus = 'تم التسليم للمالك';
      if (item.status === 'closed') arabicStatus = 'مغلق';

      return {
       id: item.id.toString(),
       title: item.title,
       category: item.category,
       user: item.user?.name || 'مستخدم',
       phone: '777XXXXXX',
       city: item.city,
       description: item.description,
       area: item.area || 'غير محدد',
       foundDate: item.date,
       status: arabicStatus,
       image: (item.images && item.images.length > 0) ? item.images[0] : 'https://placehold.co/100x100?text=Found'
      };
    });
    this.filterData();
  }

  filterData() {
    this.filteredItems = this.mockItems.filter(item => {
      const matchSearch = item.title.includes(this.searchQuery) || item.user.includes(this.searchQuery) || item.city.includes(this.searchQuery);
      const matchCategory = this.selectedCategory === 'الكل' || item.category === this.selectedCategory;
      const matchCity = this.selectedCity === 'الكل' || item.city === this.selectedCity;
      const matchStatus = this.selectedStatus === 'الكل' || item.status === this.selectedStatus;
      
      return matchSearch && matchCategory && matchCity && matchStatus;
    });
  }

  selectedItem: any = null;
  selectedAction: 'view' | 'edit' = 'view';
  showModal = false;

  openModal(item: any, action: 'view' | 'edit') {
    this.selectedItem = { ...item };
    this.selectedAction = action;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedItem = null;
  }

  saveChanges() {
    if(this.selectedItem) {
      this.lostFoundService.updateItemStatus(this.selectedItem.id, this.selectedItem.status);
    }
    this.closeModal();
    this.loadData();
  }

}
