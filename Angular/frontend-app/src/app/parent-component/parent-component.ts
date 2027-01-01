
import { Component } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponent],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {

  StudentDetails = {
    name: 'Madhan',
    age: 21,
    email: 'Madhan@gmail.com',
    skills: ['JavaScript', 'TypeScript', 'Angular']
  };

  message: string = "";

  recieveData(data: string) {
    this.message = data;
  }

}
