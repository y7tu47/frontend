import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UpperBarComponent } from './upper-bar/upper-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UpperBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular19project2';
}
