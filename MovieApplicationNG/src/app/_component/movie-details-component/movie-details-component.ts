import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieClient } from '../../_service/movie-client/movie-client';
import { AuthService } from '../../_service/auth/auth';
import { Movie } from '../../_model/movie';
import { Actor } from '../../_model/actor';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-details-component.html',
  styleUrls: ['./movie-details-component.scss']
})
export class MovieDetailsComponent implements OnInit {

  movie!: Movie;
  movieBackup!: Movie;
  actors: Actor[] = [];

  loading = true;
  error = false;
  editMode = false;

  readonly IMAGE_BASE = 'http://image.tmdb.org/t/p/w342';

  genres: string[] = [
    'FANTASY','SCIFI','MYSTERY','ROMANCE','HORROR',
    'THRILLER','HUMOR','ACTION','HISTORICAL'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieClient: MovieClient,
    protected auth: AuthService
  ) {}

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    if (!idStr) {
      this.error = true;
      this.loading = false;
      return;
    }

    const idNum = Number(idStr);
    if (isNaN(idNum)) {
      this.error = true;
      this.loading = false;
      return;
    }

    this.loadMovie(idNum);
    this.loadActors(idNum);
  }

  private loadMovie(id: number) {
    this.movieClient.findOne(id).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.movieBackup = structuredClone(movie);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  private loadActors(id: number): void {
    this.movieClient.getActorsByMovie(id).subscribe({
      next: (a: Actor[]) => this.actors = a,
      error: () => {
      }
    });
  }

  canEdit(): boolean {
    return this.auth.isLoggedIn() && this.auth.isAdmin();
  }

  toggleEdit(): void {
    if (!this.editMode) {
      this.movieBackup = structuredClone(this.movie);
      this.editMode = true;
      return;
    }

    this.movieClient.update(this.movie.id, this.movie).subscribe({
      next: () => {
        this.editMode = false;
        this.loadMovie(this.movie.id);
      },
      error: () => alert('Failed to update movie.')
    });
  }

  cancelEdit(): void {
    this.movie = structuredClone(this.movieBackup);
    this.editMode = false;
  }

  deleteMovie(): void {
    if (!confirm(`Delete movie "${this.movie.title}"?`)) return;

    this.movieClient.delete(this.movie.id).subscribe({
      next: () => {
        alert('Movie deleted.');
        this.router.navigate(['/movie']);
      },
      error: () => alert('Delete failed.')
    });
  }
}
