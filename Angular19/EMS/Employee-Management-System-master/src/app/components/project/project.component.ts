import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import { MatDialogModule} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';  
import {MatRadioModule} from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { IProject } from '../../Model/models';


@Component({
  selector: 'app-project',
  imports: [ MatRadioModule, FormsModule, ReactiveFormsModule, NgIf, NgFor, MatSelectModule, MatInputModule, MatDialogModule, MatButtonModule ],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit  {
  apiService = inject(ApiService); 

  projectData: IProject|undefined = this.apiService.getSharedData();;
  baseUrl: string = "https://projectapi.gerasim.in/api/EmployeeManagement"; 
  newProjectFormGroup: FormGroup = new FormGroup({});

  ngOnInit(): void {
    // this.intializeNewProjectFormGroup();
    console.log(this.projectData?.clientName);
  }

  intializeNewProjectFormGroup() {
    // console.log(this.projectData)
    this.newProjectFormGroup = new FormGroup({
      employeeName: new FormControl(this.projectData?.employeeName),
      contactPerson: new FormControl(this.projectData?.contactPerson),
      projectName: new FormControl(this.projectData?.projectName),
      clientName: new FormControl(this.projectData?.clientName),
      contactNo: new FormControl(this.projectData?.contactNo ),
      emailId: new FormControl(this.projectData?.emailId ),
      leadByEmpId: new FormControl(this.projectData?.leadByEmpId ),
      startDate: new FormControl(this.projectData?.startDate)
    });
    if(this.projectData?.projectId !== 0)
    this.newProjectFormGroup.addControl(
      'employeeId',
      new FormControl(this.projectData?.projectId)
    );  
    this.projectData = ({
      projectId: 0,
      employeeName: "",
      contactPerson: "",
      projectName: "",
      clientName: "",
      contactNo: "",
      emailId: "",
      leadByEmpId: 0,
      startDate: ""
    });  
}

onCreateProject() {
  this.apiService.create(this.baseUrl+"/CreateProject", this.newProjectFormGroup.value).subscribe((response:any) => {
    if(response) {
      // this.apiService.isprojectDataCreated.next(true);        
    }
  })
}

updateProject() {
  // console.log(this.projectData.employeeId);
  this.apiService.update(this.baseUrl+"/UpdateProject/"+this.projectData?.projectId, this.newProjectFormGroup.value).subscribe(() => {
    // this.router.navigateByUrl("employees");
    // this.apiService.isprojectDataUpdated.next(true);
  })
}

deleteProject() {
  this.apiService.delete(this.baseUrl+"/DeleteProject/"+this.projectData?.projectId).subscribe(() => {
    // this.router.navigateByUrl("employees");
    // this.apiService.isprojectDataDeleted.next(true);

  })
}

}
