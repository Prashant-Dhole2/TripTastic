
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CustomerProfileService,
  CustomerProfile
} from '../../services/customer-profile.service';

@Component({
  selector: 'app-customer-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './customer-profile.html',
  styleUrl: './customer-profile.scss'
})
export class CustomerProfileComponent implements OnInit {

  private profileService = inject(CustomerProfileService);

  profile = signal<CustomerProfile | null>(null);
  errorMessage = signal('');
  successMessage = signal('');
  isLoading = signal(false);

  ngOnInit(): void {
    const customerData = sessionStorage.getItem('customer');

    if (!customerData) {
      this.errorMessage.set('Please login first.');
      return;
    }

    const customer = JSON.parse(customerData);
    this.loadProfile(customer.userId);
  }

  loadProfile(userId: number): void {
    this.isLoading.set(true);

    this.profileService.getProfile(userId).subscribe({
      next: (response) => {
        this.profile.set(response);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load customer profile.');
        this.isLoading.set(false);
      }
    });
  }

  updateProfile(): void {
    const currentProfile = this.profile();

    if (!currentProfile) return;

    this.errorMessage.set('');
    this.successMessage.set('');
    this.isLoading.set(true);

    const request = {
      firstName: currentProfile.firstName,
      lastName: currentProfile.lastName,
      phoneNumber: currentProfile.phoneNumber,
      dateOfBirth: currentProfile.dateOfBirth || null,
      gender: currentProfile.gender
    };

    this.profileService.updateProfile(
      currentProfile.userId,
      request
    ).subscribe({
      next: () => {
        this.successMessage.set('Profile updated successfully.');
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to update profile.');
        this.isLoading.set(false);
      }
    });
  }
}
