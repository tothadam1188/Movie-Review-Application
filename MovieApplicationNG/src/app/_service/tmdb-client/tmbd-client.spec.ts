import { TestBed } from '@angular/core/testing';

import { TmbdClient } from './tmbd-client';

describe('TmbdClient', () => {
  let service: TmbdClient;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TmbdClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
