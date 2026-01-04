import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-satisfaction',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="satisfaction-page">
      <div class="page-header">
        <div class="container">
          <h1 class="page-title">Customer Satisfaction Ratings</h1>
          <p class="page-subtitle">View feedback and ratings from customers</p>
        </div>
      </div>

      <div class="container">
        <!-- Loading State -->
        <div *ngIf="isLoading" class="loading-container">
          <div class="spinner"></div>
          <p>Loading satisfaction data...</p>
        </div>

        <!-- Stats -->
        <div *ngIf="!isLoading" class="stats-row">
          <div class="stat-box">
            <div class="stat-icon">⭐</div>
            <div class="stat-content">
              <p class="stat-label">Average Rating</p>
              <p class="stat-value">{{ averageRating.toFixed(1) }}/5</p>
            </div>
          </div>
          <div class="stat-box">
            <div class="stat-icon">📊</div>
            <div class="stat-content">
              <p class="stat-label">Total Ratings</p>
              <p class="stat-value">{{ ratings.length }}</p>
            </div>
          </div>
          <div class="stat-box">
            <div class="stat-icon">😊</div>
            <div class="stat-content">
              <p class="stat-label">Satisfied Customers</p>
              <p class="stat-value">{{ getSatisfiedCount() }}</p>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!isLoading && ratings.length === 0" class="empty-state">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect width="80" height="80" rx="16" fill="#f3f4f6"/>
            <path d="M40 24L45 34L56 36L48 44L50 55L40 50L30 55L32 44L24 36L35 34L40 24Z" stroke="#9ca3af" stroke-width="4"/>
          </svg>
          <h3>No Ratings Yet</h3>
          <p>Customer satisfaction ratings will appear here once submitted.</p>
        </div>

        <!-- Ratings List -->
        <div *ngIf="!isLoading && ratings.length > 0" class="ratings-container">
          <div *ngFor="let rating of ratings" class="rating-card">
            <div class="rating-header">
              <div class="user-info">
                <div class="user-avatar">{{ getInitials(rating.name) }}</div>
                <div>
                  <h4 class="user-name">{{ rating.name }}</h4>
                  <p class="user-email">{{ rating.email }}</p>
                </div>
              </div>
              <div class="rating-score">
                <span class="stars">{{ getStars(rating.satisfactionRating) }}</span>
                <span class="score-text">{{ rating.satisfactionRating }}/5</span>
              </div>
            </div>
            <div class="rating-body" *ngIf="rating.satisfactionFeedback">
              <p class="feedback-text">"{{ rating.satisfactionFeedback }}"</p>
            </div>
            <div class="rating-footer">
              <span class="date-text">{{ formatDate(rating.satisfactionSubmittedAt) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .satisfaction-page {
      min-height: 100vh;
      background: #f9fafb;
      padding-bottom: 3rem;
    }

    .page-header {
      background: white;
      border-bottom: 2px solid #e5e7eb;
      padding: 2.5rem 0;
      margin-bottom: 2rem;
    }

    .page-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: #111827;
      margin-bottom: 0.5rem;
    }

    .page-subtitle {
      color: #6b7280;
      font-size: 1.125rem;
      margin: 0;
    }

    .loading-container {
      text-align: center;
      padding: 4rem;
    }

    .spinner {
      width: 60px;
      height: 60px;
      border: 4px solid #e5e7eb;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-box {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .stat-icon {
      font-size: 2.5rem;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0;
      font-weight: 600;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: #111827;
      margin: 0;
    }

    .empty-state {
      text-align: center;
      padding: 5rem 2rem;
      background: white;
      border-radius: 12px;
    }

    .empty-state h3 {
      font-size: 1.5rem;
      margin: 1.5rem 0 0.5rem;
      color: #111827;
    }

    .empty-state p {
      color: #6b7280;
      margin: 0;
    }

    .ratings-container {
      display: grid;
      gap: 1.5rem;
    }

    .rating-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: all 0.2s;
    }

    .rating-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transform: translateY(-2px);
    }

    .rating-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .user-info {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .user-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.125rem;
    }

    .user-name {
      margin: 0;
      font-weight: 700;
      color: #111827;
    }

    .user-email {
      margin: 0;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .rating-score {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.25rem;
    }

    .stars {
      font-size: 1.5rem;
      color: #fbbf24;
    }

    .score-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: #111827;
    }

    .rating-body {
      background: #f9fafb;
      padding: 1.25rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }

    .feedback-text {
      margin: 0;
      color: #374151;
      line-height: 1.7;
      font-style: italic;
    }

    .rating-footer {
      display: flex;
      justify-content: flex-end;
    }

    .date-text {
      color: #6b7280;
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .stats-row {
        grid-template-columns: 1fr;
      }

      .rating-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .rating-score {
        align-items: flex-start;
      }
    }
  `]
})
export class SatisfactionComponent implements OnInit {
  ratings: any[] = [];
  isLoading = true;
  averageRating = 0;

  constructor(
    private inquiryService: InquiryService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadRatings();
  }

  loadRatings() {
    this.isLoading = true;
    this.inquiryService.getAllInquiries().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          // Filter only inquiries with satisfaction ratings
          this.ratings = (response.data || []).filter((i: any) => i.satisfactionRating);
          
          // Calculate average
          if (this.ratings.length > 0) {
            const sum = this.ratings.reduce((acc, r) => acc + r.satisfactionRating, 0);
            this.averageRating = sum / this.ratings.length;
          }
          
          console.log('✅ Loaded ratings:', this.ratings.length);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Error loading ratings:', error);
        this.toastr.error('Failed to load satisfaction ratings', 'Error');
        this.isLoading = false;
      }
    });
  }

  getSatisfiedCount(): number {
    return this.ratings.filter(r => r.satisfactionRating >= 4).length;
  }

  getInitials(name: string): string {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  formatDate(date: any): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}