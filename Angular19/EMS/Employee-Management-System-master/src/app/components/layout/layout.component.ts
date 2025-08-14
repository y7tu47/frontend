import { Component, inject } from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import { RouterLink, RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatDialog } from '@angular/material/dialog';
import { EmployeeComponent } from '../employee/employee.component';
import { Employee } from '../../Model/employee';


@Component({
  selector: 'app-layout',
  imports: [ MatButtonModule, MatSidenavModule, RouterOutlet, RouterLink, MatIconModule, MatToolbarModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  readonly dialog = inject(MatDialog);

  openDialog() {
      const dialogRef = this.dialog.open(EmployeeComponent);
  
      dialogRef.afterClosed().subscribe(result => {
        console.log(`Dialog result: ${result}`);
      });
    }

}
