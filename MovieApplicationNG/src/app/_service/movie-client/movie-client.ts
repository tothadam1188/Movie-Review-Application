import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../../_model/movie';
import { Actor } from '../../_model/actor';

@Injectable({
  providedIn: 'root'
})
export class MovieClient {

  private readonly baseUrl = 'http://localhost:8080/api/movie';

  constructor(private http: HttpClient) {}

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  getFavourites(username: string): Observable<Movie[]> {
    return this.http.get<Movie[]>(`http://localhost:8080/api/user/${username}/favourites`, {
      headers: this.authHeaders()
    });
  }

  removeFavourite(username: string, movieId: string) {
    return this.http.delete(
      `http://localhost:8080/api/user/${username}/favourites/${movieId}`,
      { headers: this.authHeaders() }
    );
  }

  getAll(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.baseUrl);
  }

  findOne(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.baseUrl}/${id}`);
  }

  createOneWithId(movie: Movie) {
    return this.http.post<Movie>(`${this.baseUrl}/create`, movie);
  }


  getActorsByMovie(id: number): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.baseUrl}/${id}/actors`);
  }

  search(filters: { id?: string; title?: string; genre?: string }): Observable<Movie[]> {
    let params = new HttpParams();

    if (filters.id) params = params.set('id', filters.id);
    if (filters.title) params = params.set('title', filters.title);
    if (filters.genre) params = params.set('genre', filters.genre);

    return this.http.get<Movie[]>(`${this.baseUrl}/search`, { params });
  }

  update(id: number, movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(`${this.baseUrl}/${id}`, movie, {
      headers: this.authHeaders()
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders()
    });
  }
}
