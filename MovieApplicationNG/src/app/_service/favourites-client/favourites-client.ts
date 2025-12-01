import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Movie } from '../../_model/movie';

@Injectable({
  providedIn: 'root'
})
export class FavouritesService {

  private baseUrl = 'http://localhost:8080/api/user';
  private storageKey = 'favouriteMovies';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  getLocalFavourites(): Movie[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveLocalFavourites(list: Movie[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
    this.favouriteCountSubject.next(list.length);
  }

  private favouriteCountSubject =
    new BehaviorSubject<number>(this.getLocalFavourites().length);

  favouriteCount$ = this.favouriteCountSubject.asObservable();

  isFavouriteLocal(id: number): boolean {
    return this.getLocalFavourites().some(m => m.id === id);
  }

  getFavourites(username: string) {
    return this.http
      .get<Movie[]>(`${this.baseUrl}/${username}/favourites`, {
        headers: this.headers()
      })
      .pipe(
        tap(list => {
          this.saveLocalFavourites(list);
        })
      );
  }

  toggleFavourite(username: string, movieId: number) {
    return this.http
      .post<void>(`${this.baseUrl}/${username}/favourites/${movieId}`, {}, {
        headers: this.headers()
      })
      .pipe(
        tap(() => {
          const list = this.getLocalFavourites();
          const exists = list.some(m => m.id === movieId);

          if (exists) {
            this.saveLocalFavourites(list.filter(m => m.id !== movieId));
          } else {
            this.getFavourites(username).subscribe();
          }
        })
      );
  }

  removeFavourite(username: string, movieId: number) {
    return this.http
      .delete<void>(`${this.baseUrl}/${username}/favourites/${movieId}`, {
        headers: this.headers()
      })
      .pipe(
        tap(() => {
          const updated = this.getLocalFavourites()
            .filter(m => m.id !== movieId);
          this.saveLocalFavourites(updated);
        })
      );
  }

  isFavourite(movieId: number): boolean {
    if (!localStorage.getItem('token')) return false;
    return this.isFavouriteLocal(movieId);
  }

  refreshLocalFavourites(): void {
    const username = this.getCurrentUsername();
    if (!username) {
      this.favouriteCountSubject.next(0);
      return;
    }

    this.getFavourites(username).subscribe();
  }

  private getCurrentUsername(): string {
    const token = localStorage.getItem('token');
    if (!token) return "";
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload?.sub || "";
  }

  resetFavourites() {
    localStorage.removeItem(this.storageKey);
    this.favouriteCountSubject.next(0);
  }
}
