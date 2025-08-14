import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IEmployee, ILogin } from '../Model/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  singleEmployeeData: IEmployee = {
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

  constructor(private http: HttpClient) { }

  setEmployeeData(singleEmployeeData: IEmployee) {
    this.singleEmployeeData = singleEmployeeData;
  }

  getEmployeeData() {
    return this.singleEmployeeData;
  }

  getAllEmployees():any {
    return this.http.get("https://projectapi.gerasim.in/api/EmployeeManagement/GetAllEmployees")
  }

  getEmployeeById(employeeId: number):any {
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

}
