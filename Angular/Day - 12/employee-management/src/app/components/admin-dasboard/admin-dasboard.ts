import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { EmployeeList } from '../employee-list/employee-list';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,

  imports: [CommonModule, EmployeeList],

  templateUrl: './admin-dasboard.html',

  styleUrl: './admin-dasboard.css'
})
export class AdminDashboard {

  constructor(private authService: AuthService) {}

  get user() {

    return this.authService.getUser();

  }

}
