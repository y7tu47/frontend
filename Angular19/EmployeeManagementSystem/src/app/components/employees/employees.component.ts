import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import { ApiService } from '../../services/api.service';
import { IEmployee } from '../../Model/models';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';



@Component({
  selector: 'app-employees',
  imports: [ReactiveFormsModule, MatTableModule, RouterLink],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent implements OnInit {
  router = inject(Router);
  apiService = inject(ApiService); 
  employeesData: IEmployee[] = [];
  displayedColumns: string[] = ['ID', 'employeeName', 'contactNo', 'emailId', 'deptId', 'gender', 'role', 'createdDate'];

  ngOnInit(): void {
    this.getAllEmployees();
  }

getAllEmployees() {
  this.apiService.getAllEmployees().subscribe((response:any) => {
    if(response) {
      this.employeesData = response;
      // console.log(this.employeesData);
    }
  });
}

getEmployeeById(employeeId: number) {
  this.apiService.getEmployeeById(employeeId).subscribe((response:any) => {
    if(response) {
      this.apiService.setEmployeeData(response);
      this.router.navigate(['/employee', "update"]);
    }
  });
}


}
