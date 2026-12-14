import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService, Login } from '../api.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  logData: Login = {
    username: '',
    password: ''
  };

  loginResponse: string = '';
  successMessage: string = '';
  isSubmitting: boolean = false;

  storedRole: string | null = null;
  storedLoginId: string | null = null;
  storedRegId: string | null = null;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.loadStoredSession();
  }

  loadStoredSession(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.storedRole = localStorage.getItem('role');
      this.storedLoginId = localStorage.getItem('login_id');
      this.storedRegId = localStorage.getItem('reg_id');
    } else {
      this.storedRole = null;
      this.storedLoginId = null;
      this.storedRegId = null;
    }
  }

  onLogin(form: NgForm): void {
    this.loginResponse = '';
    this.successMessage = '';

    if (form.invalid) {
      this.loginResponse = 'Please enter both username and password.';
      return;
    }

    this.isSubmitting = true;

    this.api.login(this.logData).subscribe({
      next: (response) => {
        this.isSubmitting = false;

        if (!response || !response.token || response.reg_id === 0) {
          this.loginResponse = 'Invalid username or password';
          return;
        }

        localStorage.setItem('token', response.token);
        localStorage.setItem('login_id', response.login_id.toString());
        localStorage.setItem('reg_id', response.reg_id.toString());
        localStorage.setItem('role', response.role);

        this.loadStoredSession();

        if (response.role === 'Customer') {
          const hasCustomerRoute = this.router.config.some((r) => r.path === 'customer-dashboard');
          if (hasCustomerRoute) {
            this.router.navigate(['/customer-dashboard']);
          } else {
            this.successMessage = `Login successful! Authenticated as Customer (Login ID: ${response.login_id}, Reg ID: ${response.reg_id}). Customer Dashboard will be available in Phase 13.`;
          }
        } else if (response.role === 'Admin') {
          const hasAdminRoute = this.router.config.some((r) => r.path === 'admin-dashboard');
          if (hasAdminRoute) {
            this.router.navigate(['/admin-dashboard']);
          } else {
            this.successMessage = `Login successful! Authenticated as Admin (Login ID: ${response.login_id}, Reg ID: ${response.reg_id}). Admin Dashboard will be available in Phase 17.`;
          }
        } else {
          this.loginResponse = 'Unsupported role returned from server.';
        }
      },
      error: (error) => {
        this.isSubmitting = false;
        if (typeof error.error === 'string') {
          this.loginResponse = error.error;
        } else {
          this.loginResponse = error.error?.message || 'Invalid username or password';
        }
      }
    });
  }

  clearSession(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('login_id');
    localStorage.removeItem('reg_id');
    localStorage.removeItem('role');
    this.successMessage = '';
    this.loginResponse = '';
    this.loadStoredSession();
  }
}
