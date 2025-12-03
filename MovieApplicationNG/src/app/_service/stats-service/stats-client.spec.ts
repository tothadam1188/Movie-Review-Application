import { TestBed } from '@angular/core/testing';

import { StatsClient } from './stats-client';

describe('StatsClient', () => {
  let service: StatsClient;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatsClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
