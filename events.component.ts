import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../../core/services/event.service';
import { EventRegistration } from '../../../core/models/event.model';
import { ToastrService } from 'ngx-toastr';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  price: string;
  image: string;
  category: string;
  seats: number;
  duration: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="events-page">
      <!-- Hero Section -->
      <section class="events-hero">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <h1 class="hero-title fade-in-up">Upcoming Events</h1>
          <p class="hero-subtitle fade-in-up" style="animation-delay: 0.1s">
            Join our exclusive AI workshops, seminars, and networking events
          </p>
        </div>
      </section>

      <!-- Events Grid -->
      <section class="events-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title fade-in-up">Featured Events</h2>
            <p class="section-subtitle fade-in-up" style="animation-delay: 0.1s">
              Discover and register for our upcoming technology events
            </p>
          </div>

          <div class="events-grid">
            @for (event of events; track event.id) {
              <div class="event-card fade-in-up" [style.animation-delay]="($index * 0.1) + 's'">
                <div class="event-image-wrapper">
                  <img [src]="event.image" [alt]="event.title" class="event-image">
                  <div class="event-category">{{ event.category }}</div>
                  <div class="event-price">{{ event.price }}</div>
                </div>
                
                <div class="event-content">
                  <h3 class="event-title">{{ event.title }}</h3>
                  <p class="event-description">{{ event.description }}</p>
                  
                  <div class="event-details">
                    <div class="event-detail">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M14 3H13V2C13 1.45 12.55 1 12 1C11.45 1 11 1.45 11 2V3H7V2C7 1.45 6.55 1 6 1C5.45 1 5 1.45 5 2V3H4C2.9 3 2 3.9 2 5V15C2 16.1 2.9 17 4 17H14C15.1 17 16 16.1 16 15V5C16 3.9 15.1 3 14 3ZM14 15H4V8H14V15Z" fill="currentColor"/>
                      </svg>
                      <span>{{ event.date }}</span>
                    </div>
                    
                    <div class="event-detail">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 2C5.69 2 3 4.69 3 8C3 12.5 9 18 9 18C9 18 15 12.5 15 8C15 4.69 12.31 2 9 2ZM9 10.5C7.62 10.5 6.5 9.38 6.5 8C6.5 6.62 7.62 5.5 9 5.5C10.38 5.5 11.5 6.62 11.5 8C11.5 9.38 10.38 10.5 9 10.5Z" fill="currentColor"/>
                      </svg>
                      <span>{{ event.location }}</span>
                    </div>
                    
                    <div class="event-detail">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 1C4.58 1 1 4.58 1 9C1 13.42 4.58 17 9 17C13.42 17 17 13.42 17 9C17 4.58 13.42 1 9 1ZM9 15C5.69 15 3 12.31 3 9C3 5.69 5.69 3 9 3C12.31 3 15 5.69 15 9C15 12.31 12.31 15 9 15ZM9.5 5H8.5V10L12.75 12.52L13.25 11.67L9.5 9.5V5Z" fill="currentColor"/>
                      </svg>
                      <span>{{ event.duration }}</span>
                    </div>
                    
                    <div class="event-detail">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M12 2C10.9 2 10 2.9 10 4C10 4.74 10.4 5.38 11 5.73V7H7V5.73C7.6 5.38 8 4.74 8 4C8 2.9 7.1 2 6 2C4.9 2 4 2.9 4 4C4 4.74 4.4 5.38 5 5.73V13.27C4.4 13.62 4 14.26 4 15C4 16.1 4.9 17 6 17C7.1 17 8 16.1 8 15C8 14.26 7.6 13.62 7 13.27V9H11V13.27C10.4 13.62 10 14.26 10 15C10 16.1 10.9 17 12 17C13.1 17 14 16.1 14 15C14 14.26 13.6 13.62 13 13.27V5.73C13.6 5.38 14 4.74 14 4C14 2.9 13.1 2 12 2Z" fill="currentColor"/>
                      </svg>
                      <span>{{ event.seats }} seats left</span>
                    </div>
                  </div>
                  
                  <button (click)="openRegistrationModal(event)" class="btn-register">
                    Register Now
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M7 13L11 9L7 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Registration Modal -->
      <div class="modal-overlay" *ngIf="showRegistrationModal" (click)="closeModal()">
        <div class="modal-content registration-modal" (click)="$event.stopPropagation()">
          <button class="modal-close" (click)="closeModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>

          <div class="modal-header">
            <h2>Register for Event</h2>
            <p>{{ selectedEvent?.title }}</p>
          </div>

          <form #registrationForm="ngForm" (ngSubmit)="onSubmit()" class="registration-form">
            <!-- Name Field -->
            <div class="form-group">
              <label for="name" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8C10.2091 8 12 6.20914 12 4C12 1.79086 10.2091 0 8 0C5.79086 0 4 1.79086 4 4C4 6.20914 5.79086 8 8 8Z" fill="currentColor"/>
                  <path d="M8 10C3.58172 10 0 11.7909 0 14V16H16V14C16 11.7909 12.4183 10 8 10Z" fill="currentColor"/>
                </svg>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                #nameField="ngModel"
                [(ngModel)]="registration.name"
                class="form-control"
                placeholder="Enter your full name"
                required
                minlength="3"
                [class.input-error]="nameField.invalid && (nameField.dirty || nameField.touched)"
                [class.input-success]="nameField.valid && nameField.dirty"
              />
              <div class="validation-icon" *ngIf="nameField.dirty || nameField.touched">
                <svg *ngIf="nameField.valid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="check-icon">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#10b981"/>
                </svg>
                <svg *ngIf="nameField.invalid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="error-icon">
                  <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z" fill="#ef4444"/>
                </svg>
              </div>
              <div class="error-message" *ngIf="nameField.invalid && (nameField.dirty || nameField.touched)">
                <span *ngIf="nameField.errors?.['required']">Name is required</span>
                <span *ngIf="nameField.errors?.['minlength']">Name must be at least 3 characters</span>
              </div>
            </div>

            <!-- Email Field -->
            <div class="form-group">
              <label for="email" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 3H14C14.55 3 15 3.45 15 4V12C15 12.55 14.55 13 14 13H2C1.45 13 1 12.55 1 12V4C1 3.45 1.45 3 2 3Z" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M15 4L8 9L1 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                #emailField="ngModel"
                [(ngModel)]="registration.email"
                class="form-control"
                placeholder="your.email@example.com"
                required
                email
                [class.input-error]="emailField.invalid && (emailField.dirty || emailField.touched)"
                [class.input-success]="emailField.valid && emailField.dirty"
              />
              <div class="validation-icon" *ngIf="emailField.dirty || emailField.touched">
                <svg *ngIf="emailField.valid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="check-icon">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#10b981"/>
                </svg>
                <svg *ngIf="emailField.invalid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="error-icon">
                  <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z" fill="#ef4444"/>
                </svg>
              </div>
              <div class="error-message" *ngIf="emailField.invalid && (emailField.dirty || emailField.touched)">
                <span *ngIf="emailField.errors?.['required']">Email is required</span>
                <span *ngIf="emailField.errors?.['email']">Please enter a valid email address</span>
              </div>
            </div>

            <!-- Phone Field -->
            <div class="form-group">
              <label for="phone" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 1C3.22 1 3 1.22 3 1.5V14.5C3 14.78 3.22 15 3.5 15H12.5C12.78 15 13 14.78 13 14.5V1.5C13 1.22 12.78 1 12.5 1H3.5ZM8 13.5C7.45 13.5 7 13.05 7 12.5C7 11.95 7.45 11.5 8 11.5C8.55 11.5 9 11.95 9 12.5C9 13.05 8.55 13.5 8 13.5Z" fill="currentColor"/>
                </svg>
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                #phoneField="ngModel"
                [(ngModel)]="registration.phone"
                class="form-control"
                placeholder="+1 (555) 000-0000"
                required
                pattern="[0-9+\-\(\)\s]+"
                minlength="10"
                [class.input-error]="phoneField.invalid && (phoneField.dirty || phoneField.touched)"
                [class.input-success]="phoneField.valid && phoneField.dirty"
              />
              <div class="validation-icon" *ngIf="phoneField.dirty || phoneField.touched">
                <svg *ngIf="phoneField.valid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="check-icon">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#10b981"/>
                </svg>
                <svg *ngIf="phoneField.invalid" width="20" height="20" viewBox="0 0 20 20" fill="none" class="error-icon">
                  <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z" fill="#ef4444"/>
                </svg>
              </div>
              <div class="error-message" *ngIf="phoneField.invalid && (phoneField.dirty || phoneField.touched)">
                <span *ngIf="phoneField.errors?.['required']">Phone number is required</span>
                <span *ngIf="phoneField.errors?.['pattern']">Please enter a valid phone number</span>
                <span *ngIf="phoneField.errors?.['minlength']">Phone number must be at least 10 digits</span>
              </div>
            </div>

            <!-- Company Field -->
            <div class="form-group">
              <label for="company" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 2H8V14H2V2ZM10 6H14V14H10V6ZM3 4H7V5H3V4ZM3 6H7V7H3V6ZM3 8H7V9H3V8ZM3 10H7V11H3V10ZM11 8H13V9H11V8ZM11 10H13V11H11V10Z" fill="currentColor"/>
                </svg>
                Company / Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                #companyField="ngModel"
                [(ngModel)]="registration.company"
                class="form-control"
                placeholder="Your company name (optional)"
                [class.input-success]="companyField.valid && companyField.dirty"
              />
            </div>

            <!-- Dietary Requirements -->
            <div class="form-group">
              <label for="dietaryRequirements" class="form-label">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2C6.9 2 6 2.9 6 4V8H3L8 14L13 8H10V4C10 2.9 9.1 2 8 2Z" fill="currentColor"/>
                </svg>
                Dietary Requirements
              </label>
              <textarea
                id="dietaryRequirements"
                name="dietaryRequirements"
                [(ngModel)]="registration.dietaryRequirements"
                class="form-control"
                placeholder="Any dietary restrictions or preferences (optional)"
                rows="3"
              ></textarea>
            </div>

            <div class="form-actions">
              <button type="button" (click)="closeModal()" class="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="!registrationForm.valid || isSubmitting">
                <span *ngIf="!isSubmitting">Complete Registration</span>
                <span *ngIf="isSubmitting" class="btn-loading">
                  <div class="spinner-small"></div>
                  Submitting...
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .events-page {
      min-height: 100vh;
      background: #f9fafb;
    }

    .events-hero {
      position: relative;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 8rem 0 6rem;
      text-align: center;
      overflow: hidden;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.05"><path d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/></g></g></svg>');
      opacity: 0.1;
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero-title {
      font-size: clamp(3rem, 6vw, 5rem);
      font-weight: 900;
      color: white;
      margin-bottom: 1.5rem;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    }

    .hero-subtitle {
      font-size: 1.5rem;
      color: rgba(255, 255, 255, 0.95);
      max-width: 700px;
      margin: 0 auto;
    }

    .events-section {
      padding: 5rem 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-title {
      font-size: 3rem;
      font-weight: 800;
      color: #1f2937;
      margin-bottom: 1rem;
    }

    .section-subtitle {
      font-size: 1.25rem;
      color: #6b7280;
      max-width: 600px;
      margin: 0 auto;
    }

    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 2.5rem;
    }

    .event-card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .event-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
    }

    .event-image-wrapper {
      position: relative;
      height: 240px;
      overflow: hidden;
    }

    .event-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s;
    }

    .event-card:hover .event-image {
      transform: scale(1.1);
    }

    .event-category {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: white;
      color: #667eea;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .event-price {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .event-content {
      padding: 2rem;
    }

    .event-title {
      font-size: 1.5rem;
      font-weight: 800;
      color: #1f2937;
      margin-bottom: 1rem;
      line-height: 1.3;
    }

    .event-description {
      color: #6b7280;
      margin-bottom: 1.5rem;
      line-height: 1.7;
    }

    .event-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .event-detail {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .event-detail svg {
      color: #667eea;
      flex-shrink: 0;
    }

    .btn-register {
      width: 100%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 1rem;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .btn-register:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 2rem;
      animation: fadeIn 0.3s;
    }

    .modal-content {
      background: white;
      border-radius: 24px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      animation: slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .modal-close {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: #f3f4f6;
      color: #6b7280;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      z-index: 1;
    }

    .modal-close:hover {
      background: #e5e7eb;
      color: #1f2937;
      transform: rotate(90deg);
    }

    .modal-header {
      background: linear-gradient(135deg, #667eea, #764ba2);
      padding: 3rem 2rem 2rem;
      color: white;
      text-align: center;
    }

    .modal-header h2 {
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
      color: white;
    }

    .modal-header p {
      font-size: 1.125rem;
      opacity: 0.95;
    }

    .registration-form {
      padding: 2.5rem;
    }

    .form-group {
      margin-bottom: 1.75rem;
      position: relative;
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      font-weight: 600;
      color: #1f2937;
      font-size: 0.95rem;
    }

    .form-label svg {
      color: #667eea;
    }

    .form-control {
      width: 100%;
      padding: 0.875rem 1.125rem;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.2s;
      font-family: inherit;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    }

    .form-control.input-error {
      border-color: #ef4444;
    }

    .form-control.input-success {
      border-color: #10b981;
      padding-right: 3rem;
    }

    .validation-icon {
      position: absolute;
      right: 1rem;
      top: 2.75rem;
    }

    .error-message {
      color: #ef4444;
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 100px;
      font-family: inherit;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }

    .btn {
      flex: 1;
      padding: 1rem 2rem;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #6b7280;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
      color: #1f2937;
    }

    .btn-loading {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .spinner-small {
      width: 20px;
      height: 20px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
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

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(30px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .events-grid {
        grid-template-columns: 1fr;
      }

      .modal-content {
        margin: 1rem;
      }

      .modal-header,
      .registration-form {
        padding: 2rem 1.5rem;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }

    .fade-in-up {
      animation: fadeInUp 0.6s ease-out backwards;
    }
  `]
})
export class EventsComponent implements OnInit {
  showRegistrationModal = false;
  selectedEvent: Event | null = null;
  isSubmitting = false;

  registration: EventRegistration = {
    name: '',
    email: '',
    phone: '',
    eventId: 0,
    company: '',
    dietaryRequirements: ''
  };

  events: Event[] = [
    {
      id: 1,
      title: 'AI & Machine Learning Summit 2026',
      description: 'Join industry leaders to explore the latest advancements in AI and machine learning technology.',
      date: 'March 15, 2026',
      location: 'San Francisco, CA',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      category: 'Summit',
      seats: 45,
      duration: '2 Days'
    },
    {
      id: 2,
      title: 'Deep Learning Workshop',
      description: 'Hands-on workshop covering neural networks, CNNs, RNNs, and transformer architectures.',
      date: 'April 8, 2026',
      location: 'New York, NY',
      price: '$199',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
      category: 'Workshop',
      seats: 30,
      duration: '1 Day'
    },
    {
      id: 3,
      title: 'Cloud AI Solutions Webinar',
      description: 'Learn how to deploy and scale AI models on cloud platforms like AWS, Azure, and GCP.',
      date: 'April 22, 2026',
      location: 'Online Event',
      price: 'Free',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      category: 'Webinar',
      seats: 100,
      duration: '3 Hours'
    },
    {
      id: 4,
      title: 'Natural Language Processing Bootcamp',
      description: 'Intensive bootcamp on NLP techniques, transformers, and large language models.',
      date: 'May 10, 2026',
      location: 'Boston, MA',
      price: '$399',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      category: 'Bootcamp',
      seats: 25,
      duration: '3 Days'
    },
    {
      id: 5,
      title: 'Computer Vision Conference',
      description: 'Explore object detection, image segmentation, and facial recognition technologies.',
      date: 'June 5, 2026',
      location: 'Seattle, WA',
      price: '$249',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&q=80',
      category: 'Conference',
      seats: 60,
      duration: '2 Days'
    },
    {
      id: 6,
      title: 'AI Ethics & Responsible AI',
      description: 'Discuss ethical considerations, bias mitigation, and responsible AI development practices.',
      date: 'July 12, 2026',
      location: 'Washington, DC',
      price: '$149',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80',
      category: 'Seminar',
      seats: 50,
      duration: '1 Day'
    }
  ];

  constructor(
    private eventService: EventService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {}

  openRegistrationModal(event: Event) {
    this.selectedEvent = event;
    this.showRegistrationModal = true;
    this.registration.eventId = event.id;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.showRegistrationModal = false;
    this.selectedEvent = null;
    this.resetForm();
    document.body.style.overflow = '';
  }

  resetForm() {
    this.registration = {
      name: '',
      email: '',
      phone: '',
      eventId: 0,
      company: '',
      dietaryRequirements: ''
    };
  }

  onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;

    // Log the data being sent
    console.log('=== SUBMITTING REGISTRATION ===');
    console.log('Data:', JSON.stringify(this.registration, null, 2));

    this.eventService.registerForEvent(this.registration).subscribe({
      next: (response) => {
        console.log('=== REGISTRATION RESPONSE ===');
        console.log('Response:', response);
        
        if (response.success) {
          this.toastr.success('Successfully registered for the event!', 'Registration Confirmed', {
            timeOut: 4000,
            progressBar: true
          });
          this.closeModal();
        } else {
          this.toastr.error(response.message || 'Registration failed', 'Error');
        }
        this.isSubmitting = false;
      },
      error: (error) => {
        console.log('=== REGISTRATION ERROR ===');
        console.error('Full Error:', error);
        console.error('Status:', error.status);
        console.error('Error Body:', error.error);
        
        let errorMessage = 'An error occurred during registration. Please try again.';
        
        if (error.status === 0) {
          errorMessage = 'Cannot connect to server. Please check if the API is running.';
        } else if (error.status === 500 && error.error?.message) {
          errorMessage = error.error.message;
        }
        
        this.toastr.error(errorMessage, 'Registration Failed', {
          timeOut: 4000,
          progressBar: true
        });
        this.isSubmitting = false;
      }
    });
  }
}