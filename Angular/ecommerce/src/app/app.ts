import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Count } from './count/count';
// import { Login } from './pages/login/login';
// import { Register } from './pages/register/register';
// import { Dashboard } from './pages/dashboard/dashboard';
// import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
// import { About } from './pages/about/about';
// import { Cart } from './pages/cart/cart';
import { RouterLink } from '@angular/router';
import { Profile } from './pages/profile/profile';
// import { Register} from './register/register';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce');
}
