import { Component } from '@angular/core';
import { EmployeeType } from '../../types/employee-types';
import { employees } from '../../model/employee-model';
import { NgStyle } from '@angular/common';
import { HighLight } from '../../directives/high-light/high-light';
import { ReversePipe } from '../../pipes/reverse/reverse-pipe';
import { ConcatPipe } from '../../pipes/concat/concat-pipe';

@Component({
  selector: 'app-employee-list',
  imports: [NgStyle,HighLight,ReversePipe,ConcatPipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  allEmployees:EmployeeType[]=employees;
  isDisplay:boolean = false;
  role = "user"
  courseName = "Java Script"
  changeStylings() {
    this.isDisplay = this.isDisplay?false:true;
  }
}
