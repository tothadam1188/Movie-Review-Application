import { Component, OnInit } from '@angular/core';
import { DatePipe, NgClass, NgForOf, NgIf } from '@angular/common';
import { Movie } from '../../_model/movie';
import { FavouritesService } from '../../_service/favourites-client/favourites-client';
import { AuthService } from '../../_service/auth/auth';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-favourites-list-component',
  standalone: true,
  imports: [NgClass, DatePipe, NgForOf, NgIf, RouterLink, RouterLinkActive],
  templateUrl: './favourites-list-component.html',
  styleUrl: './favourites-list-component.scss'
})
export class FavouritesListComponent implements OnInit {

  favourites: Movie[] = [];

  constructor(
    private favouritesService: FavouritesService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    const username = this.auth.getUsername();

    if (!username) return;

    this.favouritesService.getFavourites(username).subscribe((f: Movie[]) => {
      this.favourites = f;
    });
  }

  remove(id: number) {
    const username = this.auth.getUsername();
    if (!username) return;

    this.favouritesService.removeFavourite(username, id).subscribe({
      next: () => {
        this.favourites = this.favourites.filter(m => m.id !== id);
      }
    });
  }

  getGenreClass(genre: string): string {
    switch (genre.toUpperCase()) {
      case 'FANTASY': return 'genre-fantasy';
      case 'SCIFI': return 'genre-scifi';
      case 'MYSTERY': return 'genre-mystery';
      case 'ROMANCE': return 'genre-romance';
      case 'HORROR': return 'genre-horror';
      case 'THRILLER': return 'genre-thriller';
      case 'HUMOR': return 'genre-humor';
      case 'ACTION': return 'genre-action';
      case 'HISTORICAL': return 'genre-historical';
      default: return 'genre-default';
    }
  }
}
