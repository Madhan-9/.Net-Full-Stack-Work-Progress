import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { ShowCardComponent } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ShowCardComponent
  ],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class ShowsComponent implements OnInit {

  private showService = inject(ShowService);

  shows: Show[] = [];

  searchText = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows()
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({

        next: (data) => {
          this.shows = data;
        },

        error: (error) => {
          console.error('Error fetching shows:', error);
          this.errorMessage =
            'Unable to load TV shows. Please try again later.';
        }

      });
  }

  search(): void {

    const searchValue = this.searchText.trim();

    if (!searchValue) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(searchValue)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({

        next: (data) => {
          this.shows = data;
        },

        error: (error) => {
          console.error('Search error:', error);
          this.shows = [];
          this.errorMessage =
            'Unable to search shows. Please try again.';
        }

      });
  }

  get languages(): string[] {
    return [...new Set(
      this.shows
        .map(show => show.language)
        .filter((language): language is string => !!language)
    )].sort();
  }

  get genres(): string[] {
    return [...new Set(
      this.shows.flatMap(show => show.genres || [])
    )].sort();
  }

  get filteredShows(): Show[] {

    return this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres?.includes(this.selectedGenre);

      const rating = show.rating?.average;

      const ratingMatch =
        !this.selectedRating ||
        (
          this.selectedRating === 'rated' &&
          rating != null
        ) ||
        (
          this.selectedRating === 'not-rated' &&
          rating == null
        ) ||
        (
          this.selectedRating === 'excellent' &&
          rating != null &&
          rating >= 8
        ) ||
        (
          this.selectedRating === 'good' &&
          rating != null &&
          rating >= 6 &&
          rating < 8
        ) ||
        (
          this.selectedRating === 'average' &&
          rating != null &&
          rating < 6
        );

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch &&
        genreMatch &&
        ratingMatch &&
        statusMatch;

    });

  }

  clearFilters(): void {

    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';

  }

}
