import { Component, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HeaderComponent } from '../../../../shared/components/header/header';
import { LostFoundService } from '../../../../core/services/lost-found.service';
import { LostFoundCategory, LostFoundItem } from '../../../../core/models/lost-found.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lost-found-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FormsModule],
  templateUrl: './lost-found-home.html',
  styleUrls: ['./lost-found-home.css']
})
export class LostFoundHome implements OnInit {
  @ViewChild('categoryList') categoryList!: ElementRef;
  private lostFoundService = inject(LostFoundService);
  private router = inject(Router);

  categories: LostFoundCategory[] = [];
  recentLost: LostFoundItem[] = [];
  recentFound: LostFoundItem[] = [];
  searchQuery = '';
  activeCategory: string | null = null;
  
  isReportModalOpen = false;
  reportType: 'lost' | 'found' = 'lost';
  uploadedImages: { result: string, isMain: boolean }[] = [];
  
  newReport = {
    title: '',
    category: '',
    city: 'صنعاء',
    description: ''
  };

  ngOnInit() {
    this.categories = [{ id: 'all', name: 'الكل', icon: 'apps' }, ...this.lostFoundService.getCategories()];
    this.loadItems();
    window.scrollTo(0, 0);
  }
  
  loadItems() {
    const allLost = this.lostFoundService.lostItems();
    const allFound = this.lostFoundService.foundItems();
    
    if (this.activeCategory && this.activeCategory !== 'الكل') {
       this.recentLost = allLost.filter(i => i.category === this.activeCategory).slice(0, 4);
       this.recentFound = allFound.filter(i => i.category === this.activeCategory).slice(0, 4);
    } else {
       this.recentLost = allLost.slice(0, 4);
       this.recentFound = allFound.slice(0, 4);
    }
  }
  
  // Drag to scroll variables
  isDragging = false;
  startX = 0;
  scrollLeft = 0;
  draggedDistance = 0;

  onMouseDown(e: MouseEvent) {
    this.isDragging = true;
    this.draggedDistance = 0;
    if (this.categoryList) {
      this.categoryList.nativeElement.classList.add('dragging');
      this.startX = e.pageX - this.categoryList.nativeElement.offsetLeft;
      this.scrollLeft = this.categoryList.nativeElement.scrollLeft;
    }
  }

  onMouseLeave() {
    this.isDragging = false;
    if (this.categoryList) {
      this.categoryList.nativeElement.classList.remove('dragging');
    }
  }

  onMouseUp() {
    this.isDragging = false;
    if (this.categoryList) {
      this.categoryList.nativeElement.classList.remove('dragging');
    }
  }

  onMouseMove(e: MouseEvent) {
    if (!this.isDragging || !this.categoryList) return;
    e.preventDefault();
    const x = e.pageX - this.categoryList.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 2; // Scroll-fast factor
    this.categoryList.nativeElement.scrollLeft = this.scrollLeft - walk;
    this.draggedDistance = Math.abs(walk);
  }

  selectCategory(catName: string) {
    // If the user was just dragging, prevent selection
    if (this.draggedDistance > 10) {
      this.draggedDistance = 0;
      return;
    }
    this.activeCategory = catName === 'الكل' ? null : catName;
    this.loadItems();
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/lost-found/search'], { queryParams: { keyword: this.searchQuery } });
    }
  }

  openReportModal(type: 'lost' | 'found') {
    this.reportType = type;
    this.uploadedImages = [];
    this.isReportModalOpen = true;
  }

  closeReportModal() {
    this.isReportModalOpen = false;
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: any) => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          const isFirst = this.uploadedImages.length === 0;
          this.uploadedImages.push({ result: e.target.result, isMain: isFirst });
        };
        reader.readAsDataURL(file);
      });
    }
  }

  removeImage(index: number) {
    const removed = this.uploadedImages.splice(index, 1)[0];
    if (removed.isMain && this.uploadedImages.length > 0) {
      this.uploadedImages[0].isMain = true;
    }
  }

  setMainImage(index: number) {
    this.uploadedImages.forEach(img => img.isMain = false);
    this.uploadedImages[index].isMain = true;
    
    // Move main image to the front of the array for UI consistency
    const selected = this.uploadedImages.splice(index, 1)[0];
    this.uploadedImages.unshift(selected);
  }

  submitReport() {
    if (!this.newReport.title) {
      alert('يرجى إدخال اسم العنصر كحد أدنى!');
      return;
    }

    this.lostFoundService.addReport({
      ...this.newReport,
      type: this.reportType,
      images: this.uploadedImages.map(img => img.result)
    });

    // Reset Form
    this.newReport = { title: '', category: '', city: 'صنعاء', description: '' };
    this.uploadedImages = [];
    
    // Auto-update display
    this.recentLost = this.lostFoundService.lostItems();
    this.recentFound = this.lostFoundService.foundItems();

    alert(`تم تسجيل بلاغك بنجاح! سيتم إضافته للمنصة مباشرة.`);
    this.isReportModalOpen = false;
  }
}
