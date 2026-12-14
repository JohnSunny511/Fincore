import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService, CustomerRegister } from '../api.service';

@Component({
  selector: 'app-customer-register',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer-register.component.html',
  styleUrl: './customer-register.component.css'
})
export class CustomerRegisterComponent implements OnInit {
  customerData: CustomerRegister = {
    customer_name: '',
    age: 18,
    email: '',
    phone: '',
    address: '',
    username: '',
    password: ''
  };

  successMessage: string = '';
  errorMessage: string = '';
  isSubmitting: boolean = false;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {}

  onRegister(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (form.invalid) {
      this.errorMessage = 'Please fill in all required fields correctly.';
      return;
    }

    this.isSubmitting = true;

    this.api.registerCustomer(this.customerData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.successMessage = `${response.message} (Customer ID: ${response.customer_id}). You can now log in.`;
        form.resetForm({
          customer_name: '',
          age: 18,
          email: '',
          phone: '',
          address: '',
          username: '',
          password: ''
        });
      },
      error: (error) => {
        this.isSubmitting = false;
        if (typeof error.error === 'string') {
          this.errorMessage = error.error;
        } else {
          this.errorMessage = error.error?.message || 'Customer registration failed. Please check your details and try again.';
        }
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
