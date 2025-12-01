import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Actor } from '../../_model/actor';

@Injectable({ providedIn: 'root' })
export class ActorClient {

  private baseUrl = 'http://localhost:8080/api/actor';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  getAll(): Observable<Actor[]> {
    return this.http.get<Actor[]>(this.baseUrl);
  }

  create(actor: { id: number; name: string; birthday: Date | null }): Observable<Actor> {
    return this.http.post<Actor>(this.baseUrl, actor, {
      headers: this.headers()
    });
  }

  update(actor: Actor): Observable<Actor> {
    return this.http.put<Actor>(this.baseUrl, actor, {
      headers: this.headers()
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      headers: this.headers()
    });
  }
}
