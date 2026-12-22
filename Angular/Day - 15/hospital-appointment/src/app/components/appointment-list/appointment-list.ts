
import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Appointment } from '../../models/appointment';

import {
  AppointmentCardComponent
} from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [FormsModule, AppointmentCardComponent],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentListComponent {

  @Input()
  appointments: Appointment[] = [];

  @Output()
  appointmentCancelled = new EventEmitter<number>();

  searchText = '';

  selectedDepartment = '';

  get departments(): string[] {

    return [
      ...new Set(
        this.appointments.map(item => item.department)
      )
    ];

  }

  get filteredAppointments(): Appointment[] {

    return this.appointments.filter(item => {

      const nameMatch =
        item.patientName
          .toLowerCase()
          .includes(this.searchText.toLowerCase().trim());

      const departmentMatch =
        this.selectedDepartment === '' ||
        item.department === this.selectedDepartment;

      return nameMatch && departmentMatch;

    });

  }

  onCancel(id: number) {

    this.appointmentCancelled.emit(id);

  }
}
