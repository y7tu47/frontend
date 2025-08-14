import { NgFor } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { DataService } from '../servicies/data.service';
import { RouterLink } from '@angular/router';
import { VideoAPIService } from '../servicies/videoAPI/video-api.service';

interface video {
  src: string,
  discreption: string,
}

@Component({
  selector: 'app-video',
  imports: [NgFor, RouterLink],
  templateUrl: './video.component.html',
  styleUrl: './video.component.css'
})
export class VideoComponent implements OnInit {
  videoApi = inject(VideoAPIService);

  constructor(private dataService: DataService) {}

  videos: video[] = [
    {
      src:"../videos/flower.webm",
      discreption: "video 1",
    },
    {
      src:"../videos/flower.webm",
      discreption: "video 2",
    }
  ];

  shorts: video[] =[
    {
      src:"../videos/flower.webm",
      discreption: "video 1",
    },
    {
      src:"../videos/flower.webm",
      discreption: "video 2",
    }
  ]

  sendVideo(video:video) {
    this.dataService.getData(video);
  }

  ngOnInit(): void {
    console.log(this.videoApi.getVideos());
    // this.videoApi.videoListForPost = {one:"one", two:"two"};
    // this.videoApi.postvideos(); 
    // console.log(this.videoApi.getvideos());
  }

}