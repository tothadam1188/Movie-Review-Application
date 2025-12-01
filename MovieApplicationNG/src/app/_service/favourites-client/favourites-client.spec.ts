import { TestBed } from '@angular/core/testing';

import { FavouritesClient } from './favourites-client';

describe('FavouritesClient', () => {
  let service: FavouritesClient;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavouritesClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
