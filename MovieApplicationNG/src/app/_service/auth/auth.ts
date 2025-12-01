import { Injectable } from '@angular/core';
import { FavouritesService } from '../favourites-client/favourites-client';
import {WatchedService} from '../watched-service/watched-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(
    private favouritesService: FavouritesService,
    private watchedService: WatchedService,
  ) {}

  private decode(): any | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const base64 = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  isAdmin(): boolean {
    const raw = localStorage.getItem('role');
    if (!raw) return false;

    const roles = raw
      .replace('[', '')
      .replace(']', '')
      .split(',')
      .map(r => r.trim());
    return roles.includes('ROLE_ADMIN');
  }

  getUsername(): string {
    const payload = this.decode();
    return payload?.sub || "";
  }

  logout() {
    localStorage.clear();
    this.favouritesService.resetFavourites();
    this.watchedService.resetWatched()
    window.location.reload();
  }
}
