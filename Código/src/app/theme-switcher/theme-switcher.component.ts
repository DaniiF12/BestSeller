import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';

@Component({
  selector: 'app-theme-switcher',
  templateUrl: './theme-switcher.component.html',
  styleUrls: ['./theme-switcher.component.css']
})
export class ThemeSwitcherComponent {


  isDarkThemeActive = true;

  constructor(@Inject(DOCUMENT) private document: Document){
    this.document.body.classList.add('dark-mode');
  }


  onChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const newValue = input.checked;
  
    this.isDarkThemeActive = newValue;
  
    if (newValue) {
      this.document.body.classList.add('light-mode');
      this.document.body.classList.remove('dark-mode');
    } else {
      this.document.body.classList.add('dark-mode');
      this.document.body.classList.remove('light-mode');
    }
  }

}
