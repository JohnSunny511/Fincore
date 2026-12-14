import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService, AdminRegister } from '../api.service';

@Component({
  selector: 'app-admin-register',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-register.component.html',
  styleUrl: './admin-register.component.css'
})
export class AdminRegisterComponent implements OnInit {
  adminData: AdminRegister = {
    admin_name: '',
    admin_email: '',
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

    this.api.registerAdmin(this.adminData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.successMessage = `${response.message} (Admin ID: ${response.admin_id}). You can now log in.`;
        form.resetForm({
          admin_name: '',
          admin_email: '',
          username: '',
          password: ''
        });
      },
      error: (error) => {
        this.isSubmitting = false;
        if (typeof error.error === 'string') {
          this.errorMessage = error.error;
        } else {
          this.errorMessage = error.error?.message || 'Admin registration failed. Please check your details and try again.';
        }
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
