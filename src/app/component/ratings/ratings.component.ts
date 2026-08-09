import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Rating {
  id: string;
  reviewerName: string;
  entityName: string;
  entityType: 'store' | 'ad';
  score: number;
  comment: string;
  date: string;
  status: 'published' | 'hidden';
}

@Component({
  selector: 'app-ratings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ratings.component.html',
  styleUrl: './ratings.component.css'
})
export class RatingsComponent implements OnInit {
  
  ratings: Rating[] = [];
  filteredRatings: Rating[] = [];
  
  // Filters
  searchTerm: string = '';
  filterScore: string = 'all';
  filterEntityType: string = 'all';
  filterStatus: string = 'all';

  // Modal State
  isViewModalOpen: boolean = false;
  selectedRating: Rating | null = null;
  
  ngOnInit(): void {
    this.loadMockData();
  }

  loadMockData(): void {
    this.ratings = [
      {
        id: 'R1001',
        reviewerName: 'أحمد محمد',
        entityName: 'مطعم السعادة',
        entityType: 'store',
        score: 5,
        comment: 'تجربة ممتازة وتعامل راقي جداً من قبل المطعم، الأكل وصل ساخناً.',
        date: '2024-03-15',
        status: 'published'
      },
      {
        id: 'R1002',
        reviewerName: 'سارة خالد',
        entityName: 'تويوتا كامري 2020 للإيجار',
        entityType: 'ad',
        score: 2,
        comment: 'السيارة لم تكن نظيفة كما يجب والتأخير في التسليم كان مزعجاً للغاية.',
        date: '2024-03-14',
        status: 'published'
      },
      {
        id: 'R1003',
        reviewerName: 'زائر_6623',
        entityName: 'سوبر ماركت اليقين',
        entityType: 'store',
        score: 1,
        comment: 'تعاملهم سيء وهناك ... (كلام غير لائق يحتاج لإخفاء).',
        date: '2024-03-12',
        status: 'hidden'
      },
      {
        id: 'R1004',
        reviewerName: 'مؤسسة إعمار',
        entityName: 'شقة مفروشة 3 غرف بالإيجار',
        entityType: 'ad',
        score: 4,
        comment: 'شقة ممتازة ونظيفة لكن السعر مرتفع قليلاً مقارنة بالسوق.',
        date: '2024-03-10',
        status: 'published'
      },
      {
        id: 'R1005',
        reviewerName: 'عمر عبدالله',
        entityName: 'مخبز الأمل',
        entityType: 'store',
        score: 3,
        comment: 'الخدمة متوسطة، تحتاج إلى تحسين في سرعة تلبية الطلبات.',
        date: '2024-03-09',
        status: 'published'
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredRatings = this.ratings.filter(rating => {
      // Search
      const matchesSearch = rating.reviewerName.includes(this.searchTerm) || rating.comment.includes(this.searchTerm);
      
      // Score
      const matchesScore = this.filterScore === 'all' || rating.score.toString() === this.filterScore;
      
      // Entity Type
      const matchesEntity = this.filterEntityType === 'all' || rating.entityType === this.filterEntityType;
      
      // Status
      const matchesStatus = this.filterStatus === 'all' || rating.status === this.filterStatus;

      return matchesSearch && matchesScore && matchesEntity && matchesStatus;
    });
  }

  // Action Methods
  viewRating(rating: Rating): void {
    this.selectedRating = rating;
    this.isViewModalOpen = true;
  }

  closeModal(): void {
    this.isViewModalOpen = false;
    this.selectedRating = null;
  }

  toggleStatus(rating: Rating): void {
    if(confirm(`هل أنت متأكد من تغيير حالة التقييم من ${rating.reviewerName}؟`)) {
      rating.status = rating.status === 'published' ? 'hidden' : 'published';
      this.applyFilters();
    }
  }

  deleteRating(ratingId: string): void {
    if(confirm('هل أنت متأكد من الحذف النهائي لهذا التقييم؟ لا يمكن التراجع عن هذا الإجراء.')) {
      this.ratings = this.ratings.filter(r => r.id !== ratingId);
      this.applyFilters();
    }
  }

  // Utilities
  getStars(score: number): number[] {
    return Array(5).fill(0).map((_, i) => i < score ? 1 : 0);
  }
}
