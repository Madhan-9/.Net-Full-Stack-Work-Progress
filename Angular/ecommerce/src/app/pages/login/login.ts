import { Component } from '@angular/core';
// import { Register } from '../register/register';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userDetails = {
    username: '',
    password: '',
    role: "",
  };


handleSubmit() {
  alert("login successful");
  console.log(this.userDetails);
  localStorage.setItem("token","madhan");
  localStorage.setItem('role',this.userDetails.role);

}
}
