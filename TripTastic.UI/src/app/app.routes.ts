
import { Routes } from '@angular/router';
import { CustomerRegister } from './features/customer/components/customer-register/customer-register';

export const routes: Routes = [
  {
    path: 'customer/register',
    component: CustomerRegister,
  },
  {
  path: 'customer/login',
 
  loadComponent: () =>
    import('./features/customer/components/customer-login/customer-login')
      .then(m => m.CustomerLoginComponent)
},
{
  path: 'customer/profile',
  loadComponent: () =>
    import('./features/customer/components/customer-profile/customer-profile')
      .then(m => m.CustomerProfileComponent)
},
{
  path: 'customer/dashboard',
  loadComponent: () =>
    import('./features/customer/components/customer-dashboard/customer-dashboard')
      .then(m => m.CustomerDashboard)
},{
  path: 'customer/bookings',
  loadComponent: () =>
    import('./features/customer/components/customer-booking-history/customer-booking-history')
      .then(m => m.CustomerBookingHistory)
}
];
