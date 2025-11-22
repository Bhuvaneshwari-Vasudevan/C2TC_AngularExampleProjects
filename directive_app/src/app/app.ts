import { Component } from '@angular/core';
import { NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass } from '@angular/common'; // Import the built-in directives
// Import the custom directive
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-root',
  standalone: true,
// Import the built-in directives and custom directive  
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass, HighlightDirective],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  isVisible: boolean = true;
  fruits: string[] = ['Apple', 'Banana', 'Orange'];
  selectedColor: string = 'red';
  isSuccess: boolean = true;

  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }
  toggleSuccess() {
    this.isSuccess = !this.isSuccess;
  }
}