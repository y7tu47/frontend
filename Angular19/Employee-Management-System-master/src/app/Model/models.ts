export interface IEmployee {
    employeeId?: number | undefined 
    employeeName: string
    contactNo: string
    emailId: string
    deptId: number
    password: string
    gender: string
    role: string
    createdDate: string
}

export interface ILogin {
    userName: string 
    password: string
}

export interface IParentDepartment {
    departmentId: number
    departmentName: string
    departmentLogo: string
}

export interface IChildDepartment {
    childDeptId: number
    parentDeptId: number
    departmentName: string
}
  
