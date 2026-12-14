
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CustomerLoginService } from '../../services/customer-login.service';

@Component({
  selector: 'app-customer-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './customer-login.html',
  styleUrl: './customer-login.scss'
})
export class CustomerLoginComponent {

  private loginService = inject(CustomerLoginService);
  private router = inject(Router);

  email = '';
  password = '';

  errorMessage = signal('');
  isLoading = signal(false);

  onLogin(): void {

    this.errorMessage.set('');

    if (!this.email || !this.password) {
      this.errorMessage.set('Please enter email and password.');
      return;
    }

    this.isLoading.set(true);

    this.loginService.login({
      email: this.email,
      password: this.password
    }).subscribe({

      // Login successful
      next: (response) => {

        this.isLoading.set(false);

        // Store customer details temporarily
        sessionStorage.setItem(
          'customer',
          JSON.stringify(response)
        );

        console.log('Login successful:', response);

        // Navigate to Customer Profile
       this.router.navigate(['/customer/dashboard']);
      },

      // Login failed
      error: (error) => {

        this.isLoading.set(false);

        this.errorMessage.set(
          error.status === 401
            ? 'Invalid email or password.'
            : 'Something went wrong. Please try again.'
        );

      }

    });
  }
}
