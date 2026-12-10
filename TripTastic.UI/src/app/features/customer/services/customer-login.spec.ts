import { TestBed } from '@angular/core/testing';

import { CustomerLogin } from './customer-login';

describe('CustomerLogin', () => {
  let service: CustomerLogin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerLogin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
