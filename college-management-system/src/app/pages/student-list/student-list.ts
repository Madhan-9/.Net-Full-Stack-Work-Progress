import { Component } from '@angular/core';
import { students } from '../../model/student-model';
import { StudentType } from '../../types/studentTypes';
import { CommonModule } from '@angular/common';
import { HidenoPipe } from '../../pipes/hideno/hideno-pipe';
import { HideemailPipe } from '../../pipes/hide-email/hide-email-pipe';
@Component({
  selector: 'app-student-list',
  imports: [CommonModule,HidenoPipe,HideemailPipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  allStudent:StudentType[] = students;
}
