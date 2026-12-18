import { Component } from '@angular/core';
import { StudentType } from './../../types/studentTypes';
import { students } from '../../model/student-model';
import { CommonModule } from '@angular/common';
@Component({
  imports: [CommonModule],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  allStudent: StudentType[] = students;
}
