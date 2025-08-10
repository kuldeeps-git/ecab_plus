/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { VehicleTypeService } from './vehicleType.service';

describe('Service: VehicleType', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [VehicleTypeService]
    });
  });

  it('should ...', inject([VehicleTypeService], (service: VehicleTypeService) => {
    expect(service).toBeTruthy();
  }));
});
