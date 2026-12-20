
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../movie-model';
import { MovieHighlightDirective } from '../directives/movie-highlight';
import { TrendingMovieDirective } from '../directives/trending-movie';
import { DiscountPricePipe } from '../pipes/discount-price-pipe';

@Component({
  selector: 'app-movie-card',
  imports: [
    CommonModule,
    MovieHighlightDirective,
    TrendingMovieDirective,
    DiscountPricePipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCardComponent {

  @Input() movie!: Movie;

  @Output() book = new EventEmitter<number>();

  bookTicket() {
    this.book.emit(this.movie.id);
  }

  get statusClass(): string {

    if (this.movie.status === 'Now Showing') {
      return 'bg-success';
    }

    if (this.movie.status === 'Coming Soon') {
      return 'bg-warning text-dark';
    }

    return 'bg-danger';

  }

  get ratingColor(): string {

    if (this.movie.rating >= 8) {
      return 'green';
    }

    if (this.movie.rating >= 5) {
      return 'orange';
    }

    return 'red';

  }

  get priceColor(): string {

    return this.movie.discount > 0 ? 'green' : 'black';

  }

}
