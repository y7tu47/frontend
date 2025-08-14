import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeesComponent } from './components/employees/employees.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { EmployeeComponent } from './components/employee/employee.component';

export const routes: Routes = [
   
    {
        path:'',
        redirectTo:'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component:LoginComponent
    },
    {
         path: '',
         component:LayoutComponent,
         children: [
            {
                path:'dashboard',
                component: DashboardComponent
            },
            {
                path:'employees',
                component: EmployeesComponent
            },
            {
                path:'projects',
                component: ProjectsComponent
            },
            {
                path:'departments',
                component: DepartmentsComponent
            },
            {
                path:'dashboard',
                component: DashboardComponent
            },
            {
                path:'employee/create',
                component: EmployeeComponent
            },
            {
                path:'employee/update/:id',
                component: EmployeeComponent
            },
         ]
    },

];
