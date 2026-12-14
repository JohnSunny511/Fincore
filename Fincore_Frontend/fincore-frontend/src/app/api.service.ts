import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const apiUrl = 'http://localhost:5298';

// Customer Registration Request
export interface CustomerRegister {
  customer_name: string;
  age: number;
  email: string;
  phone: string;
  address: string;
  username: string;
  password: string;
}

// Admin Registration Request
export interface AdminRegister {
  admin_name: string;
  admin_email: string;
  username: string;
  password: string;
}

// Login Request
export interface Login {
  username: string;
  password: string;
}

// Registration Responses
export interface CustomerRegisterResponse {
  message: string;
  customer_id: number;
}

export interface AdminRegisterResponse {
  message: string;
  admin_id: number;
}

// Login Response
export interface TokenResponse {
  token: string;
  login_id: number;
  reg_id: number;
  role: string;
}

// Customer Profile & List Item
export interface Customer {
  customer_id: number;
  customer_name: string;
  age: number;
  email: string;
  phone: string;
  address: string;
}

// Account DTOs & Models
export interface AccountCreate {
  customer_id?: number;
  account_type: string;
}

export interface AccountCreateResponse {
  message: string;
  account_id: number;
}

export interface Account {
  account_id: number;
  customer_id: number;
  account_number: number;
  account_type: string;
  balance: number;
  account_status: string;
  created_date: string;
}

export interface AccountBalanceResponse {
  account_id: number;
  balance: number;
}

export interface AccountStatusUpdate {
  account_status: string;
}

// Transaction DTOs & Models
export interface DepositRequest {
  account_id: number;
  amount: number;
  description: string;
}

export interface WithdrawalRequest {
  account_id: number;
  amount: number;
  description: string;
}

export interface TransferRequest {
  from_account_id: number;
  to_account_id: number;
  amount: number;
  description: string;
}

export interface TransactionActionResponse {
  message: string;
  transaction_id: number;
}

export interface Transaction {
  transaction_id: number;
  from_account_id: number | null;
  to_account_id: number | null;
  transaction_type: string;
  amount: number;
  transaction_status: string;
  description: string;
  transaction_date: string;
}

// Ledger Model
export interface LedgerEntry {
  ledger_id: number;
  transaction_id: number;
  account_id: number;
  entry_type: string;
  amount: number;
  created_date: string;
}

// Admin Dashboard Statistics
export interface AdminDashboardStats {
  total_customers: number;
  total_accounts: number;
  active_accounts: number;
  blocked_accounts: number;
  total_deposits: number;
  total_withdrawals: number;
  total_transfers: number;
}

// Generic API Message Response
export interface ApiMessageResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // Customer Registration
  registerCustomer(data: CustomerRegister): Observable<CustomerRegisterResponse> {
    return this.http.post<CustomerRegisterResponse>(
      `${apiUrl}/Auth/customerregister`, data
    );
  }

  // Admin Registration
  registerAdmin(data: AdminRegister): Observable<AdminRegisterResponse> {
    return this.http.post<AdminRegisterResponse>(
      `${apiUrl}/Auth/adminregister`, data
    );
  }

  // Login
  login(data: Login): Observable<TokenResponse> {
    return this.http.post<TokenResponse>(
      `${apiUrl}/Auth/login`, data
    );
  }

  // Get Customer Profile
  getCustomer(id: number): Observable<Customer> {
    return this.http.get<Customer>(
      `${apiUrl}/customer/getcustomer/${id}`,
      { headers: this.getAuthHeaders() }
    );
  }
}
