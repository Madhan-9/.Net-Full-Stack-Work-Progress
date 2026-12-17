import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,

  imports: [CommonModule],

  templateUrl: './employee-list.html',

  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees = [

    {
      id: 101,
      name: 'John',
      email: 'john@gmail.com',
      department: 'IT',
      designation: 'Developer'
    },

    {
      id: 102,
      name: 'Priya',
      email: 'priya@gmail.com',
      department: 'HR',
      designation: 'HR Executive'
    },

    {
      id: 103,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      department: 'Finance',
      designation: 'Accountant'
    },

    {
      id: 104,
      name: 'Sneha',
      email: 'sneha@gmail.com',
      department: 'IT',
      designation: 'Tester'
    },

    {
      id: 105,
      name: 'Arjun',
      email: 'arjun@gmail.com',
      department: 'Marketing',
      designation: 'Marketing Executive'
    }

  ];

}
