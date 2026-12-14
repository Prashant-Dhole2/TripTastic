import { TestBed } from '@angular/core/testing';

import { CustomerBookingHistoryApi } from './customer-booking-history.Service';

describe('CustomerBookingHistory', () => {
  let service: CustomerBookingHistoryApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerBookingHistoryApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
