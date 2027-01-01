
import { Component} from '@angular/core';
import { EmailDetails } from './email-details/email-details';
import { StudentRegisterForm } from './student-register-form/student-register-form';
import { ReactiveLoginForm } from './reactive-login-form/reactive-login-form';
@Component({
  selector: 'app-root',
  imports: [EmailDetails,StudentRegisterForm,ReactiveLoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
