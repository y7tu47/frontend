export class Project {
    projectId: number
    projectName: string
    clientName: string
    startDate: string
    leadByEmpId: number
    contactPerson: string
    contactNo: string
    emailId: string
    employeeName: string

    constructor() {
        this.projectId = 0;
        this.projectName = '';
        this.clientName = '';
        this.startDate = ''; 
        this.leadByEmpId = 0;
        this.contactPerson = '';
        this.contactNo = '';
        this.emailId = '';
        this.employeeName = '';
    }
}