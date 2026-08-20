import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';
<<<<<<< HEAD
=======
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

@Component({
  selector: 'app-add-ad',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './add-ad.html',
  styleUrl: './add-ad.css',
})
export class AddAd implements OnInit {
  adForm!: FormGroup;
  previewImages: { url: string; name: string }[] = [];
  imageMismatchError: string | null = null;
<<<<<<< HEAD
=======
  suggestedCategoryId: string | null = null;

  // Stepper State
  currentStep = 1;
  totalSteps = 3;

  // AI Model loading & analysis state
  isModelLoading = false;
  isAnalyzing = false;
  modelLoadingError = false;
  private model: cocoSsd.ObjectDetection | null = null;
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

  cities: string[] = [
    'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
    'حضرموت (المكلا)', 'ذمار', 'عمران', 'مأرب', 'صعدة',
  ];

  categories = [
    { id: 'vehicles', name: 'مركبات', icon: '🚗' },
    { id: 'real-estate', name: 'عقارات', icon: '🏢' },
    { id: 'general', name: 'عام / إلكترونيات', icon: '📱' },
    { id: 'lost-found', name: 'مفقودات', icon: '🔍' },
    { id: 'stores', name: 'متاجر', icon: '🏪' },
  ];

  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.adForm = this.fb.group({
      category: ['vehicles', Validators.required],
      title: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0)]],
      city: ['صنعاء', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      images: [[], Validators.required],
    });
