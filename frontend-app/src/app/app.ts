
import { Component} from '@angular/core';
import { EmailDetails } from './email-details/email-details';
import { StudentRegisterForm } from './student-register-form/student-register-form';

@Component({
  selector: 'app-root',
  imports: [EmailDetails,StudentRegisterForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}