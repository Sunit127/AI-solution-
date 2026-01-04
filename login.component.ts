import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/user.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <!-- Animated Background -->
      <div class="bg-animation">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
        <div class="shape shape-4"></div>
      </div>

      <div class="login-container">
        <div class="login-card">
          <!-- Logo & Title -->
          <div class="login-header">
            <div class="logo-container">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" class="logo-svg">
                <circle cx="40" cy="40" r="38" stroke="url(#logo-gradient)" stroke-width="4"/>
                <path d="M40 15L45 30L40 25L35 30L40 15Z" fill="url(#logo-gradient)"/>
                <path d="M40 30L50 50L40 45L30 50L40 30Z" fill="url(#logo-gradient)"/>
                <path d="M30 50L40 65L50 50L40 55L30 50Z" fill="url(#logo-gradient)"/>
                <defs>
                  <linearGradient id="logo-gradient" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" style="stop-color:#667eea"/>
                    <stop offset="100%" style="stop-color:#764ba2"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 class="login-title">AI Solutions</h1>
            <p class="login-subtitle">Admin Portal</p>
          </div>

          <!-- Login Form -->
          <form (ngSubmit)="onLogin()" #loginForm="ngForm" class="login-form" novalidate>
            <!-- Username Field -->
            <div class="form-group">
              <label for="username" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8C10.2091 8 12 6.20914 12 4C12 1.79086 10.2091 0 8 0C5.79086 0 4 1.79086 4 4C4 6.20914 5.79086 8 8 8Z" fill="currentColor"/>
                  <path d="M8 10C3.58172 10 0 11.7909 0 14V16H16V14C16 11.7909 12.4183 10 8 10Z" fill="currentColor"/>
                </svg>
                Username
              </label>
              <div class="input-wrapper" [class.error]="usernameField.invalid && (usernameField.dirty || usernameField.touched)">
                <input
                  type="text"
                  id="username"
                  name="username"
                  #usernameField="ngModel"
                  [(ngModel)]="credentials.username"
                  class="form-control"
                  placeholder="Enter your username"
                  required
                  minlength="3"
                  autocomplete="username"
                  [class.input-error]="usernameField.invalid && (usernameField.dirty || usernameField.touched)"
                  [class.input-success]="usernameField.valid && usernameField.dirty"
                />
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                    <path d="M10 12C4.477 12 0 14.015 0 16.5V20H20V16.5C20 14.015 15.523 12 10 12Z" fill="currentColor"/>
                  </svg>
                </div>
                <div class="validation-icon" *ngIf="usernameField.dirty || usernameField.touched">
                  <svg *ngIf="usernameField.valid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="check-icon">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#10b981"/>
                  </svg>
                  <svg *ngIf="usernameField.invalid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="error-icon">
                    <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z" fill="#ef4444"/>
                  </svg>
                </div>
              </div>
              <div class="error-message" *ngIf="usernameField.invalid && (usernameField.dirty || usernameField.touched)">
                <span *ngIf="usernameField.errors?.['required']">Username is required</span>
                <span *ngIf="usernameField.errors?.['minlength']">Username must be at least 3 characters</span>
              </div>
            </div>

            <!-- Password Field -->
            <div class="form-group">
              <label for="password" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 6V4C12 1.79086 10.2091 0 8 0C5.79086 0 4 1.79086 4 4V6M3 6H13C14.1046 6 15 6.89543 15 8V14C15 15.1046 14.1046 16 13 16H3C1.89543 16 1 15.1046 1 14V8C1 6.89543 1.89543 6 3 6Z" stroke="currentColor" stroke-width="2"/>
                </svg>
                Password
              </label>
              <div class="input-wrapper" [class.error]="passwordField.invalid && (passwordField.dirty || passwordField.touched)">
                <input
                  [type]="showPassword ? 'text' : 'password'"
                  id="password"
                  name="password"
                  #passwordField="ngModel"
                  [(ngModel)]="credentials.password"
                  class="form-control"
                  placeholder="Enter your password"
                  required
                  minlength="6"
                  autocomplete="current-password"
                  [class.input-error]="passwordField.invalid && (passwordField.dirty || passwordField.touched)"
                  [class.input-success]="passwordField.valid && passwordField.dirty"
                />
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M15 8V6C15 3.23858 12.7614 1 10 1C7.23858 1 5 3.23858 5 6V8M4 8H16C17.1046 8 18 8.89543 18 10V17C18 18.1046 17.1046 19 16 19H4C2.89543 19 2 18.1046 2 17V10C2 8.89543 2.89543 8 4 8Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <button
                  type="button"
                  class="password-toggle"
                  (click)="togglePassword()"
                  tabindex="-1"
                >
                  <svg *ngIf="!showPassword" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4C4.5 4 2 10 2 10C2 10 4.5 16 10 16C15.5 16 18 10 18 10C18 10 15.5 4 10 4Z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <svg *ngIf="showPassword" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 3L17 17M10 7C11.66 7 13 8.34 13 10C13 10.35 12.94 10.69 12.84 11M10 13C8.34 13 7 11.66 7 10C7 9.65 7.06 9.31 7.16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
                <div class="validation-icon validation-icon-password" *ngIf="passwordField.dirty || passwordField.touched">
                  <svg *ngIf="passwordField.valid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="check-icon">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#10b981"/>
                  </svg>
                  <svg *ngIf="passwordField.invalid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="error-icon">
                    <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z" fill="#ef4444"/>
                  </svg>
                </div>
              </div>
              <div class="error-message" *ngIf="passwordField.invalid && (passwordField.dirty || passwordField.touched)">
                <span *ngIf="passwordField.errors?.['required']">Password is required</span>
                <span *ngIf="passwordField.errors?.['minlength']">Password must be at least 6 characters</span>
              </div>
            </div>

            <!-- Options -->
            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" [(ngModel)]="rememberMe" name="remember">
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">Remember me</span>
              </label>
              <a href="#" class="forgot-link" (click)="$event.preventDefault()">Forgot password?</a>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              class="btn-login"
              [disabled]="!loginForm.valid || isLoading"
              [class.loading]="isLoading"
            >
              <span class="btn-content" *ngIf="!isLoading">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3V1M10 3C6.13401 3 3 6.13401 3 10C3 13.866 6.13401 17 10 17M10 3C13.866 3 17 6.13401 17 10C17 13.866 13.866 17 10 17M10 17V19M19 10H17M17 10C17 6.13401 13.866 3 10 3M3 10H1M3 10C3 13.866 6.13401 17 10 17" stroke="currentColor" stroke-width="2"/>
                </svg>
                Sign In
              </span>
              <span class="btn-content" *ngIf="isLoading">
                <div class="spinner"></div>
                Signing in...
              </span>
            </button>
          </form>

          <!-- Footer -->
          <div class="login-footer">
            <p class="footer-text">
              Don't have an account? 
              <a href="#" class="signup-link" (click)="$event.preventDefault()">Contact Administrator</a>
            </p>
          </div>
        </div>

        <!-- Info Text -->
        <div class="info-text">
          <p>Secure Admin Access • AI Solutions Platform</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
      position: relative;
      overflow: hidden;
    }

    /* Animated Background */
    .bg-animation {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .shape {
      position: absolute;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      animation: float 20s infinite ease-in-out;
    }

    .shape-1 {
      width: 400px;
      height: 400px;
      top: -200px;
      right: -200px;
      animation-duration: 25s;
    }

    .shape-2 {
      width: 300px;
      height: 300px;
      bottom: -150px;
      left: -150px;
      animation-duration: 30s;
      animation-delay: -5s;
    }

    .shape-3 {
      width: 200px;
      height: 200px;
      top: 50%;
      left: 10%;
      animation-duration: 20s;
      animation-delay: -10s;
    }

    .shape-4 {
      width: 250px;
      height: 250px;
      top: 20%;
      right: 15%;
      animation-duration: 28s;
      animation-delay: -15s;
    }

    @keyframes float {
      0%, 100% {
        transform: translate(0, 0) rotate(0deg);
      }
      25% {
        transform: translate(30px, -30px) rotate(90deg);
      }
      50% {
        transform: translate(-20px, 20px) rotate(180deg);
      }
      75% {
        transform: translate(20px, 30px) rotate(270deg);
      }
    }

    .login-container {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 480px;
      animation: fadeInUp 0.6s ease-out;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .login-card {
      background: white;
      border-radius: 24px;
      padding: 3rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
      transition: transform 0.3s ease;
    }

    .login-card:hover {
      transform: translateY(-5px);
    }

    /* Header */
    .login-header {
      text-align: center;
      margin-bottom: 2.5rem;
      animation: fadeIn 0.8s ease-out 0.2s backwards;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .logo-container {
      margin-bottom: 1.5rem;
      animation: rotate 2s ease-in-out infinite alternate;
    }

    @keyframes rotate {
      from { transform: rotate(-5deg); }
      to { transform: rotate(5deg); }
    }

    .logo-svg {
      filter: drop-shadow(0 4px 12px rgba(102, 126, 234, 0.3));
      transition: transform 0.3s;
    }

    .logo-container:hover .logo-svg {
      transform: scale(1.1) rotate(10deg);
    }

    .login-title {
      font-size: 2.25rem;
      font-weight: 800;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
      letter-spacing: -0.5px;
    }

    .login-subtitle {
      color: #6b7280;
      font-size: 1rem;
      font-weight: 500;
      margin: 0;
    }

    /* Form */
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .form-group {
      animation: slideIn 0.5s ease-out backwards;
    }

    .form-group:nth-child(1) {
      animation-delay: 0.3s;
    }

    .form-group:nth-child(2) {
      animation-delay: 0.4s;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #374151;
      margin-bottom: 0.5rem;
      transition: color 0.3s;
    }

    .form-label svg {
      color: #667eea;
    }

    .input-wrapper {
      position: relative;
      transition: all 0.3s;
    }

    .input-wrapper.error {
      animation: shake 0.5s;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-10px); }
      75% { transform: translateX(10px); }
    }

    .form-control {
      width: 100%;
      padding: 0.875rem 3.5rem 0.875rem 3rem;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 0.9375rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      background: #f9fafb;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    }

    .form-control.input-error {
      border-color: #ef4444;
      background: #fef2f2;
    }

    .form-control.input-error:focus {
      box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
    }

    .form-control.input-success {
      border-color: #10b981;
      background: #f0fdf4;
    }

    .form-control.input-success:focus {
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
    }

    .input-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #9ca3af;
      pointer-events: none;
      transition: color 0.3s;
    }

    .form-control:focus ~ .input-icon {
      color: #667eea;
    }

    .form-control.input-error ~ .input-icon {
      color: #ef4444;
    }

    .form-control.input-success ~ .input-icon {
      color: #10b981;
    }

    .validation-icon {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      animation: popIn 0.3s ease-out;
    }

    .validation-icon-password {
      right: 3.5rem;
    }

    @keyframes popIn {
      0% {
        transform: translateY(-50%) scale(0);
      }
      50% {
        transform: translateY(-50%) scale(1.2);
      }
      100% {
        transform: translateY(-50%) scale(1);
      }
    }

    .password-toggle {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      color: #9ca3af;
      transition: all 0.3s;
      padding: 0.25rem;
      border-radius: 6px;
    }

    .password-toggle:hover {
      color: #667eea;
      background: rgba(102, 126, 234, 0.1);
    }

    .error-message {
      margin-top: 0.5rem;
      font-size: 0.8125rem;
      color: #ef4444;
      display: flex;
      align-items: center;
      gap: 0.375rem;
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-5px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .error-message::before {
      content: '⚠';
      font-size: 1rem;
    }

    /* Form Options */
    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      animation: slideIn 0.5s ease-out 0.5s backwards;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      user-select: none;
      position: relative;
    }

    .checkbox-label input[type="checkbox"] {
      position: absolute;
      opacity: 0;
      cursor: pointer;
    }

    .checkbox-custom {
      width: 20px;
      height: 20px;
      border: 2px solid #d1d5db;
      border-radius: 6px;
      transition: all 0.3s;
      position: relative;
      background: white;
    }

    .checkbox-label input:checked ~ .checkbox-custom {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-color: #667eea;
    }

    .checkbox-label input:checked ~ .checkbox-custom::after {
      content: '';
      position: absolute;
      left: 6px;
      top: 2px;
      width: 5px;
      height: 10px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }

    .checkbox-text {
      font-size: 0.875rem;
      color: #6b7280;
      font-weight: 500;
    }

    .forgot-link {
      font-size: 0.875rem;
      color: #667eea;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s;
      position: relative;
    }

    .forgot-link::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 0;
      height: 2px;
      background: #667eea;
      transition: width 0.3s;
    }

    .forgot-link:hover::after {
      width: 100%;
    }

    .forgot-link:hover {
      color: #764ba2;
    }

    /* Login Button */
    .btn-login {
      width: 100%;
      padding: 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
      position: relative;
      overflow: hidden;
      animation: slideIn 0.5s ease-out 0.6s backwards;
    }

    .btn-login::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
      transition: left 0.5s;
    }

    .btn-login:hover::before {
      left: 100%;
    }

    .btn-login:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(102, 126, 234, 0.5);
    }

    .btn-login:active {
      transform: translateY(0);
    }

    .btn-login:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .btn-login.loading {
      pointer-events: none;
    }

    .btn-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      position: relative;
      z-index: 1;
    }

    .spinner {
      width: 20px;
      height: 20px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Footer */
    .login-footer {
      margin-top: 2rem;
      text-align: center;
      animation: fadeIn 0.8s ease-out 0.7s backwards;
    }

    .footer-text {
      color: #6b7280;
      font-size: 0.875rem;
      margin: 0;
    }

    .signup-link {
      color: #667eea;
      font-weight: 600;
      text-decoration: none;
      transition: color 0.3s;
    }

    .signup-link:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    /* Info Text */
    .info-text {
      text-align: center;
      margin-top: 2rem;
      animation: fadeIn 0.8s ease-out 0.8s backwards;
    }

    .info-text p {
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.875rem;
      font-weight: 500;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    /* Responsive */
    @media (max-width: 640px) {
      .login-page {
        padding: 1rem;
      }

      .login-card {
        padding: 2rem 1.5rem;
      }

      .login-title {
        font-size: 1.875rem;
      }

      .form-options {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }
    }
  `]
})
export class LoginComponent {
  credentials: LoginRequest = {
    username: '',
    password: ''
  };

  showPassword = false;
  rememberMe = false;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    if (this.isLoading) return;

    this.isLoading = true;

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        if (response.success) {
          this.toastr.success('Login successful! Welcome back.', 'Success', {
            timeOut: 3000,
            progressBar: true
          });
          setTimeout(() => {
            this.router.navigate(['/admin/dashboard']);
          }, 500);
        } else {
          this.toastr.error(response.message || 'Login failed', 'Error');
          this.isLoading = false;
        }
      },
      error: (error) => {
        this.toastr.error('Invalid username or password. Please try again.', 'Login Failed', {
          timeOut: 4000,
          progressBar: true
        });
        this.isLoading = false;
      }
    });
  }
}