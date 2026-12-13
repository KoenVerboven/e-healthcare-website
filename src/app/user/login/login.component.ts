import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoginUser } from  '../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule, MatProgressSpinnerModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  signInMessage = "";
  loading = false;
  showPassword: boolean = false;
  loginCount: number = 0;
  maxLoginAttempts: number = 5;
  loginButtonDisabled: boolean = false;

   user:LoginUser={
    userName:'maddy@test.be',
    password:'Admin123+',
  };

  onSubmit(loginForm : NgForm):void{
  }

   togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

}
