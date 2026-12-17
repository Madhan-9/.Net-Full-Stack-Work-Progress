import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,

  imports: [CommonModule],

  templateUrl: './employee-dasboard.html',

  styleUrl: './employee-dasboard.css'
})
export class EmployeeDashboard {

  constructor(private authService: AuthService) {}

  get user() {

    return this.authService.getUser();

  }

  tasks = [

    {
      id: 1,
      title: 'Complete Angular Training',
      status: 'Completed'
    },

    {
      id: 2,
      title: 'Develop Login Page',
      status: 'In Progress'
    },

    {
      id: 3,
      title: 'Create Employee Dashboard',
      status: 'Pending'
    },

    {
      id: 4,
      title: 'Implement Route Guards',
      status: 'Pending'
    }

  ];

}
