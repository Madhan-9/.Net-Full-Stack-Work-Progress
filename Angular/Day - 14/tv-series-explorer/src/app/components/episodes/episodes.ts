import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { Episode } from '../../models/episode';
import { ShowService } from '../../services/show';

import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class EpisodesComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  episodes: Episode[] = [];

  selectedSeason = '';

  loading = false;
  errorMessage = '';

  showId = 0;

  ngOnInit(): void {

    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadEpisodes();

  }

  loadEpisodes(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getEpisodesByShowId(this.showId)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({

        next: (data) => {
          this.episodes = data;
        },

        error: (error) => {
          console.error('Episodes error:', error);
          this.errorMessage =
            'Unable to load episodes. Please try again.';
        }

      });

  }

  get seasons(): number[] {
    return [...new Set(
      this.episodes.map(episode => episode.season)
    )].sort((a, b) => a - b);
  }

  get filteredEpisodes(): Episode[] {

    if (!this.selectedSeason) {
      return this.episodes;
    }

    return this.episodes.filter(
      episode => episode.season === Number(this.selectedSeason)
    );

  }

}
