import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Show } from '../models/show';
import { Episode } from '../models/episode';

interface ShowSearchResult {
  score: number;
  show: Show;
}

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private http = inject(HttpClient);

  private baseUrl = 'https://api.tvmaze.com';

  // Get all TV shows
  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(
      `${this.baseUrl}/shows?page=0`
    );
  }

  // Get individual show details
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(
      `${this.baseUrl}/shows/${id}`
    );
  }

  // Search TV shows by name
  searchShows(name: string): Observable<Show[]> {
    return this.http
      .get<ShowSearchResult[]>(
        `${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`
      )
      .pipe(
        map(response => response.map(item => item.show))
      );
  }

  // Get episodes of a selected show
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(
      `${this.baseUrl}/shows/${id}/episodes`
    );
  }
}
