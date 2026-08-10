import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';

interface CurrencyItem {
  id: string;
  name: string;
  code: string;
  symbol: string;
  exchangeRate: number;
  isActive: boolean;
  isDefault: boolean;
}

@Component({
  selector: 'app-currencies',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './currencies.component.html',
  styleUrl: './currencies.component.css'
})
export class CurrenciesComponent implements OnInit {

  currencies: CurrencyItem[] = [];
  filteredCurrencies: CurrencyItem[] = [];
  searchTerm: string = '';

  isModalOpen: boolean = false;
  editingCurrencyId: string | null = null;
  currencyForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  initForm(): void {
    this.currencyForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      code: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(4)]],
      symbol: ['', Validators.required],
      exchangeRate: [1, [Validators.required, Validators.min(0.000001)]],
      isDefault: [false],
      isActive: [true]
    });
  }

  loadMockData(): void {
    this.currencies = [
      { id: 'C1', name: 'دولار أمريكي', code: 'USD', symbol: '$', exchangeRate: 1.00, isActive: true, isDefault: true },
      { id: 'C2', name: 'ريال سعودي', code: 'SAR', symbol: 'ر.س', exchangeRate: 3.75, isActive: true, isDefault: false },
      { id: 'C3', name: 'ريال يمني', code: 'YER', symbol: '﷼', exchangeRate: 530, isActive: true, isDefault: false },
      { id: 'C4', name: 'يورو', code: 'EUR', symbol: '€', exchangeRate: 0.92, isActive: false, isDefault: false }
    ];
    this.applyFilter();
  }

  applyFilter(): void {
    if (!this.searchTerm.trim()) {
      this.filteredCurrencies = [...this.currencies];
    } else {
      const lowerQuery = this.searchTerm.toLowerCase();
      this.filteredCurrencies = this.currencies.filter(c => 
        c.name.toLowerCase().includes(lowerQuery) || c.code.toLowerCase().includes(lowerQuery)
      );
    }
  }

  openModal(curr: CurrencyItem | null = null): void {
    if (curr) {
      this.editingCurrencyId = curr.id;
      this.currencyForm.patchValue({
        name: curr.name,
        code: curr.code,
        symbol: curr.symbol,
        exchangeRate: curr.exchangeRate,
        isDefault: curr.isDefault,
        isActive: curr.isActive
      });
    } else {
      this.editingCurrencyId = null;
      this.currencyForm.reset({ exchangeRate: 1, isDefault: false, isActive: true });
    }
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.editingCurrencyId = null;
  }

  saveCurrency(): void {
    if (this.currencyForm.invalid) {
      this.currencyForm.markAllAsTouched();
      return;
    }

    const formData = this.currencyForm.value;

    // Fix other defaults if this is set as default
    if (formData.isDefault) {
      this.currencies.forEach(c => c.isDefault = false);
    }

    if (this.editingCurrencyId) {
      // Update existing
      const idx = this.currencies.findIndex(c => c.id === this.editingCurrencyId);
      if (idx !== -1) {
        this.currencies[idx] = { ...this.currencies[idx], ...formData };
      }
    } else {
      // Add new
      const newCurr: CurrencyItem = {
        id: 'C' + Math.floor(Math.random() * 900 + 100),
        ...formData
      };
      
      // If it is the first currency, force default
      if (this.currencies.length === 0) newCurr.isDefault = true;

      this.currencies.push(newCurr);
    }

    this.applyFilter();
    this.closeModal();
  }

  toggleStatus(curr: CurrencyItem): void {
    curr.isActive = !curr.isActive;
  }

  setAsDefault(curr: CurrencyItem): void {
    this.currencies.forEach(c => c.isDefault = false);
    curr.isDefault = true;
    curr.isActive = true; // Auto activate if set to default
    this.applyFilter();
  }

  deleteCurrency(id: string): void {
    const curr = this.currencies.find(c => c.id === id);
    if (curr?.isDefault) {
      alert("لا يمكن حذف العملة الافتراضية للنظام! يرجى تعيين عملة أخرى كافتراضية أولاً.");
      return;
    }
    
    if (confirm('هل أنت متأكد من حذف هذه العملة؟ سيؤثر هذا على الحسابات والفواتير.')) {
      this.currencies = this.currencies.filter(c => c.id !== id);
      this.applyFilter();
    }
  }
}
