
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CustomerProfile {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string | null;
  gender: string | null;
}

export interface UpdateCustomerProfile {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: string | null;
  gender: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerProfileService {

  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7221/api/Customer';

  getProfile(userId: number): Observable<CustomerProfile> {
    return this.http.get<CustomerProfile>(
      `${this.apiUrl}/profile/${userId}`
    );
  }

  updateProfile(
    userId: number,
    request: UpdateCustomerProfile
  ): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/profile/${userId}`,
      request,
      { responseType: 'text' }
    );
  }
}
