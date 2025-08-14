import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';



@Injectable({
  providedIn: 'root'
})
export class VideoAPIService {

  // params: any = new HttpParams()
  // .set('key', environment.youtubeApiKey)
  videoList: any[] = [];
  videoListForPost: any;
  search: any;
  searchedVideos: any[] = [];

  constructor(private http:HttpClient) { }
 
  getVideos():any {
    this.http.get("https://www.googleapis.com/youtube/v3/videos",{params:{'key': "AIzaSyBcszVJfdmLx3UlnbLQ8y38b8EkRn1xIlE", id:"tpaEMh1FKUs"}}).subscribe((result:any) => {
      this.videoList.push(result);
    })
    return this.videoList;
  }

  postVideos():any {
    this.http.post("https://jsonplaceholder.typicode.com/posts", this.videoListForPost).subscribe((result:any) => {
      // this.videoList.push(result);
    })
  }

  searchVideos():any {
    return this.http.get("https://www.googleapis.com/youtube/v3/search",{params:{'key': "AIzaSyAPYOGK-t2o-jF_AxOD7xPvH22ywb_Z6UQ", q: this.search, type: "video", maxResults:30}})
  }
 
}
