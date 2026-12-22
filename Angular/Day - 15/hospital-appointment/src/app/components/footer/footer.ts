
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {

  hospitalName = 'City Care Hospital';

  phone = '+91 98765 43210';

  email = 'citycarehospital@example.com';

  address = 'Hyderabad, Telangana, India';

  year = new Date().getFullYear();
}
