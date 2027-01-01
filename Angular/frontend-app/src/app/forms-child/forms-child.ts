
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms-child',
  imports: [FormsModule],
  templateUrl: './forms-child.html',
  styleUrl: './forms-child.css',
})
export class FormsChild {

  student = {
    name: '',
    emailid: ''
  };

  @Output() sendData = new EventEmitter<any>();

  submitForm() {
    this.sendData.emit(this.student);
  }

}
