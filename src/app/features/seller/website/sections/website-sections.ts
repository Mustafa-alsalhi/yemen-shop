import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-website-sections',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './website-sections.html',
  styleUrl: './website-sections.css'
})
export class WebsiteSections {
  isSaving = signal(false);

  constructor(private router: Router) {}

  sections = signal([
    { id: 'hero', title: 'القسم الرئيسي (Hero)', description: 'الواجهة الأولى للموقع التي تضم العنوان والزر التعريفي الرئيسي.', active: true, icon: 'web_asset' },
    { id: 'about', title: 'عن المنشأة', description: 'يستعرض الرؤية والرسالة ونبذة عن المنشأة.', active: true, icon: 'info' },
    { id: 'services', title: 'المنتجات والخدمات', description: 'يعرض أحدث وأهم المنتجات والخدمات للزوار.', active: true, icon: 'inventory_2' },
    { id: 'statistics', title: 'الأرقام والإحصائيات', description: 'شريط يعرض أرقاماً مميزة مثل عدد العملاء وسنوات الخبرة.', active: false, icon: 'bar_chart' },
    { id: 'testimonials', title: 'آراء العملاء', description: 'مراجعات وتقييمات العملاء السابقين للمنشأة.', active: true, icon: 'format_quote' },
    { id: 'contact', title: 'نموذج التواصل', description: 'نموذج يتيح للزوار إرسال رسائل مباشرة مع عرض الروابط والخريطة.', active: true, icon: 'contact_support' }
  ]);

  toggleSection(index: number) {
    this.sections.update(list => {
      const newList = [...list];
      newList[index].active = !newList[index].active;
      return newList;
    });
  }

  moveUp(index: number) {
    if (index === 0) return;
    this.sections.update(list => {
      const newList = [...list];
      const temp = newList[index - 1];
      newList[index - 1] = newList[index];
      newList[index] = temp;
      return newList;
    });
  }

  moveDown(index: number) {
    if (index === this.sections().length - 1) return;
    this.sections.update(list => {
      const newList = [...list];
      const temp = newList[index + 1];
      newList[index + 1] = newList[index];
      newList[index] = temp;
      return newList;
    });
  }

  editSection(sectionId: string) {
    switch(sectionId) {
      case 'about':
        this.router.navigate(['/website/about']);
        break;
      case 'services':
        this.router.navigate(['/products']);
        break;
      case 'contact':
        this.router.navigate(['/website/contact']);
        break;
      case 'hero':
        this.router.navigate(['/website/design']);
        break;
      default:
        alert('سيتم توفير واجهة تخصيص هذا القسم في التحديث القادم.');
        break;
    }
  }

  saveSections() {
    this.isSaving.set(true);
    setTimeout(() => {
      this.isSaving.set(false);
      alert('تم حفظ إعدادات ظهور الأقسام وتحديث الموقع بنجاح!');
    }, 1000);
  }
}
