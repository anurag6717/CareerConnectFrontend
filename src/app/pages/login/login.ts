
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../core/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
 imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  onLogin(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.loading = true;

    this.auth.login({
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.error || !response.data) {
          this.errorMessage = 'Login failed. Please try again.';
          return;
        }

        const result = response.data;

        if (!result.accessToken || !result.refreshToken) {
          this.errorMessage = 'Login response did not contain tokens.';
          return;
        }

        // Store tokens for this browser session.
        sessionStorage.setItem('accessToken', result.accessToken);
        sessionStorage.setItem('refreshToken', result.refreshToken);
        sessionStorage.setItem('userEmail', result.email);
        sessionStorage.setItem('firstName', result.firstName);
        sessionStorage.setItem('lastName', result.lastName);
        sessionStorage.setItem('roles', JSON.stringify(result.role));

        this.successMessage =
          `Welcome, ${result.firstName || result.email}!`;

        console.log('Login successful.');
        console.log('User:', result.email);
        console.log('Roles:', result.role);
      },
      error: (error) => {
        this.loading = false;

        if (error.status === 0) {
          this.errorMessage =
            'Cannot connect to the backend. Check that Spring Boot is running.';
        } else if (error.status === 401 || error.status === 403) {
          this.errorMessage = 'Invalid credentials or access denied.';
        } else {
          this.errorMessage =
            error.error?.error?.message ||
            'Login failed. Please try again.';
        }

        console.error('Login request failed:', error);
      }
    });
  }
}
