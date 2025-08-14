import { Component } from '@angular/core';
import { UpperBarComponent } from '../upper-bar/upper-bar.component';
import { VideoComponent } from '../video/video.component';

@Component({
  selector: 'app-home',
  imports: [UpperBarComponent, VideoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
