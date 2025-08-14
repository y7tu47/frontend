import { Injectable, inject } from '@angular/core';
import { ApiService } from '../api.service';

@Injectable({
  providedIn: 'root'
})
export class SubscrebtionService {
  apiService = inject(ApiService);
  constructor() { }

  subscribeCreatedData(url:string, object: any) {
    this.apiService.create(url, object).subscribe((response:any) => {
      if(response) {
        return response;        
      }
    })
  }

  subscribeUpdatedData(object: any, id: number|undefined) {
    this.apiService.updateEmployee(object, id).subscribe(() => {
      return true;
    })
  }

  subscribeDeletedData(id : number|undefined) {
    this.apiService.deleteEmployee(id).subscribe(() => {
      return true;
    })
  }

  subscribeGettenData() {
    this.apiService.getAllEmployees().subscribe((response:any) => {
      if(response) {
        return response;
      }
    });
  }

  subscribeGettenDataById() {

  }
}
