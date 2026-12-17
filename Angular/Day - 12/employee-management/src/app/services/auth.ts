import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN',
      name: 'Admin'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      name: 'John Employee'
    }
  ];

  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      localStorage.setItem('user', JSON.stringify(user));

      return true;

    }

    return false;

  }

  getUser() {

    const user = localStorage.getItem('user');

    return user ? JSON.parse(user) : null;

  }

  getRole(): string | null {

    return this.getUser()?.role || null;

  }

  isLoggedIn(): boolean {

    return this.getUser() !== null;

  }

  logout(): void {

    localStorage.removeItem('user');

  }

}
