import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../movie-model';
import { MovieCardComponent} from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class MoviesComponent {

  languageFilter = 'All';
  statusFilter = 'All';
  movies: Movie[] = [
    {
      id: 1,
      name: 'Pushpa 2',
      poster: 'https://placehold.co/400x550?text=Pushpa+2',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'Pushpa continues his journey in the world of red sandalwood smuggling and faces new challenges and enemies.',
      releaseDate: '2024-12-05',
      duration: 200,
      ticketPrice: 250,
      discount: 0.10,
      rating: 8.5,
      availableSeats: 45,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM']
    },
    {
      id: 2,
      name: 'RRR',
      poster: 'https://placehold.co/400x550?text=RRR',
      language: 'Telugu',
      genre: 'Action',
      description: 'A fictional story about two legendary revolutionaries and their friendship during the British colonial era.',
      releaseDate: '2022-03-25',
      duration: 187,
      ticketPrice: 200,
      discount: 0.15,
      rating: 9.0,
      availableSeats: 0,
      totalSeats: 100,
      status: 'Housefull',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 3,
      name: 'Kalki 2898 AD',
      poster: 'https://placehold.co/400x550?text=Kalki',
      language: 'Telugu',
      genre: 'Sci-Fi',
      description: 'A futuristic science fiction story inspired by Indian mythology and the arrival of a legendary avatar.',
      releaseDate: '2024-06-27',
      duration: 181,
      ticketPrice: 300,
      discount: 0.20,
      rating: 8.2,
      availableSeats: 30,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '3:00 PM', '7:00 PM']
    },

    {
      id: 4,
      name: 'Devara',
      poster: 'https://placehold.co/400x550?text=Devara',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'A powerful story about courage, fear, family and a mysterious coastal village.',
      releaseDate: '2024-09-27',
      duration: 178,
      ticketPrice: 220,
      discount: 0.05,
      rating: 7.5,
      availableSeats: 60,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '1:00 PM', '5:00 PM']
    },

    {
      id: 5,
      name: 'Avengers Endgame',
      poster: 'https://placehold.co/400x550?text=Avengers',
      language: 'English',
      genre: 'Superhero',
      description: 'The Avengers assemble once again to reverse the destruction caused by Thanos and save the universe.',
      releaseDate: '2019-04-26',
      duration: 181,
      ticketPrice: 350,
      discount: 0.25,
      rating: 9.2,
      availableSeats: 20,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '2:00 PM', '8:00 PM']
    },

    {
      id: 6,
      name: 'Interstellar',
      poster: 'https://placehold.co/400x550?text=Interstellar',
      language: 'English',
      genre: 'Science Fiction',
      description: 'A group of astronauts travels through a wormhole to search for a new home for humanity.',
      releaseDate: '2026-12-25',
      duration: 169,
      ticketPrice: 280,
      discount: 0.10,
      rating: 8.7,
      availableSeats: 100,
      totalSeats: 100,
      status: 'Coming Soon',
      showTimings: ['11:00 AM', '4:00 PM', '8:00 PM']
    },

    {
      id: 7,
      name: 'Jawan',
      poster: 'https://placehold.co/400x550?text=Jawan',
      language: 'Hindi',
      genre: 'Action Thriller',
      description: 'A man takes on a mission to correct social injustices and fight against corruption.',
      releaseDate: '2023-09-07',
      duration: 169,
      ticketPrice: 180,
      discount: 0.05,
      rating: 7.8,
      availableSeats: 35,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '3:00 PM', '7:00 PM']
    },

    {
      id: 8,
      name: 'Leo',
      poster: 'https://placehold.co/400x550?text=Leo',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A quiet cafe owner gets caught in a dangerous situation when his mysterious past returns.',
      releaseDate: '2023-10-19',
      duration: 164,
      ticketPrice: 200,
      discount: 0,
      rating: 4.5,
      availableSeats: 0,
      totalSeats: 100,
      status: 'Housefull',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    }

  ];

  get languages(): string[] {
    return [...new Set(this.movies.map(movie => movie.language))];
  }

  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {
      const languageMatch =
        this.languageFilter === 'All' ||
        movie.language === this.languageFilter;
      const statusMatch =
        this.statusFilter === 'All' ||
        movie.status === this.statusFilter;
      return languageMatch && statusMatch;
    });
  }
  bookMovie(id: number) {
    const movie = this.movies.find(m => m.id === id);
    if (movie && movie.status === 'Now Showing' &&
        movie.availableSeats > 0) {
      movie.availableSeats--;
      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }
    }
  }
}
