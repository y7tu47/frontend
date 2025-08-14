import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { VideoplayComponent } from './videoplay/videoplay.component';
import { SearchComponent } from './search/search.component';

export const routes: Routes = [
   {
    path:"home",
    component: HomeComponent
   },
   {
    path:"watch",
    component: VideoplayComponent
   },
   {
      path: "search",
      component: SearchComponent
   }
];
