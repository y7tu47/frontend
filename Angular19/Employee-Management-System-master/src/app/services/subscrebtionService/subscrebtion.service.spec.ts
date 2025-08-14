import { TestBed } from '@angular/core/testing';

import { SubscrebtionService } from './subscrebtion.service';

describe('SubscrebtionService', () => {
  let service: SubscrebtionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubscrebtionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
