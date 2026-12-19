import { Component } from '@angular/core';

@Component({
  selector: 'app-send-email',
  imports: [],
  templateUrl: './send-email.html',
  styleUrl: './send-email.css',
})
export class SendEmail {
  message=`hi,i am Madhan`
  sendMessage() {
    return this.message;
  }
}
