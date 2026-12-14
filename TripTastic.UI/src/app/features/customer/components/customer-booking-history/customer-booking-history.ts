
import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  CustomerBookingHistoryApi,
  CustomerBookingHistoryModel
} from '../../services/customer-booking-history.Service';

@Component({
  selector: 'app-customer-booking-history',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './customer-booking-history.html',
  styleUrl: './customer-booking-history.scss'
})
export class CustomerBookingHistory implements OnInit {

  private bookingApi = inject(CustomerBookingHistoryApi);
  private router = inject(Router);
  

  bookings = signal<CustomerBookingHistoryModel[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');

  ngOnInit(): void {
    const customerData = sessionStorage.getItem('customer');

    if (!customerData) {
      this.router.navigate(['/customer/login']);
      return;
    }

    try {
      const customer = JSON.parse(customerData);

      if (!customer.userId) {
        this.errorMessage.set('Customer information not found.');
        return;
      }

      this.loadBookings(customer.userId);

    } catch {
      sessionStorage.removeItem('customer');
      this.router.navigate(['/customer/login']);
    }
  }

  loadBookings(userId: number): void {

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.bookingApi.getBookingHistory(userId).subscribe({

      next: (response) => {
        this.bookings.set(response);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Booking history error:', error);
        this.errorMessage.set('Unable to load booking history.');
        this.isLoading.set(false);
      }

    });
  }

  logout(): void {
    sessionStorage.removeItem('customer');
    this.router.navigate(['/customer/login']);
  }
}
