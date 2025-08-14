import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import { ApiService } from '../../services/api.service';
import { IEmployee } from '../../Model/models';
import {MatDialog } from '@angular/material/dialog';
import { Router, RouterModule } from '@angular/router';
import { EmployeeComponent } from '../employee/employee.component';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-employees',
  imports: [ReactiveFormsModule, MatTableModule, RouterModule, NgFor],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent implements OnInit {
  readonly dialog = inject(MatDialog);
  router = inject(Router);
  apiService = inject(ApiService); 

  employeesData: IEmployee[] | null = [] ;
  displayedColumns: string[] = ['employeeId', 'employeeName', 'contactNo', 'emailId', 'deptId', 'gender', 'role', 'createdDate'];
  empName: string = ""; 

  ngOnInit(): void {
    this.getAllEmployees();
  }

  // trackById(index: number, item: IEmployee): number | undefined {
  //   console.log(index)
  //   return index; 
  // }

  openDialog() {
    const dialogRef = this.dialog.open(EmployeeComponent);

    dialogRef.afterClosed().subscribe(result => {

      // console.log(`Dialog result: ${result}`);
      this.apiService.isEmployeeDataUpdated.subscribe(() => {
        this.getAllEmployees();
      });
      this.apiService.isEmployeeDataCreated.subscribe(() => {
        this.getAllEmployees();
      });
      this.apiService.isEmployeeDataDeleted.subscribe(() => {
        this.getAllEmployees();
      });

    });
  }

  getAllEmployees() {
    this.apiService.getAllEmployees().subscribe((response:any) => {
      if(response) {
        this.employeesData = response.reverse();
        // console.log(this.apiService.getEmployeesData());
      }
    });
  }

  getEmployeeById(employeeId: number| undefined) {
    this.apiService.getEmployeeById(employeeId).subscribe((response:any) => {
      if(response) {
        this.apiService.setEmployeeData(response);
        // this.router.navigateByUrl(`employee/update/${employeeId}`);
        this.openDialog()
      }
    });
  }


}
