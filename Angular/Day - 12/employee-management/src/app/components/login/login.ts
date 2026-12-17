import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,

  imports: [FormsModule],

  templateUrl: './login.html',

  styleUrl: './login.css'
})
export class Login {

  email: string = '';

  password: string = '';

  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {

    const success = this.authService.login(
      this.email,
      this.password
    );

    if (success) {

      const role = this.authService.getRole();

      if (role === 'ADMIN') {

        this.router.navigate(['/admin/dashboard']);

      } else if (role === 'EMPLOYEE') {

        this.router.navigate(['/employee/dashboard']);

      }

    } else {

      this.errorMessage = 'Invalid Email or Password!';

    }

  }

}
