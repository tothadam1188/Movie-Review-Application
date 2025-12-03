import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TmdbClient {

  private baseUrl = 'http://localhost:8080/api/tmdb/sync';

  constructor(private http: HttpClient) { }

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  sync(): Observable<void> {
    return this.http.post<void>(this.baseUrl, {headers: this.headers()});
  }
}
