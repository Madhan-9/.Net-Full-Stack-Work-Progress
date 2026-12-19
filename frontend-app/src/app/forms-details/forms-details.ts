
import { Component } from '@angular/core';
import { FormsChild } from '../forms-child/forms-child';

@Component({
  selector: 'app-forms-details',
  imports: [FormsChild],
  templateUrl: './forms-details.html',
  styleUrl: './forms-details.css',
})
export class FormsDetails {

  studentDetails: any = {};

  receiveData(data: any) {
    this.studentDetails = data;
  }

}
