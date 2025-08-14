import { Component, inject } from '@angular/core';
import { ILogin } from '../../Model/models';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  apiService = inject(ApiService); 
  router = inject(Router);

  loginData: ILogin = {
    userName: "",
    password: ""
  }

  onSubmit(loginData: ILogin) {
    this.apiService.login(loginData).subscribe((response:any) => {
      if(response) {
        this.router.navigateByUrl("dashboard");
      }
    })
  }

}
