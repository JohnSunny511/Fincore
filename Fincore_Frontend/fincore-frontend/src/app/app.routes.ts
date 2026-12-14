import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { CustomerRegisterComponent } from './customer-register/customer-register.component';
import { AdminRegisterComponent } from './admin-register/admin-register.component';
import { CustomerDashboardComponent } from './customer-dashboard/customer-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'customer-register', component: CustomerRegisterComponent },
  { path: 'admin-register', component: AdminRegisterComponent },
  { path: 'customer-dashboard', component: CustomerDashboardComponent },
  { path: '**', redirectTo: 'login' }
];