<<<<<<< HEAD
=======

    // Load TensorFlow model in the background
    this.loadTensorFlowModel();

    // Listen to category changes to re-validate against uploaded images
    this.adForm.get('category')?.valueChanges.subscribe(() => {
      this.validateCategoryWithImages();
    });
  }

  async loadTensorFlowModel(): Promise<void> {
    this.isModelLoading = true;
    this.modelLoadingError = false;
    try {
      await tf.ready();
      this.model = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
      console.log('TensorFlow.js and COCO-SSD model loaded successfully.');
    } catch (error) {
      console.error('Failed to load TensorFlow/COCO-SSD model:', error);
      this.modelLoadingError = true;
    } finally {
      this.isModelLoading = false;
    }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  selectCategory(catId: string): void {
    this.adForm.get('category')?.setValue(catId);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

<<<<<<< HEAD
    Array.from(input.files).forEach((file) => {
      if (this.previewImages.length >= 5) return;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewImages.push({ url: e.target.result, name: file.name });
        this.adForm.get('images')?.setValue(this.previewImages.map(img => img.url));
        this.adForm.get('images')?.updateValueAndValidity();
=======
    const filesArray = Array.from(input.files);
    let loadedCount = 0;

    filesArray.forEach((file) => {
      if (this.previewImages.length >= 5) return;
      const reader = new FileReader();
      reader.onload = async (e: any) => {
        this.previewImages.push({ url: e.target.result, name: file.name });
        this.adForm.get('images')?.setValue(this.previewImages.map(img => img.url));
        this.adForm.get('images')?.updateValueAndValidity();

        loadedCount++;
        if (loadedCount === filesArray.length || this.previewImages.length >= 5) {
          await this.validateCategoryWithImages();
        }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
      };
      reader.readAsDataURL(file);
    });
    input.value = '';
  }

  removeImage(index: number): void {
    this.previewImages.splice(index, 1);
    this.adForm.get('images')?.setValue(this.previewImages.map(img => img.url));
    this.adForm.get('images')?.updateValueAndValidity();
<<<<<<< HEAD
    if (this.previewImages.length === 0) {
      this.imageMismatchError = null;
    }
=======
    this.validateCategoryWithImages();
  }

  async validateCategoryWithImages(): Promise<void> {
    if (this.previewImages.length === 0) {
      this.imageMismatchError = null;
      this.suggestedCategoryId = null;
      return;
    }

    if (!this.model) {
      this.imageMismatchError = null;
      this.suggestedCategoryId = null;
      return;
    }

    this.isAnalyzing = true;
    this.imageMismatchError = null;
    this.suggestedCategoryId = null;

    try {
      const selectedCategory = this.adForm.get('category')?.value;
      const detectedClasses = new Set<string>();

      for (const imgData of this.previewImages) {
        const predictions = await this.detectObjects(imgData.url);
        predictions.forEach(p => {
          if (p.score > 0.5) {
            detectedClasses.add(p.class.toLowerCase());
          }
        });
      }

      if (detectedClasses.size > 0) {
        this.checkCategoryMismatch(selectedCategory, Array.from(detectedClasses));
      }
    } catch (error) {
      console.error('Image analysis error:', error);
    } finally {
      this.isAnalyzing = false;
    }
  }

  private detectObjects(imageUrl: string): Promise<any[]> {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = imageUrl;
      img.onload = async () => {
        try {
          if (this.model) {
            const predictions = await this.model.detect(img);
            resolve(predictions);
          } else {
            resolve([]);
          }
        } catch (e) {
          console.error('Detection error:', e);
          resolve([]);
        }
      };
      img.onerror = () => resolve([]);
    });
  }

  private checkCategoryMismatch(selectedCategory: string, detectedObjects: string[]): void {
    const vehicleClasses = ['car', 'motorcycle', 'bus', 'truck', 'bicycle', 'train', 'airplane', 'boat'];
    const electronicClasses = ['cell phone', 'laptop', 'tv', 'keyboard', 'mouse', 'refrigerator', 'microwave', 'oven', 'toaster'];
    const furnitureClasses = ['chair', 'sofa', 'couch', 'bed', 'dining table'];
    const lostFoundClasses = ['backpack', 'umbrella', 'handbag', 'tie', 'suitcase'];

    let detectedCategory: string | null = null;
    let detectedObjectNameAr = '';

    for (const obj of detectedObjects) {
      if (vehicleClasses.includes(obj)) {
        detectedCategory = 'vehicles';
        detectedObjectNameAr = this.translateObjectToArabic(obj);
        break;
      } else if (electronicClasses.includes(obj) || furnitureClasses.includes(obj)) {
        detectedCategory = 'general';
        detectedObjectNameAr = this.translateObjectToArabic(obj);
        break;
      } else if (lostFoundClasses.includes(obj)) {
        detectedCategory = 'lost-found';
        detectedObjectNameAr = this.translateObjectToArabic(obj);
        break;
      }
    }

    if (detectedCategory && detectedCategory !== selectedCategory) {
      this.suggestedCategoryId = detectedCategory;
      const selectedName = this.categories.find(c => c.id === selectedCategory)?.name || selectedCategory;
      const suggestedName = this.categories.find(c => c.id === detectedCategory)?.name || detectedCategory;

      this.imageMismatchError = `الصورة المرفوعة تبدو وكأنها تحتوي على (${detectedObjectNameAr})، وهو ما ينتمي إلى قسم (${suggestedName})، بينما اخترت أنت قسم (${selectedName}). يرجى التحقق من صحة القسم المختار.`;
    }
  }

  private translateObjectToArabic(englishName: string): string {
    const translations: { [key: string]: string } = {
      'car': 'سيارة',
      'motorcycle': 'دراجة نارية',
      'bus': 'حافلة / باص',
      'truck': 'شاحنة',
      'bicycle': 'دراجة هوائية',
      'train': 'قطار',
      'airplane': 'طائرة',
      'boat': 'قارب',
      'cell phone': 'هاتف محمول',
      'laptop': 'كمبيوتر محمول / لابتوب',
      'tv': 'تلفزيون / شاشة',
      'keyboard': 'لوحة مفاتيح',
      'mouse': 'فأرة كمبيوتر',
      'refrigerator': 'ثلاجة',
      'microwave': 'مايكرويف',
      'oven': 'فرن',
      'toaster': 'محمصة خبز',
      'chair': 'كرسي',
      'sofa': 'كنبة / صوفا',
      'couch': 'كنبة / صوفا',
      'bed': 'سرير',
      'dining table': 'طاولة طعام',
      'backpack': 'حقيبة ظهر',
      'umbrella': 'مظلة',
      'handbag': 'حقيبة يد',
      'tie': 'ربطة عنق',
      'suitcase': 'حقيبة سفر'
    };
    return translations[englishName.toLowerCase()] || englishName;
  }

  applySuggestedCategory(): void {
    if (this.suggestedCategoryId) {
      this.adForm.get('category')?.setValue(this.suggestedCategoryId);
      this.imageMismatchError = null;
      this.suggestedCategoryId = null;
    }
  }

  getSuggestedCategoryName(): string {
    if (!this.suggestedCategoryId) return '';
    return this.categories.find(c => c.id === this.suggestedCategoryId)?.name || '';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.adForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  closeModal(): void {
    this.router.navigate(['/home']);
  }

<<<<<<< HEAD
=======
  // Stepper Logic
  nextStep(): void {
    // Validate Step 1
    if (this.currentStep === 1) {
      const categoryCtrl = this.adForm.get('category');
      if (categoryCtrl?.invalid) {
        categoryCtrl.markAsTouched();
        return;
      }
    }
    // Validate Step 2
    else if (this.currentStep === 2) {
      const fields = ['title', 'price', 'city', 'description'];
      let isValid = true;
      fields.forEach(f => {
        const ctrl = this.adForm.get(f);
        if (ctrl?.invalid) {
          ctrl.markAsTouched();
          isValid = false;
        }
      });
      if (!isValid) return;
    }

    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  setStep(step: number): void {
    if (step < this.currentStep) {
      this.currentStep = step;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  onSubmit(): void {
    if (!this.adForm.valid) {
      this.adForm.markAllAsTouched();
      return;
    }

<<<<<<< HEAD
    const newAd = {
      id: Date.now(),
      title: this.adForm.value.title,
      price: this.adForm.value.price,
      city: this.adForm.value.city,
      category: this.adForm.value.category,
      images: this.previewImages.map(img => img.url),
      activeImageIndex: 0,
      publisherName: 'مستخدم جديد',
      userType: 'personal',
      viewsCount: 0,
      isFollowing: false,
      isFavorite: false,
      timeAgo: 'الآن',
      description: this.adForm.value.description,
    };

    // Submit API call should go here.
=======
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
    alert('🎉 تم نشر إعلانك بنجاح على منصة اليمن شوب!');
    this.adForm.reset();
    this.previewImages = [];
    this.imageMismatchError = null;
<<<<<<< HEAD
    this.router.navigate(['/home']);
  }
}
=======
    this.suggestedCategoryId = null;
    this.currentStep = 1;
    this.router.navigate(['/home']);
  }
}
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
