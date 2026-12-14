import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ApiService, Customer } from '../api.service';

@Component({
  selector: 'app-customer-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-dashboard.component.html',
  styleUrl: './customer-dashboard.component.css'
})
export class CustomerDashboardComponent implements OnInit {
  customerData: Customer = {
    customer_id: 0,
    customer_name: '',
    age: 0,
    email: '',
    phone: '',
    address: ''
  };

  errorMessage: string = '';
  regId: string = '';
  role: string = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.regId = localStorage.getItem('reg_id') || '';
    this.role = localStorage.getItem('role') || '';

    if (this.regId) {
      this.api.getCustomer(Number(this.regId)).subscribe({
        next: (data) => {
          this.customerData = data;
        },
        error: (err) => {
          console.error('Error loading customer profile:', err);
          if (typeof err.error === 'string') {
            this.errorMessage = err.error;
          } else {
            this.errorMessage = err.error?.message || 'Unable to load customer profile. Please login again.';
          }
        }
      });
    } else {
      this.errorMessage = 'No customer session found. Please login first.';
    }
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
