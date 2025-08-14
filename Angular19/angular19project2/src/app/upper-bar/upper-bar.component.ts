import { Component, inject, NgModule } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatMenuModule} from '@angular/material/menu';
import { VideoAPIService } from '../servicies/videoAPI/video-api.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../servicies/data.service';

@Component({
  selector: 'app-upper-bar',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule,FormsModule, RouterLink],
  templateUrl: './upper-bar.component.html',
  styleUrl: './upper-bar.component.css'
})
export class UpperBarComponent { 
  videoApi = inject(VideoAPIService);
  dataService = inject(DataService);



  search() {
    this.videoApi.searchVideos().subscribe((data:any) => {
      this.dataService.getSearchedVideos(data); 
      
    })
  }
}