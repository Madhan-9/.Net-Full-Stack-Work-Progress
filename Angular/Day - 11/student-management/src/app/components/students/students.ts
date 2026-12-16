import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { StudentCard } from '../student-card/student-card';
import { STUDENTS } from '../../data/student-data';
import { Student } from '../../models/student-model';
@Component({
  selector: 'app-students',
  imports: [CommonModule, RouterLink, StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {

  students: Student[] = STUDENTS;

  filteredStudents: Student[] = STUDENTS;

  selectedDepartment: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      this.selectedDepartment = params.get('department');

      if (this.selectedDepartment) {

        this.filteredStudents = this.students.filter(
          student =>
            student.department === this.selectedDepartment
        );

      } else {

        this.filteredStudents = this.students;

      }

    });

  }

}
