
import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface CustomerSession {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './customer-dashboard.html',
  styleUrl: './customer-dashboard.scss'
})
export class CustomerDashboard implements OnInit {

  customer = signal<CustomerSession | null>(null);

  constructor(private router: Router) {}

  ngOnInit(): void {
    const customerData = sessionStorage.getItem('customer');

    if (!customerData) {
      this.router.navigate(['/customer/login']);
      return;
    }

    try {
      this.customer.set(JSON.parse(customerData));
    } catch {
      sessionStorage.removeItem('customer');
      this.router.navigate(['/customer/login']);
    }
  }

  logout(): void {
    sessionStorage.removeItem('customer');
    this.router.navigate(['/customer/login']);
  }
}
