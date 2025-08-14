import { Component, inject, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../servicies/data.service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-search',
  imports: [NgFor, RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {

  dataService = inject(DataService);
  srcs: any = this.dataService.safeUrls;


  ngOnInit(): void {
    this.dataService.currentData.subscribe((data:any) => {
      this.srcs = data;
    });
  }



}

