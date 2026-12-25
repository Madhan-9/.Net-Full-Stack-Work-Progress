import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  title = 'Online Job Application Portal';

  description =
    'Apply for your dream job by submitting your personal, educational and professional information.';

}
