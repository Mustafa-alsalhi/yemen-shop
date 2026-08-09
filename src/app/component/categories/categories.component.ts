import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface Category {
  id: number;
  nameAr: string;
  nameEn: string;
  type: 'إعلان' | 'منشأة';
  status: boolean;
  icon: string;
  imageUrl?: string | null; // Placeholder for file preview
  description: string;
  parentId: number | null;
  expanded?: boolean;
  // UI helpers
  level?: number;
  hasChildren?: boolean;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  rawCategories: Category[] = [];
  displayCategories: Category[] = []; // flat ordered structure with visible children
  
  activeTab: 'إعلان' | 'منشأة' = 'إعلان';
  searchQuery: string = '';
  
  categoryForm!: FormGroup;
  isModalOpen = false;
  isDeleteModalOpen = false;
  isEditing = false;
  selectedCategoryId: number | null = null;
  imagePreview: string | null = null; // Store base64 preview
  
  // For the form dropdown
  parentOptions: Category[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.categoryForm = this.fb.group({
      nameAr: ['', [Validators.required, Validators.minLength(2)]],
      nameEn: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      type: ['إعلان', Validators.required],
      parentId: [null],
      icon: [''],
      imageFile: [null] // Handle file data in TS
    });
  }

  loadMockData(): void {
    this.rawCategories = [
      { id: 1, nameAr: 'إلكترونيات', nameEn: 'Electronics', type: 'إعلان', status: true, icon: '💻', description: 'أجهزة ذكية وحواسيب', parentId: null, expanded: true },
      { id: 11, nameAr: 'هواتف ذكية', nameEn: 'Smartphones', type: 'إعلان', status: true, icon: '📱', description: 'هواتف ذكية جديدة ومستعملة', parentId: 1 },
      { id: 12, nameAr: 'حواسيب محمولة', nameEn: 'Laptops', type: 'إعلان', status: true, icon: '💻', description: 'لابتوبات ألعاب وأعمال', parentId: 1 },
      { id: 2, nameAr: 'سيارات ومركبات', nameEn: 'Vehicles', type: 'إعلان', status: true, icon: '🚗', description: 'سيارات للبيع والإيجار', parentId: null, expanded: false },
      { id: 21, nameAr: 'سيارات سيدان', nameEn: 'Sedan', type: 'إعلان', status: true, icon: '🚙', description: 'سيارات عائلية صغيرة', parentId: 2 },
      { id: 3, nameAr: 'عقارات', nameEn: 'Real Estate', type: 'إعلان', status: false, icon: '🏠', description: 'شقق وأراضي', parentId: null, expanded: false },
      
      { id: 4, nameAr: 'مطاعم ومقاهي', nameEn: 'Restaurants & Cafes', type: 'منشأة', status: true, icon: '🍔', description: 'أفضل المطاعم', parentId: null, expanded: true },
      { id: 41, nameAr: 'وجبات سريعة', nameEn: 'Fast Food', type: 'منشأة', status: true, icon: '🍟', description: 'برجر وبيتزا', parentId: 4 },
      { id: 5, nameAr: 'صحة وطب', nameEn: 'Health & Medical', type: 'منشأة', status: true, icon: '🏥', description: 'عيادات ومراكز', parentId: null, expanded: false },
      { id: 51, nameAr: 'عيادات أسنان', nameEn: 'Dental Clinics', type: 'منشأة', status: true, icon: '🦷', description: '', parentId: 5 },
    ];
    this.updateDisplayCategories();
  }

  setTab(tab: 'إعلان' | 'منشأة'): void {
    this.activeTab = tab;
    this.updateDisplayCategories();
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value.toLowerCase();
    this.updateDisplayCategories();
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.categoryForm.patchValue({ imageFile: file });
      this.categoryForm.get('imageFile')?.updateValueAndValidity();
      
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  toggleExpand(category: Category): void {
    category.expanded = !category.expanded;
    this.updateDisplayCategories();
  }

  toggleStatus(category: Category): void {
    category.status = !category.status;
  }

  // Core function to flatten the tree for the table
  updateDisplayCategories(): void {
    let filtered = this.rawCategories.filter(c => c.type === this.activeTab);
    
    if (this.searchQuery) {
      filtered = filtered.filter(c => 
        c.nameAr.toLowerCase().includes(this.searchQuery) || 
        c.nameEn.toLowerCase().includes(this.searchQuery)
      );
      // Automatically expand parents if a child matches
      const parentIdsToInclude = new Set(filtered.map(c => c.parentId).filter(id => id !== null));
      parentIdsToInclude.forEach(pid => {
        const parent = this.rawCategories.find(c => c.id === pid);
        if (parent && !filtered.find(c => c.id === parent.id)) {
          parent.expanded = true;
          filtered.push(parent);
        }
      });
    }

    // Build tree
    const rootNodes = filtered.filter(c => c.parentId === null);
    
    const flattenTree = (nodes: Category[], level: number): Category[] => {
      let result: Category[] = [];
      for (const node of nodes) {
        node.level = level;
        const children = filtered.filter(c => c.parentId === node.id);
        node.hasChildren = children.length > 0;
        
        result.push(node);
        if (node.expanded && children.length > 0) {
          result = result.concat(flattenTree(children, level + 1));
        }
      }
      return result;
    };

    this.displayCategories = flattenTree(rootNodes, 0);
  }

  // Modals functionality
  openAddModal(parentId: number | null = null): void {
    this.isEditing = false;
    this.selectedCategoryId = null;
    this.imagePreview = null;
    
    // Setup Parent dropdown options based on current Tab type (Only root categories can be parents for now)
    this.parentOptions = this.rawCategories.filter(c => c.type === this.activeTab && c.parentId === null);

    this.categoryForm.reset({
      type: this.activeTab,
      parentId: parentId
    });
    this.isModalOpen = true;
  }

  openEditModal(category: Category): void {
    this.isEditing = true;
    this.selectedCategoryId = category.id;
    this.imagePreview = category.imageUrl || null;
    
    // Setup Parent dropdown options
    this.parentOptions = this.rawCategories.filter(c => c.type === category.type && c.parentId === null && c.id !== category.id);

    this.categoryForm.patchValue({
      nameAr: category.nameAr,
      nameEn: category.nameEn,
      description: category.description,
      type: category.type,
      parentId: category.parentId,
      icon: category.icon,
      imageFile: null
    });
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveCategory(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    
    const formVals = this.categoryForm.value;

    if (this.isEditing && this.selectedCategoryId !== null) {
      const index = this.rawCategories.findIndex(c => c.id === this.selectedCategoryId);
      if (index !== -1) {
        this.rawCategories[index] = { 
          ...this.rawCategories[index], 
          nameAr: formVals.nameAr, 
          nameEn: formVals.nameEn,
          description: formVals.description,
          type: formVals.type,
          parentId: formVals.parentId || null,
          icon: formVals.icon,
          imageUrl: this.imagePreview
        };
      }
    } else {
      const newCat: Category = {
        id: Math.max(...this.rawCategories.map(c => c.id)) + 1,
        nameAr: formVals.nameAr,
        nameEn: formVals.nameEn,
        type: formVals.type,
        status: true,
        icon: formVals.icon || '📁',
        imageUrl: this.imagePreview,
        description: formVals.description,
        parentId: formVals.parentId || null,
        expanded: false
      };
      
      // If it's a child, ensure parent is expanded
      if (newCat.parentId) {
        const parent = this.rawCategories.find(p => p.id === newCat.parentId);
        if (parent) parent.expanded = true;
      }
      
      this.rawCategories.push(newCat);
    }
    
    this.updateDisplayCategories();
    this.closeModal();
  }

  openDeleteModal(id: number): void {
    this.selectedCategoryId = id;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalOpen = false;
    this.selectedCategoryId = null;
  }

  confirmDelete(): void {
    if (this.selectedCategoryId !== null) {
      // Find all children recursively to delete them too
      const idsToDelete = this.getAllChildrenIds(this.selectedCategoryId);
      idsToDelete.push(this.selectedCategoryId);
      
      this.rawCategories = this.rawCategories.filter(c => !idsToDelete.includes(c.id));
      this.updateDisplayCategories();
      this.closeDeleteModal();
    }
  }

  private getAllChildrenIds(parentId: number): number[] {
    const children = this.rawCategories.filter(c => c.parentId === parentId);
    let ids: number[] = [];
    for (const child of children) {
      ids.push(child.id);
      ids = ids.concat(this.getAllChildrenIds(child.id));
    }
    return ids;
  }
}
