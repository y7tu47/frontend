import { Component, OnInit, inject } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { ApiService } from '../../services/api.service';
import { IProject } from '../../Model/models';
import { SubscrebtionService } from '../../services/subscrebtionService/subscrebtion.service';

import {MatDialog } from '@angular/material/dialog';
import { ProjectComponent } from '../project/project.component';


@Component({
  selector: 'app-projects',
  imports: [ MatTableModule ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  readonly dialog = inject(MatDialog);

  apiService = inject(ApiService);
  subscrebtionService = inject(SubscrebtionService);

  baseUrl: string = "https://projectapi.gerasim.in/api/EmployeeManagement"; 
  projectsList: IProject[] = [];
  displayedColumns: string[] = [];

  ngOnInit(): void {
    this.getProjectsList();
    // 
  }

  openDialog() {
    const dialogRef = this.dialog.open(ProjectComponent);

    dialogRef.afterClosed().subscribe(result => {


      // console.log(`Dialog result: ${result}`);
      // this.apiService.isEmployeeDataUpdated.subscribe(() => {
      //   this.getAllEmployees();
      // });
      // this.apiService.isEmployeeDataCreated.subscribe(() => {
      //   this.getAllEmployees();
      // });
      // this.apiService.isEmployeeDataDeleted.subscribe(() => {
      //   this.getAllEmployees();
      // });

    });
  }

  getProjectsList() {
    this.apiService.getAllData(this.baseUrl+"/GetAllProjects").subscribe(response => {
      if(response){
        this.projectsList = response;
        this.displayedColumns = [
          "projectId",
          "projectName",
          "clientName",
          "startDate",
          "leadByEmpId",
          "contactPerson",
          "contactNo",
          "emailId",
          "employeeName"
        ]
        // console.log(this.projectsList);
      }
    });
  }

  getProjectById(id: number) {
    this.apiService.getDataById(`${this.baseUrl}/GetProject/${id}`).subscribe((response:any) => {
      if(response) {
        this.apiService.setSharedData(response);
        this.openDialog();
      }
    });
  }


}
