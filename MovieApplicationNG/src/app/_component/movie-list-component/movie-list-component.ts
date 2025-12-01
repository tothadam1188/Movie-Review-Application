import { Component, OnInit } from '@angular/core';
import { MovieClient } from '../../_service/movie-client/movie-client';
import { Movie } from '../../_model/movie';
import {NgClass, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FavouritesService } from '../../_service/favourites-client/favourites-client';
import { AuthService } from '../../_service/auth/auth';
import { ActivatedRoute, Router } from '@angular/router';
import {WatchedService} from '../../_service/watched-service/watched-service';

@Component({
  selector: 'app-movie-list-component',
  imports: [NgClass, FormsModule, NgIf],
  templateUrl: './movie-list-component.html',
  styleUrl: './movie-list-component.scss'
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  searchTitle = '';
  selectedGenre = '';
  selectedYear = '';
  sortBy = '';
  sortOrder = 'asc';
  currentYear = new Date().getFullYear();
  IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

  genres = [
    'FANTASY','SCIFI','MYSTERY','ROMANCE','HORROR',
    'THRILLER','HUMOR','ACTION','HISTORICAL'
  ];

  showAdd = false;
  idTaken = false;

  newMovie: Movie = {
    id: 0,
    title: '',
    overview: '',
    releaseDate: '',
    posterPath: '',
    genre: 'ACTION',
    created: '',
    updated: ''
  };

  constructor(
    private client: MovieClient,
    private favouritesService: FavouritesService,
    private watchedService: WatchedService,
    protected auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchTitle = params['title'] || '';
      this.selectedGenre = params['genre'] || '';
      this.selectedYear = params['year'] || '';
      this.sortBy = params['sortBy'] || '';
      this.sortOrder = params['sortOrder'] || 'asc';
    });

    this.client.getAll().subscribe(m => this.movies = m);
  }

  filteredMovies() {
    let result = this.movies.filter(movie => {
      const matchesTitle =
        movie.title.toLowerCase().includes(this.searchTitle.toLowerCase());

      const matchesGenre =
        !this.selectedGenre || movie.genre === this.selectedGenre;

      const releaseYear = new Date(movie.releaseDate).getFullYear();
      const matchesYear =
        !this.selectedYear ||
        releaseYear.toString() === this.selectedYear.toString();

      return matchesTitle && matchesGenre && matchesYear;
    });

    if (this.sortBy) {
      result = result.sort((a, b) => {
        const key = this.sortBy as keyof Movie;
        let valA = a[key];
        let valB = b[key];

        if (key === 'releaseDate') {
          const dA = new Date(valA as string).getTime();
          const dB = new Date(valB as string).getTime();
          return this.sortOrder === 'asc' ? dA - dB : dB - dA;
        }

        const sA = String(valA).toLowerCase();
        const sB = String(valB).toLowerCase();
        return this.sortOrder === 'asc' ? sA.localeCompare(sB) : sB.localeCompare(sA);
      });
    }

    return result;
  }

  updateUrl() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        title: this.searchTitle || null,
        genre: this.selectedGenre || null,
        year: this.selectedYear || null,
        sortBy: this.sortBy || null,
        sortOrder: this.sortOrder || null
      },
      queryParamsHandling: 'merge'
    });
  }

  resetFilters() {
    this.searchTitle = '';
    this.selectedGenre = '';
    this.selectedYear = '';
    this.sortBy = '';
    this.sortOrder = 'asc';
    this.router.navigate([], { relativeTo: this.route, queryParams: {}, replaceUrl: true });
  }

  openMovie(id: number) {
    this.router.navigate(['/movie', id]);
  }

  handleFavouriteClick(movie: Movie, event: MouseEvent) {
    event.stopPropagation();
    if (!this.auth.isLoggedIn()) return alert("You must be logged in.");

    const username = this.auth.getUsername();
    this.favouritesService.toggleFavourite(username, movie.id).subscribe(() => {
      this.favouritesService.refreshLocalFavourites();
    });
  }

  handleWatchClick(movie: Movie, event: MouseEvent) {
    event.stopPropagation();
    if (!this.auth.isLoggedIn()) return alert("You must be logged in.");

    const username = this.auth.getUsername();
    this.watchedService.toggleWatched(username, movie.id)
      .subscribe(() => {
        this.watchedService.refreshLocalWatched();
      });
  }

  isWatched(id: number) {
    return this.watchedService.isWatched(id);
  }

  isFavourite(id: number) {
    return this.favouritesService.isFavourite(id);
  }

  checkId() {
    this.idTaken = this.movies.some(m => m.id === this.newMovie.id);
  }

  saveNew() {
    if (this.idTaken) return;
    this.client.createOneWithId(this.newMovie).subscribe(() => {
      this.showAdd = false;
      this.newMovie = {
        id: 0, title: '', overview: '', releaseDate: '',
        posterPath: '', genre: 'ACTION', created: '', updated: ''
      };
      this.client.getAll().subscribe(m => this.movies = m);
    });
  }
}
