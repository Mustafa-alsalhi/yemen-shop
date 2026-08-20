import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { LanguageService } from './core/services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class App {
  constructor(
    private themeService: ThemeService,
    private languageService: LanguageService
<<<<<<< HEAD
  ) {}
=======
  ) { }
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
}
