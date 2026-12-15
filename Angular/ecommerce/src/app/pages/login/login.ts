import { Component } from '@angular/core';
import { Register } from '../register/register';

@Component({
  selector: 'app-login',
  imports: [Register],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {}
