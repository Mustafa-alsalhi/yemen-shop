import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../../../core/services/translation.service';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, TranslatePipe],
  templateUrl: './help.html',
  styleUrl: './help.css',
})
export class Help {
  searchQuery = '';

  faqs: FaqItem[] = [
    {
      question: 'كيف أسجل في المنصة؟',
      answer: 'التسجيل مجاني وسهل. اضغط على زر "تسجيل" في الصفحة الرئيسية، أدخل بريدك الإلكتروني أو رقم جوالك، ثم أنشئ كلمة مرور. ستصلك رسالة تحقق لتفعيل حسابك.',
      isOpen: false
    },
    {
      question: 'كيف أنشر إعلاناً؟',
      answer: 'بعد تسجيل الدخول، اضغط على زر "بيع الآن" في الشريط العلوي. اختر الفئة المناسبة، أضف صور المنتج، اكتب عنواناً ووصفاً واضحاً، حدد السعر والموقع، ثم اضغط "نشر الإعلان". سيظهر إعلانك فوراً للمستخدمين.',
      isOpen: false
    },
    {
      question: 'هل النشر مجاني؟',
      answer: 'نعم، نشر الإعلانات العادية مجاني تماماً. نوفر أيضاً خيارات مدفوعة لتمييز إعلانك وجعله يظهر في أعلى نتائج البحث لزيادة فرص البيع.',
      isOpen: false
    },
    {
      question: 'كيف أتواصل مع البائع؟',
      answer: 'عند فتح أي إعلان، ستجد زر "دردشة مع البائع" وزر "إظهار رقم الهاتف". يمكنك التواصل مباشرة عبر نظام الدردشة المدمج في المنصة دون الحاجة لمشاركة معلوماتك الشخصية.',
      isOpen: false
    },
    {
      question: 'كيف أحذف أو أعدّل إعلاني؟',
      answer: 'اذهب إلى "إعلاناتي" من قائمتك الشخصية، ستجد خيارات لتعديل أو حذف كل إعلان. يمكنك أيضاً تجديد الإعلان لرفعه في نتائج البحث.',
      isOpen: false
    },
    {
      question: 'كيف أبلغ عن إعلان مشبوه؟',
      answer: 'في صفحة أي إعلان، اضغط على أيقونة الإبلاغ (العلم) واختر سبب الإبلاغ. سيراجع فريقنا الإعلان خلال 24 ساعة واتخاذ الإجراء المناسب.',
      isOpen: false
    },
    {
      question: 'ما هي نصائح الأمان عند الشراء؟',
      answer: '<ul style="margin:0; padding-right:20px; line-height:2;"><li>قابل البائع دائماً في مكان عام ومضاء</li><li>لا تحوّل أموالاً قبل استلام المنتج</li><li>افحص المنتج جيداً قبل الشراء</li><li>لا تشارك معلوماتك البنكية مع أحد</li><li>تعامل مع البائعين الموثقين فقط</li></ul>',
      isOpen: false
    },
    {
      question: 'نسيت كلمة المرور، كيف أستردها؟',
      answer: 'في صفحة تسجيل الدخول، اضغط على "نسيت كلمة المرور". أدخل بريدك الإلكتروني أو رقم جوالك وسيصلك رابط لإعادة تعيين كلمة المرور خلال دقائق.',
      isOpen: false
    }
  ];

  get filteredFaqs(): FaqItem[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.faqs;
    return this.faqs.filter(item => 
      item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }

  toggleFAQ(item: FaqItem) {
    // Optional: close other FAQs when opening one
    // this.faqs.forEach(faq => {
    //   if (faq !== item) faq.isOpen = false;
    // });
    item.isOpen = !item.isOpen;
  }

  scrollToFaq() {
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
  }
}
