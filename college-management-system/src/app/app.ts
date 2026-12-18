import { Component } from '@angular/core';
import { Students } from './pages/students/students';
import { StudentList } from './pages/student-list/student-list';
import { CoursesList } from './pages/courses-list/courses-list';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Movies } from './pages/movies/movies';
import { ReversePipe } from './pipes/reverse/reverse-pipe';
import { Users } from './pages/users/users';

import { RecipesPage } from './pages/recipes-page/recipes-page';

@Component({
  imports: [Students, StudentList,CoursesList,EmployeeList,Movies,ReversePipe,Users,RecipesPage],
  selector: 'app-root',
  templateUrl:"./app.html",
  styleUrl:"./app.css"

})
export class App {
  name="Home"

}
