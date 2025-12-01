import { TestBed } from '@angular/core/testing';

import { MovieClient } from './movie-client';

describe('MovieClient', () => {
  let service: MovieClient;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MovieClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
