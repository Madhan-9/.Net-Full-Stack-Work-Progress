
import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import { AppointmentFormData } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentFormComponent {

  @Output() appointmentBooked =
    new EventEmitter<AppointmentFormData>();

  @ViewChild('appointmentNgForm')
  appointmentNgForm!: NgForm;

  @ViewChild('patientNameInput')
  patientNameInput!: ElementRef<HTMLInputElement>;

  minDate = this.getTodayDate();

  patient = {
    patientName: '',
    email: '',
    phone: '',
    age: null as number | null,
    gender: '',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    terms: false
  };

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': [
      'Dr. Ravi Kumar',
      'Dr. Priya Sharma'
    ],

    'Cardiology': [
      'Dr. Arjun Reddy',
      'Dr. Meera Rao'
    ],

    'Dermatology': [
      'Dr. Sneha',
      'Dr. Kiran'
    ],

    'Orthopedics': [
      'Dr. Suresh',
      'Dr. Anil'
    ],

    'Neurology': [
      'Dr. Vikram',
      'Dr. Nisha'
    ]
  };

  timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM'
  ];

  get availableDoctors(): string[] {
    return this.doctors[this.patient.department] || [];
  }

  getTodayDate(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  onDepartmentChange() {
    this.patient.doctorName = '';
  }

  submitAppointment(form: NgForm) {

    if (form.invalid || !this.patient.terms) {
      form.control.markAllAsTouched();
      return;
    }

    if (
      !this.patient.appointmentDate ||
      this.patient.appointmentDate < this.minDate
    ) {
      return;
    }

    const appointment: AppointmentFormData = {
      patientName: this.patient.patientName,
      email: this.patient.email,
      phone: this.patient.phone,
      age: Number(this.patient.age),
      gender: this.patient.gender,
      department: this.patient.department,
      doctorName: this.patient.doctorName,
      appointmentDate: this.patient.appointmentDate,
      appointmentTime: this.patient.appointmentTime,
      reason: this.patient.reason
    };

    this.appointmentBooked.emit(appointment);

    this.resetAppointmentForm();
  }

  resetAppointmentForm() {

    this.patient = {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      terms: false
    };

    if (this.appointmentNgForm) {
      this.appointmentNgForm.resetForm();
    }
  }

  focusPatientName() {
    this.patientNameInput.nativeElement.focus();
  }
}
