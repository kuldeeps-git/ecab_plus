/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { VehiclePricingService } from './vehiclePricing.service';

describe('Service: VehiclePricing', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [VehiclePricingService]
    });
  });

  it('should ...', inject([VehiclePricingService], (service: VehiclePricingService) => {
    expect(service).toBeTruthy();
  }));
});
