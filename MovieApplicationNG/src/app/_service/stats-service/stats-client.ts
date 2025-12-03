import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StatsService {
  constructor(private http: HttpClient) {}

  getFavouriteStats() {
    return this.http.get<any[]>('http://localhost:8080/api/favourites/stats');
  }
}
