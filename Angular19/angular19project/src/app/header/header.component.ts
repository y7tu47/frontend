import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [FormsModule, NgIf, NgFor, NgClass],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  name: string = "karem";
  submittedName: string = "";
  placeHolder: string = "enter your name";
  bool: boolean = false;
  count: number[] = [1,2,3,4,5];

  constructor() {
    console.log(this.name);
    this.printIndex();
  }

  submit() {
    this.submittedName = this.name;
    this.bool = true;
  }

  printIndex(): void {
    for(let i of this.count) {
      console.log();
    }
  }

}
