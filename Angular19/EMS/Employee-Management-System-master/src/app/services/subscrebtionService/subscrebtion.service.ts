import { Injectable, inject } from '@angular/core';
import { ApiService } from '../api.service';

@Injectable({
  providedIn: 'root'
})
export class SubscrebtionService {
  apiService = inject(ApiService);

  subscribeCreatedData(url:string, object: any): any {
    this.apiService.create(url, object).subscribe((response:any) => {
      if(response) {
        return response;        
      }
    })
  }

  subscribeUpdatedData(url: string, object: any): any {
    this.apiService.update(url, object).subscribe(() => {
      return true;
    })
  }

  subscribeDeletedData(url: string): any {
    this.apiService.delete(url).subscribe(() => {
      return true;
    })
  }

  subscribeGettenData(url: string): any {
    this.apiService.getAllData(url).subscribe((response:any) => {
      if(response) {
        return response;
      }
    });
  }

  subscribeGettenDataById(url: string): any {
    this.apiService.getDataById(url).subscribe((response:any) => {
      if(response) {
        console.log(response);
        return response;
      }
    });
  }
}
