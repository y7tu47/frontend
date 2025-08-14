import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IEmployee, ILogin } from '../Model/models';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  singleEmployeeData: IEmployee | null = {
    employeeId: 0,
    employeeName: "",
    contactNo: "",
    emailId: "",
    deptId: 0,
    password: "",
    gender: "",
    role: "",
    createdDate: ""
  }
  isEmployeeDataUpdated = new BehaviorSubject<boolean>(false);
  isEmployeeDataCreated = new BehaviorSubject<boolean>(false);
  isEmployeeDataDeleted = new BehaviorSubject<boolean>(false);
  EmployeesData: IEmployee[] | null = [];

  constructor(private http: HttpClient) { }

  setEmployeeData(singleEmployeeData: IEmployee | null) {
    this.singleEmployeeData = singleEmployeeData;
  }

  getEmployeeData() {
    return this.singleEmployeeData;
  }

  setEmployeesData(EmployeesData: IEmployee[] | null) {
    this.EmployeesData = EmployeesData;
  }

  getEmployeesData() {
    return this.EmployeesData;
  }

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

  getAllChildDepartments() {
    return this.http.get("https://projectapi.gerasim.in/api/EmployeeManagement/GetAllChildDepartment");
  }

}
