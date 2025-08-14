import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IEmployee, ILogin } from '../Model/models';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://projectapi.gerasim.in/api/EmployeeManagement';

  
  data: any ;

  isEmployeeDataCreated = new BehaviorSubject<boolean>(false);
  isEmployeeDataDeleted = new BehaviorSubject<boolean>(false);
  isEmployeeDataUpdated = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) { }

  setSharedData(data: any) {
    this.data = data;
  }

   getSharedData() {
    return this.data;
  }

  getAllData(url: string): Observable<any> {
    return this.http.get(url);
  }

  getDataById(url: string): Observable<any> {
    return this.http.get(url);

  }

  create(url: string, object: any): Observable<any> {
    return this.http.post(url, object)
  }

  update(url: string, object: any): Observable<any> {
    return this.http.put(url, object);
  }

  delete(url: string): Observable<any> {
    return this.http.delete(url);
  }

  // \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\



  getAllEmployees():any {
    return this.http.get("https://projectapi.gerasim.in/api/EmployeeManagement/GetAllEmployees")
  }

  getEmployeeById(employeeId: number|undefined):any {
    return this.http.get(`https://projectapi.gerasim.in/api/EmployeeManagement/GetEmployee/${employeeId}`)
  }

  createEmployee(createdEmployee: IEmployee):any {
    return this.http.post("https://projectapi.gerasim.in/api/EmployeeManagement/CreateEmployee", createdEmployee)
  }

  updateEmployee(updatedEmployee: IEmployee, employeeId: number | undefined):any {
    return this.http.put(`https://projectapi.gerasim.in/api/EmployeeManagement/UpdateEmployee/${employeeId}`, updatedEmployee)
  }

  deleteEmployee(employeeId: number | undefined): any {
    return this.http.delete(`https://projectapi.gerasim.in/api/EmployeeManagement/DeleteEmployee/${employeeId}`)
  }

  login(loginData: ILogin):any {
    return this.http.post("https://projectapi.gerasim.in/api/EmployeeManagement/login", loginData);
  }
  
  getAllParentDepartments():any {
    return this.http.get("https://projectapi.gerasim.in/api/EmployeeManagement/GetParentDepartment")
  }

  getChildDepartmentByParentId(parentDepartmentId: number):any {
    return this.http.get(`https://projectapi.gerasim.in/api/EmployeeManagement/GetChildDepartmentByParentId?deptId=${parentDepartmentId}`)
  }

  getAllProjects(): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetAllProjects`);
  }

  // 2. Get Project by ID
  getProject(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetProject/${id}`);
  }

  // 3. Create Project
  createProject(projectData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/CreateProject`, projectData);
  }

  // 4. Update Project
  updateProject(projectData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateProject`, projectData);
  }

  // 5. Delete Project
  deleteProject(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteProject/${id}`);
  }

}
