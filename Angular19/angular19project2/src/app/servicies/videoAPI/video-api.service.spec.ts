import { TestBed } from '@angular/core/testing';

import { VideoAPIService } from './video-api.service';

describe('VideoAPIService', () => {
  let service: VideoAPIService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VideoAPIService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
