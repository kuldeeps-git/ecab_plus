/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { DriverlistService } from './driverlist.service';

describe('Service: Driverlist', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DriverlistService]
    });
  });

  it('should ...', inject([DriverlistService], (service: DriverlistService) => {
    expect(service).toBeTruthy();
  }));
});
