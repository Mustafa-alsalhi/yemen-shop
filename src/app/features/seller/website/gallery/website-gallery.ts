import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-website-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './website-gallery.html',
  styleUrl: './website-gallery.css'
})
export class WebsiteGallery {
  images = signal<string[]>([
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=500&q=80'
  ]);

  onFilesSelected(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: any) => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.images.update(imgs => [e.target.result, ...imgs]);
        };
        reader.readAsDataURL(file);
      });
    }
  }

  deleteImage(index: number) {
    this.images.update(imgs => imgs.filter((_, i) => i !== index));
  }
}
