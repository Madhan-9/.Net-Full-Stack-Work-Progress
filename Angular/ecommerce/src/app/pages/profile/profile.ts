import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet,Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  route = inject(Router);
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    this.route.navigate(["/login"])
  }
}
