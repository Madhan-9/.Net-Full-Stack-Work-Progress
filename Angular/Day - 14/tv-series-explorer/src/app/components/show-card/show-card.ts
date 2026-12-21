import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Show } from '../../models/show';

import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [
  
  RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './show-card.html',
  styleUrl: './show-card.css'
})
export class ShowCardComponent {

  @Input({ required: true }) show!: Show;

  get runtime(): number | null {
    return this.show.runtime ?? this.show.averageRuntime;
  }

}
