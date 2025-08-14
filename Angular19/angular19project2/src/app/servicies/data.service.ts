import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DomSanitizer, SafeResourceUrl  } from '@angular/platform-browser';


interface video {
  src: string,
  discreption: string,
}


@Injectable({
  providedIn: 'root'
})
export class DataService {
  videoObj: any;
  private dataSource = new BehaviorSubject<any>(null);
  currentData = this.dataSource.asObservable();
  searchedVideos: any[] = [];
  safeUrls: any[] = [];
  sanitizer = inject(DomSanitizer)


  getData(videoObj: video) {
    this.videoObj = videoObj;
  }

  getSearchedVideos(searchedVideos:any) {
    console.log(searchedVideos.items)
    this.safeUrls = searchedVideos.items.map((item:any) =>
      this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${item.id.videoId}`)
    ); 
    console.log(this.safeUrls)
    this.dataSource.next(this.safeUrls);

  }
}

