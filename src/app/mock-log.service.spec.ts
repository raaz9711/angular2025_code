import { TestBed } from '@angular/core/testing';

import { MockLogService } from './mock-log.service';

describe('MockLogService', () => {
  let service: MockLogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockLogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
