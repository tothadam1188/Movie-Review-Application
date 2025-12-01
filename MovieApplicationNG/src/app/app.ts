import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FavouritesService } from './_service/favourites-client/favourites-client';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import {AuthService} from './_service/auth/auth';
import {WatchedService} from './_service/watched-service/watched-service';

declare var bootstrap: any;

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.html',
  imports: [
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf
  ],
  styleUrls: ['app.scss']
})
export class App implements OnInit, AfterViewInit {

  favouriteCount = 0;

  loggedIn = false;
  username = '';

  loginUsername = '';
  loginPassword = '';

  registerUsername = '';
  registerPassword = '';

  private loginModal: any;
  private registerModal: any;

  constructor(
    private favouritesService: FavouritesService,
    private watchedService: WatchedService,
    private http: HttpClient,
    private auth : AuthService
  ) {
    this.favouritesService.refreshLocalFavourites();
    this.watchedService.refreshLocalWatched()
  }

  ngOnInit() {
    this.favouritesService.favouriteCount$.subscribe(
      count => this.favouriteCount = count
    );
    this.restoreUser();
  }

  ngAfterViewInit() {
    this.loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    this.registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
  }

  restoreUser() {
    const token = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');

    if (token && storedUsername) {
      this.loggedIn = true;
      this.username = storedUsername;
    }
  }

  openLoginModal() {
    this.loginModal.show();
  }

  login() {
    this.http.post<any>('http://localhost:8080/api/auth/login', {
      username: this.loginUsername,
      password: this.loginPassword
    }).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);
        localStorage.setItem('role', response.role);

        this.loggedIn = true;
        this.username = this.loginUsername;
        this.favouritesService.refreshLocalFavourites();
        this.watchedService.refreshLocalWatched();

        this.loginModal.hide();
      },
      error: () => alert("Invalid username or password")
    });
  }

  register() {
    this.http.post<any>('http://localhost:8080/api/auth/register', {
      username: this.registerUsername,
      password: this.registerPassword
    }).subscribe({
      next: () => {
        alert("Registration successful!");
        this.registerModal.hide();
        this.loginModal.show();
      },
      error: () => alert("Registration failed")
    });
  }

  switchToRegister() {
    this.loginModal.hide();
    this.registerModal.show();
  }

  switchToLogin() {
    this.registerModal.hide();
    this.loginModal.show();
  }

  logout() {
    this.auth.logout();
  }
}
