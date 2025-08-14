import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { IParentDepartment, IChildDepartment } from '../../Model/models';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router,ActivatedRoute  } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import { MatDialogModule} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';  
import {MatRadioModule} from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { Employee } from '../../Model/employee';


@Component({
  selector: 'app-employee',
  imports: [ MatRadioModule, FormsModule, ReactiveFormsModule, NgIf, NgFor, MatSelectModule, MatInputModule, MatDialogModule, MatButtonModule ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {
  
  apiService = inject(ApiService); 
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  employee = inject(Employee);

  parentDepartmentList: IParentDepartment[] = [];
  childDepartmentListByParentId: IChildDepartment[] = [];
  childDepartmentList: IChildDepartment[] = [];
  newEmployeeFormGroup: FormGroup = new FormGroup({});
  employeeOperation: string | null = "";
  employeeData = this.apiService.getSharedData();
  childDepartmentName: string | undefined = "";
  foundchildDepartment: IChildDepartment | undefined;
  parentDepartmentId: number | undefined = 0;
  foundParentDepartment: IParentDepartment|undefined;
  parentDepartmentName:string|undefined = "";
   
  formFields = [
    { label: 'Name', placeholder: 'Firstname', type: 'text', formControlName: 'employeeName' },
    { label: 'Contact No', placeholder: 'Contact No', type: 'text', formControlName: 'contactNo' },
    { label: 'Email Address', placeholder: 'Email', type: 'email', formControlName: 'emailId' },
    { label: 'Password', placeholder: 'Password', type: 'password', formControlName: 'password' }
  ];
  
 
  ngOnInit(): void {
    this.intializeNewEmployeeFormGroup(); 
    this.getParentDepartmentList();
    
    // if(this.employeeData?.employeeId !== 0) {
    //   console.log("in empdata")
    //   this.apiService.getAllChildDepartments().subscribe((response:any) => {
    //     this.childDepartmentList = response.data;
    //     // console.log(this.allChildDepartements);
    //     this.getChildDepartmentInfo();
    //     this.getParentDepartmentName();
    //     this.getChildDepartmentByParentId();
    //   });
    // }

    // this.getChildDepartmentInfo();
    // this.getParentDepartmentName();
    // console.log(this.newEmployeeFormGroup.value.deptId);
    // console.log(this.parentDepartmentName);
  }

  intializeNewEmployeeFormGroup() {
      // console.log(this.employeeData)
      this.newEmployeeFormGroup =new FormGroup({
        employeeName: new FormControl(this.employeeData?.employeeName),
        contactNo: new FormControl(this.employeeData?.contactNo ),
        emailId: new FormControl(this.employeeData?.emailId ),
        deptId: new FormControl(this.employeeData?.deptId ),
        password: new FormControl(this.employeeData?.password),
        gender: new FormControl(this.employeeData?.gender ),
        role: new FormControl(this.employeeData?.role ),
        createdDate: new FormControl(this.employeeData?.createdDate || new Date())
      });
      if(this.employeeData?.employeeId !== 0)
      this.newEmployeeFormGroup.addControl(
        'employeeId',
        new FormControl(this.employeeData?.employeeId)
      );  
      this.apiService.setSharedData({
        employeeId: 0,
        employeeName: "",
        contactNo: "",
        emailId: "",
        deptId: 0,
        password: "",
        gender: "",
        role: "",
        createdDate: ""
      });  
  }
 
  onAddEmployee() {
    // console.log(this.newEmployeeFormGroup.value);
    this.apiService.createEmployee(this.newEmployeeFormGroup.value).subscribe((response:any) => {
      if(response) {
        this.apiService.isEmployeeDataCreated.next(true);        
        // this.router.navigateByUrl("employees");
      }
    })
  }

  getParentDepartmentList() {
    console.log(1);
    this.apiService.getAllParentDepartments().subscribe((response:any) => {
      if(response) {
        this.parentDepartmentList = response.data;
        console.log(this.parentDepartmentList);

      }
    })
  }

  getChildDepartmentByParentId(event?: any) {
    let parentDepartmentId = event ? event.value : this.parentDepartmentId;
    console.log(3);
    this.apiService.getChildDepartmentByParentId(parentDepartmentId).subscribe((response:any) => {
      if(response) {
        this.childDepartmentListByParentId = response.data;
        console.log(this.childDepartmentListByParentId)
      }
    })
  }

  updateEmployee() {
    // console.log(this.employeeData.employeeId);
    this.apiService.updateEmployee(this.newEmployeeFormGroup.value, this.employeeData?.employeeId).subscribe(() => {
      // this.router.navigateByUrl("employees");
      this.apiService.isEmployeeDataUpdated.next(true);
    })
  }

  deleteEmployee() {
    this.apiService.deleteEmployee(this.employeeData?.employeeId).subscribe(() => {
      // this.router.navigateByUrl("employees");
      this.apiService.isEmployeeDataDeleted.next(true);

    })
  }

  getChildDepartmentInfo() {
    this.foundchildDepartment = this.childDepartmentList.find(childDepartment => childDepartment.childDeptId === this.newEmployeeFormGroup.value.deptId);
    this.childDepartmentName = this.foundchildDepartment?.departmentName;
    this.parentDepartmentId = this.foundchildDepartment?.parentDeptId;
  }

  getParentDepartmentName() {
      this.apiService.getAllParentDepartments().subscribe((response:any) => {
        if(response) {
          this.parentDepartmentList = response.data;
          this.foundParentDepartment = this.parentDepartmentList.find(parentDepartment => parentDepartment.departmentId === this.parentDepartmentId);
          this.parentDepartmentName = this.foundParentDepartment?.departmentName;
          console.log(this.parentDepartmentId);
          console.log(this.parentDepartmentName);
        }
      })
  }

}
