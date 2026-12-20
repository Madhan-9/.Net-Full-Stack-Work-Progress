
import { Component } from '@angular/core';

import { Header } from './header/header';
import { MoviesComponent } from './movies/movies';
import { Footer} from './footer/footer';

import { Movie } from './movie-model';
@Component({
  selector: 'app-root',
  imports: [
  Header,
    MoviesComponent,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}
