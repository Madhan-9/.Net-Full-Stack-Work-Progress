
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  hospitalName = 'City Care Hospital';

  description =
    'We provide quality healthcare with experienced doctors, modern facilities and compassionate patient care.';

  hospitalImage =
    'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200';

  constructor(private router: Router) {}

  bookAppointment() {
    this.router.navigate(['/appointments']);
  }
}
