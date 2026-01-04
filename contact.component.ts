import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InquiryService } from '../../../core/services/inquiry.service';
import { Inquiry } from '../../../core/models/inquiry.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <h1 class="hero-title fade-in-up">Get in Touch</h1>
        <p class="hero-subtitle fade-in-up" style="animation-delay: 0.1s">
          Have a question or ready to start your AI journey? We're here to help.
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info -->
          <div class="contact-info fade-in-up">
            <h2>Contact Information</h2>
            <p>Fill out the form and our team will get back to you within 24 hours.</p>

            <div class="info-items">
              <div class="info-item">
                <div class="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <p>contact&#64;ai-solutions.com</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke-width="2"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Location</h4>
                  <p>123 AI Street, Tech Valley, CA 94000</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form-wrapper fade-in-up" style="animation-delay: 0.2s">
            <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name" class="form-label">Full Name </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    [(ngModel)]="inquiry.name"
                    class="form-control"
                    placeholder="Sunit Sah"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="email" class="form-label">Email </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    [(ngModel)]="inquiry.email"
                    class="form-control"
                    placeholder="sunit@example.com"
                    required
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="phone" class="form-label">Phone </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    [(ngModel)]="inquiry.phone"
                    class="form-control"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="company" class="form-label">Company </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    [(ngModel)]="inquiry.company"
                    class="form-control"
                    placeholder="Your Company"
                    required
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="country" class="form-label">Country </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    [(ngModel)]="inquiry.country"
                    class="form-control"
                    placeholder="United States"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="jobTitle" class="form-label">Job Title </label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    [(ngModel)]="inquiry.jobTitle"
                    class="form-control"
                    placeholder="CTO, Manager, etc."
                    required
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="inquiryType" class="form-label">Inquiry Type </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  [(ngModel)]="inquiry.inquiryType"
                  class="form-control"
                  required
                >
                  <option value="">Select inquiry type</option>
                  <option value="general">General Inquiry</option>
                  <option value="demo_request">Demo Request</option>
                  <option value="virtual_assistant">Virtual Assistant</option>
                  <option value="prototyping">Prototyping Services</option>
                  <option value="support">Technical Support</option>
                </select>
              </div>

              <div class="form-group" *ngIf="inquiry.inquiryType === 'demo_request'">
                <label for="preferredDemoDate" class="form-label">Preferred Demo Date</label>
                <input
                  type="date"
                  id="preferredDemoDate"
                  name="preferredDemoDate"
                  [(ngModel)]="inquiry.preferredDemoDate"
                  class="form-control"
                />
              </div>

              <div class="form-group">
                <label for="message" class="form-label">Message </label>
                <textarea
                  id="message"
                  name="message"
                  [(ngModel)]="inquiry.jobDetails"
                  class="form-control"
                  rows="6"
                  placeholder="Tell us about your project..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn btn-primary btn-lg w-full"
                [disabled]="!contactForm.valid || isSubmitting"
              >
                <span *ngIf="isSubmitting" class="flex items-center justify-center gap-2">
                  <div class="spinner"></div>
                  Sending...
                </span>
                <span *ngIf="!isSubmitting">Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 6rem 0 4rem;
      text-align: center;
    }

    .hero-title {
      font-size: clamp(2.5rem, 5vw, 4rem);
      color: white;
      margin-bottom: 1rem;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      max-width: 600px;
      margin: 0 auto;
    }

    .contact-section {
      padding: 4rem 0;
      background: var(--bg-secondary);
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 4rem;
      align-items: start;
    }

    .contact-info h2 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .contact-info > p {
      color: var(--text-secondary);
      margin-bottom: 3rem;
    }

    .info-items {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .info-item {
      display: flex;
      gap: 1.5rem;
      align-items: start;
    }

    .info-icon {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: white;
    }

    .info-item h4 {
      font-size: 1.125rem;
      margin-bottom: 0.25rem;
    }

    .info-item p {
      color: var(--text-secondary);
      margin: 0;
    }

    .contact-form-wrapper {
      background: white;
      padding: 3rem;
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-xl);
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .w-full {
      width: 100%;
    }

    .flex {
      display: flex;
    }

    .items-center {
      align-items: center;
    }

    .justify-center {
      justify-content: center;
    }

    .gap-2 {
      gap: 0.5rem;
    }

    @media (max-width: 968px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .contact-form-wrapper {
        padding: 2rem;
      }
    }
  `]
})
export class ContactComponent {
  inquiry: Inquiry = {
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    jobTitle: '',
    inquiryType: '',
    jobDetails: '',
    preferredDemoDate: null
  };

  isSubmitting = false;

  constructor(
    private inquiryService: InquiryService,
    private toastr: ToastrService
  ) {}

  onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;

    // Log the data being sent (for debugging)
    console.log('=== SENDING INQUIRY ===');
    console.log('Data:', JSON.stringify(this.inquiry, null, 2));

    this.inquiryService.createInquiry(this.inquiry).subscribe({
      next: (response) => {
        console.log('=== RESPONSE RECEIVED ===');
        console.log('Response:', response);
        
        if (response && response.success) {
          this.toastr.success('Your message has been sent successfully! We\'ll get back to you soon.', 'Success');
          this.resetForm();
        } else {
          this.toastr.error(response?.message || 'Unknown error occurred', 'Error');
        }
        this.isSubmitting = false;
      },
      error: (error) => {
        console.log('=== ERROR OCCURRED ===');
        console.error('Full Error Object:', error);
        console.error('Error Status:', error.status);
        console.error('Error Message:', error.message);
        console.error('Error Body:', error.error);
        
        let errorMessage = 'Failed to send message. Please try again.';
        
        if (error.status === 0) {
          errorMessage = 'Cannot connect to server. Please check if the API is running.';
        } else if (error.status === 404) {
          errorMessage = 'API endpoint not found. Please check the API URL.';
        } else if (error.error && error.error.message) {
          errorMessage = error.error.message;
        }
        
        this.toastr.error(errorMessage, 'Error');
        this.isSubmitting = false;
      }
    });
  }

  resetForm() {
    this.inquiry = {
      name: '',
      email: '',
      phone: '',
      company: '',
      country: '',
      jobTitle: '',
      inquiryType: '',
      jobDetails: '',
      preferredDemoDate: null
    };
  }
}