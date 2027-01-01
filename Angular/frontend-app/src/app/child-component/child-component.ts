
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-child-component',
  imports: [JsonPipe],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {

  @Input('student') parentComponentData: any = {};

  @Input('allSkills') parentComponentSkill: string[] = [];

  @Output() booking = new EventEmitter<string>();

  bookTicket() {
    this.booking.emit("Ticket Booked Successfully");
  }

}
