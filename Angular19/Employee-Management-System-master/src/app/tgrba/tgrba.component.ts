import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
interface Food {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-tgrba',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatSelectModule, MatInputModule],
  templateUrl: './tgrba.component.html',
  styleUrl: './tgrba.component.css'
})
export class TgrbaComponent {
  constructor() {
    console.log(this.newfood.value)
  }

  newEmployeeFormGroup: FormGroup = new FormGroup({});
  intializeNewEmployeeFormGroup() {
    this.newEmployeeFormGroup =new FormGroup({
      employeeName: new FormControl(""),
      contactNo: new FormControl(""),
      emailId: new FormControl(""),
      deptId: new FormControl(0),
      password: new FormControl(""),
      gender: new FormControl(""),
      role: new FormControl(""),
      createdDate: new FormControl("")
    });
  }

  foods: Food[] = [
    {value: 'steak', viewValue: 'steak'},
    {value: 'pizza', viewValue: 'Pizza'},
    {value: 'tacos', viewValue: 'Tacos'},
  ];

  newfood = new FormControl("steak");
  onChange() {
    console.log(this.newfood.value);

  }
  
}
