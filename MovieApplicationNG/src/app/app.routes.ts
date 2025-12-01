import { Routes } from '@angular/router';
import { MovieListComponent } from './_component/movie-list-component/movie-list-component';
import { FavouritesListComponent } from './_component/favourites-list-component/favourites-list-component';
import {MovieDetailsComponent} from './_component/movie-details-component/movie-details-component';
import {ActorListComponent} from './_component/actor-list-component/actor-list-component';

export const routes: Routes = [
  {
    path: 'movie',
    children: [
      { path: '', component: MovieListComponent },
      { path: ':id', component: MovieDetailsComponent }
    ]
  },

  {
    path: 'actor',
    loadComponent: () =>
      import('./_component/actor-list-component/actor-list-component')
        .then(m => m.ActorListComponent)
  },

  { path: 'favourites', component: FavouritesListComponent },

  { path: '', redirectTo: 'movie', pathMatch: 'full' },

  { path: '**', redirectTo: 'movie', pathMatch: 'full' }
];

