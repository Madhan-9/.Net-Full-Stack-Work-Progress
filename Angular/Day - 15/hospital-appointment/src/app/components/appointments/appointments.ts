
import {
  Component,
  ViewChild
} from '@angular/core';

import { Appointment, AppointmentFormData } from '../../models/appointment';

import {
  AppointmentFormComponent
} from '../appointment-form/appointment-form';

import {
  AppointmentListComponent
} from '../appointment-list/appointment-list';

import {
  AppointmentSummaryComponent
} from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    AppointmentFormComponent,
    AppointmentListComponent,
    AppointmentSummaryComponent
  ],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class AppointmentsComponent {

  appointments: Appointment[] = [];

  nextId = 1;

  @ViewChild(AppointmentFormComponent)
  appointmentForm!: AppointmentFormComponent;

  addAppointment(data: AppointmentFormData) {

    const newAppointment: Appointment = {
      id: this.nextId++,
      ...data,
      status: 'Confirmed'
    };

    this.appointments = [
      ...this.appointments,
      newAppointment
    ];

  }

  cancelAppointment(id: number) {

    this.appointments = this.appointments.map(item => {

      if (item.id === id) {

        return {
          ...item,
          status: 'Cancelled'
        };

      }

      return item;

    });

  }

  clearForm() {

    this.appointmentForm.resetAppointmentForm();

  }

  focusPatientName() {

    this.appointmentForm.focusPatientName();

  }
}
