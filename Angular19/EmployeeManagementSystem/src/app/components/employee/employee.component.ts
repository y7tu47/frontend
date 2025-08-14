import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {  IEmployee, IParentDepartment, IChildDepartment } from '../../Model/models';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router,ActivatedRoute  } from '@angular/router';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-addemployee',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class AddemployeeComponent implements OnInit {
  constructor() {
    this.intializeNewEmployeeFormGroup();
  }

  apiService = inject(ApiService); 
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  parentDepartmentList: IParentDepartment[] = [];
  childDepartmentList: IChildDepartment[] = [];
  newEmployeeFormGroup: FormGroup = new FormGroup({});
  employeeOperation: string | null = "";
  employeeData = this.apiService.getEmployeeData();

 
  ngOnInit(): void {
    this.employeeOperation = this.activatedRoute.snapshot.paramMap.get('operation');
    console.log(this.employeeData)
  }


  intializeNewEmployeeFormGroup() {
    this.newEmployeeFormGroup =new FormGroup({
      employeeId: new FormControl(this.employeeData.employeeId ||""),
      employeeName: new FormControl(this.employeeData.employeeName || ""),
      contactNo: new FormControl(this.employeeData.contactNo ||""),
      emailId: new FormControl(this.employeeData.emailId ||""),
      deptId: new FormControl(this.employeeData.deptId ||0),
      password: new FormControl(this.employeeData.password ||""),
      gender: new FormControl(this.employeeData.gender ||""),
      role: new FormControl(this.employeeData.role ||""),
      createdDate: new FormControl(this.employeeData.createdDate ||"")
    })
  }
 
  onAddEmployee() {
    this.apiService.createEmployee(this.newEmployeeFormGroup.value).subscribe((response:any) => {
      if(response) {
        this.router.navigateByUrl("employees");
      }
    })
  }

  getParentDepartmentList() {
    this.apiService.getAllParentDepartments().subscribe((response:any) => {
      if(response) {
        this.parentDepartmentList = response.data;
      }
    })
  }

  getChildDepartmentByParentId(event: any) {
    let parentDepartmentId = event.target.value;
    this.apiService.getChildDepartmentByParentId(parentDepartmentId).subscribe((response:any) => {
      if(response) {
        this.childDepartmentList = response.data;
      }
    })
  }

  updateEmployee() {
    console.log(this.employeeData.employeeId);
    this.apiService.updateEmployee(this.newEmployeeFormGroup.value, this.employeeData.employeeId).subscribe((response:any) => {
      if(response) {
        console.log(response)
        console.log(this.employeeData.employeeId)
      }
    })
  }

  deleteEmployee() {
    this.apiService.deleteEmployee(this.employeeData.employeeId).subscribe((response:any) => {
      this.router.navigateByUrl("employees");
    })
  }

}
