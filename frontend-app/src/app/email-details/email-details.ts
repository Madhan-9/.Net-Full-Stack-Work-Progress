import { Component, ViewChild } from '@angular/core';
import { SendEmail } from '../send-email/send-email';

@Component({
  selector: 'app-email-details',
  imports: [],
  templateUrl: './email-details.html',
  styleUrl: './email-details.css',
})
export class EmailDetails {
  @ViewChild(SendEmail) child!: SendEmail;
  message:string = ""
  callChild() {
    console.log(this.child.message);
    this.message = this.child.sendMessage()
  }
}
