import { TestBed } from '@angular/core/testing';

import { ActorClient } from './actor-client';

describe('ActorClient', () => {
  let service: ActorClient;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActorClient);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
