import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { courses } from '../../model/course-model';
import { CourseType } from '../../types/courseType';

@Component({
  selector: 'app-courses-list',
  imports: [CommonModule],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css',
})
export class CoursesList {
  allCourses:CourseType[] = courses;
}
