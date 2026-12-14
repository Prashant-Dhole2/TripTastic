
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CustomerBookingHistoryModel {
  bookingId: number;
  driverId: number;
  vehicleId: number;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  numberOfPassengers: number;
  status: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerBookingHistoryApi {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7028/api/Booking';

  getBookingHistory(userId: number):
    Observable<CustomerBookingHistoryModel[]> {

    return this.http.get<CustomerBookingHistoryModel[]>(
      `${this.apiUrl}/customer/user/${userId}/history`
    );
  }
}
