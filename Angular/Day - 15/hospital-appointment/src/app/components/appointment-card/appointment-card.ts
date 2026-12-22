
import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { NgClass } from '@angular/common';

import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css'
})
export class AppointmentCardComponent {

  @Input({ required: true })
  appointment!: Appointment;

  @Output()
  cancelAppointment = new EventEmitter<number>();

  cancel() {
    this.cancelAppointment.emit(this.appointment.id);
  }
}
