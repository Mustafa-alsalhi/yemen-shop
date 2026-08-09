import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {

  selectCategory(categoryId: string): void {
    // Navigate to category or emit event
    console.log('Selected category from footer:', categoryId);
  }

}
