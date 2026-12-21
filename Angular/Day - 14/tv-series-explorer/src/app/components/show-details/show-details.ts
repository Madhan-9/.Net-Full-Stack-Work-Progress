import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetailsComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;

  loading = false;
  errorMessage = '';

  get runtime(): number | null {
    return this.show?.runtime ?? this.show?.averageRuntime ?? null;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadShow(id);
  }

  loadShow(id: number): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getShowById(id)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({

        next: (data) => {
          this.show = data;
        },

        error: (error) => {
          console.error('Show details error:', error);
          this.errorMessage =
            'Unable to load show details. Please try again.';
        }

      });

  }

}
