import { Component, OnInit } from '@angular/core';
import { DataService } from '../servicies/data.service';

interface video {
  src: string,
  discreption: string,
}


@Component({
  selector: 'app-videoplay',
  imports: [],
  templateUrl: './videoplay.component.html',
  styleUrl: './videoplay.component.css'
})
export class VideoplayComponent implements OnInit { 

  receivedData: any;


  constructor(private dataService: DataService) { }


  ngOnInit(): void {
    this.receivedData = this.dataService.videoObj;
    console.log(this.receivedData);
  }

}
