import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Movie } from '../../_model/movie';

@Injectable({
  providedIn: 'root'
})
export class WatchedService {

  private baseUrl = 'http://localhost:8080/api/user';
  private storageKey = 'watchedMovies';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  getLocalWatched(): Movie[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveLocalWatched(list: Movie[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  isWatchedLocal(id: number): boolean {
    return this.getLocalWatched().some(m => m.id === id);
  }

  getWatched(username: string) {
    return this.http
      .get<Movie[]>(`${this.baseUrl}/${username}/watched`, {
        headers: this.headers()
      })
      .pipe(
        tap(list => this.saveLocalWatched(list))
      );
  }

  toggleWatched(username: string, movieId: number) {
    return this.http
      .post<void>(`${this.baseUrl}/${username}/watched/${movieId}`, {}, {
        headers: this.headers()
      })
      .pipe(
        tap(() => {
          const list = this.getLocalWatched();
          const exists = list.some(m => m.id === movieId);

          if (exists) {
            this.saveLocalWatched(list.filter(m => m.id !== movieId));
          } else {
            this.getWatched(username).subscribe();
          }
        })
      );
  }

  isWatched(movieId: number): boolean {
    if (!localStorage.getItem('token')) return false;
    return this.isWatchedLocal(movieId);
  }

  refreshLocalWatched(): void {
    const username = this.getCurrentUsername();
    if (!username) return;
    this.getWatched(username).subscribe();
  }

  private getCurrentUsername(): string {
    const token = localStorage.getItem('token');
    if (!token) return "";
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload?.sub || "";
  }
  resetWatched() {
    localStorage.removeItem(this.storageKey);
  }
}
