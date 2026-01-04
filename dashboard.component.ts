import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';
import { EventService } from '../../../core/services/event.service';
import { NewsletterService } from '../../../core/services/newsletter.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-page">
      <!-- Header -->
      <header class="dashboard-header">
        <div class="container">
          <div class="header-content">
            <div class="header-left">
              <h1 class="dashboard-title">Admin Dashboard</h1>
              <p class="dashboard-subtitle">Welcome back, {{ currentUser?.username }}!</p>
            </div>
            <div class="header-right">
              <button (click)="logout()" class="btn-logout">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M13 3H16C16.5523 3 17 3.44772 17 4V16C17 16.5523 16.5523 17 16 17H13M9 13L13 9M13 9L9 5M13 9H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div class="container">
        <!-- Loading State -->
        <div *ngIf="isLoading" class="loading-container">
          <div class="spinner"></div>
          <p>Loading dashboard data...</p>
        </div>

        <!-- Stats Grid -->
        <section *ngIf="!isLoading" class="stats-section">
          <div class="stats-grid">
            <div class="stat-card stat-card-purple fade-in-up">
              <div class="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="stat-content">
                <p class="stat-label">Total Inquiries</p>
                <p class="stat-value">{{ stats.totalInquiries }}</p>
                <p class="stat-change stat-change-positive">{{ stats.newInquiries }} new</p>
              </div>
            </div>

            <div class="stat-card stat-card-blue fade-in-up" style="animation-delay: 0.1s">
              <div class="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="stat-content">
                <p class="stat-label">Event Registrations</p>
                <p class="stat-value">{{ stats.totalEvents }}</p>
                <p class="stat-change stat-change-positive">{{ stats.pendingEvents }} pending</p>
              </div>
            </div>

            <div class="stat-card stat-card-green fade-in-up" style="animation-delay: 0.2s">
              <div class="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8L10.89 13.26C11.5056 13.6583 12.1232 13.8574 12.7427 13.8574C13.3621 13.8574 13.9798 13.6583 14.5954 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="stat-content">
                <p class="stat-label">Newsletter Subscribers</p>
                <p class="stat-value">{{ stats.totalSubscribers }}</p>
                <p class="stat-change stat-change-positive">Active</p>
              </div>
            </div>

            <div class="stat-card stat-card-orange fade-in-up" style="animation-delay: 0.3s">
              <div class="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M11.049 2.927C11.3483 2.00556 12.6517 2.00556 12.951 2.927L14.4699 7.60081C14.6038 8.01284 14.9877 8.29266 15.4209 8.29266H20.3354C21.3041 8.29266 21.7068 9.53152 20.9232 10.1008L16.9474 12.9895C16.5969 13.2441 16.4503 13.6955 16.5841 14.1075L18.103 18.7813C18.4023 19.7028 17.3466 20.4686 16.5629 19.8993L12.5871 17.0106C12.2366 16.756 11.7634 16.756 11.4129 17.0106L7.43707 19.8993C6.65343 20.4686 5.59771 19.7028 5.89703 18.7813L7.41589 14.1075C7.54974 13.6955 7.40309 13.2441 7.05263 12.9895L3.07683 10.1008C2.29319 9.53152 2.69593 8.29266 3.66461 8.29266H8.57911C9.01231 8.29266 9.39623 8.01284 9.53008 7.60081L11.049 2.927Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="stat-content">
                <p class="stat-label">Avg. Satisfaction</p>
                <p class="stat-value">{{ stats.avgSatisfaction || 'N/A' }}</p>
                <p class="stat-change">Overall rating</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Actions -->
        <section class="actions-section">
          <div class="container">
            <h2 class="section-title">Quick Actions</h2>
            <div class="actions-grid">
              <a routerLink="/admin/inquiries" class="action-card fade-in-up">
                <div class="action-icon action-icon-purple">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Manage Inquiries</h3>
                <p>View and respond to {{ stats.totalInquiries }} customer inquiries</p>
                <div class="action-badge">{{ stats.newInquiries }} new</div>
              </a>

              <a routerLink="/admin/events" class="action-card fade-in-up" style="animation-delay: 0.1s">
                <div class="action-icon action-icon-blue">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Event Registrations</h3>
                <p>Manage {{ stats.totalEvents }} event attendees and schedules</p>
                <div class="action-badge action-badge-blue">{{ stats.pendingEvents }} pending</div>
              </a>

              <a routerLink="/admin/newsletter" class="action-card fade-in-up" style="animation-delay: 0.2s">
                <div class="action-icon action-icon-green">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8L10.89 13.26C11.5056 13.6583 12.1232 13.8574 12.7427 13.8574C13.3621 13.8574 13.9798 13.6583 14.5954 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Newsletter Subscribers</h3>
                <p>Manage {{ stats.totalSubscribers }} email subscribers</p>
                <div class="action-badge action-badge-green">{{ stats.totalSubscribers }} active</div>
              </a>

              <a routerLink="/" class="action-card fade-in-up" style="animation-delay: 0.3s">
                <div class="action-icon action-icon-orange">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9 18 9 16 12 16C15 16 15 18 15 21M9 21H15" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>View Website</h3>
                <p>Go to public-facing website homepage</p>
                <div class="action-badge action-badge-orange">Public Site</div>
              </a>
            </div>
          </div>
        </section>

        <!-- Charts Section -->
        <section *ngIf="!isLoading" class="charts-section">
          <h2 class="section-title">Analytics Overview</h2>
          
          <!-- Pie Charts Row -->
          <div class="pie-charts-grid">
            <!-- Inquiry Status Pie Chart -->
            <div class="chart-card fade-in-up">
              <div class="chart-header">
                <h3>Inquiry Status Distribution</h3>
              </div>
              <div class="chart-body">
                <div class="pie-chart-container">
                  <svg class="pie-chart" viewBox="0 0 200 200">
                    <!-- Background circle -->
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" stroke-width="40"/>
                    
                    <!-- New inquiries (blue) -->
                    <circle 
                      *ngIf="stats.newInquiries > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-blue)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.newInquiries, stats.totalInquiries) + ' ' + (502 - getPieSlice(stats.newInquiries, stats.totalInquiries))"
                      stroke-dashoffset="125.5"
                      class="pie-slice"
                      style="animation-delay: 0.2s"
                    />
                    
                    <!-- In Progress inquiries (orange) -->
                    <circle 
                      *ngIf="stats.inProgressInquiries > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-orange)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.inProgressInquiries, stats.totalInquiries) + ' ' + (502 - getPieSlice(stats.inProgressInquiries, stats.totalInquiries))"
                      [attr.stroke-dashoffset]="125.5 - getPieSlice(stats.newInquiries, stats.totalInquiries)"
                      class="pie-slice"
                      style="animation-delay: 0.4s"
                    />
                    
                    <!-- Completed inquiries (green) -->
                    <circle 
                      *ngIf="stats.completedInquiries > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-green)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.completedInquiries, stats.totalInquiries) + ' ' + (502 - getPieSlice(stats.completedInquiries, stats.totalInquiries))"
                      [attr.stroke-dashoffset]="125.5 - getPieSlice(stats.newInquiries, stats.totalInquiries) - getPieSlice(stats.inProgressInquiries, stats.totalInquiries)"
                      class="pie-slice"
                      style="animation-delay: 0.6s"
                    />
                    
                    <!-- Center text -->
                    <text x="100" y="95" text-anchor="middle" class="pie-center-value">{{ stats.totalInquiries }}</text>
                    <text x="100" y="112" text-anchor="middle" class="pie-center-label">Total</text>
                    
                    <!-- Gradients -->
                    <defs>
                      <linearGradient id="gradient-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#4facfe;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#00f2fe;stop-opacity:1" />
                      </linearGradient>
                      <linearGradient id="gradient-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#f59e0b;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
                      </linearGradient>
                      <linearGradient id="gradient-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#059669;stop-opacity:1" />
                      </linearGradient>
                      <linearGradient id="gradient-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
                      </linearGradient>
                      <linearGradient id="gradient-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#ef4444;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#dc2626;stop-opacity:1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div class="pie-legend">
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #4facfe, #00f2fe);"></span>
                      <span class="legend-label">New ({{ stats.newInquiries }})</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #f59e0b, #d97706);"></span>
                      <span class="legend-label">In Progress ({{ stats.inProgressInquiries }})</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #10b981, #059669);"></span>
                      <span class="legend-label">Completed ({{ stats.completedInquiries }})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Event Status Pie Chart -->
            <div class="chart-card fade-in-up" style="animation-delay: 0.1s">
              <div class="chart-header">
                <h3>Event Registration Status</h3>
              </div>
              <div class="chart-body">
                <div class="pie-chart-container">
                  <svg class="pie-chart" viewBox="0 0 200 200">
                    <!-- Background circle -->
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" stroke-width="40"/>
                    
                    <!-- Registered (blue) -->
                    <circle 
                      *ngIf="stats.registeredEvents > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-blue)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.registeredEvents, stats.totalEvents) + ' ' + (502 - getPieSlice(stats.registeredEvents, stats.totalEvents))"
                      stroke-dashoffset="125.5"
                      class="pie-slice"
                      style="animation-delay: 0.2s"
                    />
                    
                    <!-- Confirmed (green) -->
                    <circle 
                      *ngIf="stats.confirmedEvents > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-green)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.confirmedEvents, stats.totalEvents) + ' ' + (502 - getPieSlice(stats.confirmedEvents, stats.totalEvents))"
                      [attr.stroke-dashoffset]="125.5 - getPieSlice(stats.registeredEvents, stats.totalEvents)"
                      class="pie-slice"
                      style="animation-delay: 0.4s"
                    />
                    
                    <!-- Cancelled (red) -->
                    <circle 
                      *ngIf="stats.cancelledEvents > 0"
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke="url(#gradient-red)" 
                      stroke-width="40"
                      [attr.stroke-dasharray]="getPieSlice(stats.cancelledEvents, stats.totalEvents) + ' ' + (502 - getPieSlice(stats.cancelledEvents, stats.totalEvents))"
                      [attr.stroke-dashoffset]="125.5 - getPieSlice(stats.registeredEvents, stats.totalEvents) - getPieSlice(stats.confirmedEvents, stats.totalEvents)"
                      class="pie-slice"
                      style="animation-delay: 0.6s"
                    />
                    
                    <!-- Center text -->
                    <text x="100" y="95" text-anchor="middle" class="pie-center-value">{{ stats.totalEvents }}</text>
                    <text x="100" y="112" text-anchor="middle" class="pie-center-label">Total</text>
                  </svg>
                  <div class="pie-legend">
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #4facfe, #00f2fe);"></span>
                      <span class="legend-label">Registered ({{ stats.registeredEvents }})</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #10b981, #059669);"></span>
                      <span class="legend-label">Confirmed ({{ stats.confirmedEvents }})</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color" style="background: linear-gradient(135deg, #ef4444, #dc2626);"></span>
                      <span class="legend-label">Cancelled ({{ stats.cancelledEvents }})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bar Charts -->
          <div class="charts-grid">
            <!-- Inquiry Bar Chart -->
            <div class="chart-card fade-in-up" style="animation-delay: 0.2s">
              <div class="chart-header">
                <h3>Inquiry Status Breakdown</h3>
              </div>
              <div class="chart-body">
                <div class="simple-bar-chart">
                  <div class="bar-item">
                    <div class="bar-label">New</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-new" [style.width.%]="getPercentage(stats.newInquiries, stats.totalInquiries)">
                        <span class="bar-value">{{ stats.newInquiries }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="bar-item">
                    <div class="bar-label">In Progress</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-progress" [style.width.%]="getPercentage(stats.inProgressInquiries, stats.totalInquiries)">
                        <span class="bar-value">{{ stats.inProgressInquiries }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="bar-item">
                    <div class="bar-label">Completed</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-completed" [style.width.%]="getPercentage(stats.completedInquiries, stats.totalInquiries)">
                        <span class="bar-value">{{ stats.completedInquiries }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Event Bar Chart -->
            <div class="chart-card fade-in-up" style="animation-delay: 0.3s">
              <div class="chart-header">
                <h3>Event Status Breakdown</h3>
              </div>
              <div class="chart-body">
                <div class="simple-bar-chart">
                  <div class="bar-item">
                    <div class="bar-label">Registered</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-registered" [style.width.%]="getPercentage(stats.registeredEvents, stats.totalEvents)">
                        <span class="bar-value">{{ stats.registeredEvents }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="bar-item">
                    <div class="bar-label">Confirmed</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-confirmed" [style.width.%]="getPercentage(stats.confirmedEvents, stats.totalEvents)">
                        <span class="bar-value">{{ stats.confirmedEvents }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="bar-item">
                    <div class="bar-label">Cancelled</div>
                    <div class="bar-wrapper">
                      <div class="bar bar-cancelled" [style.width.%]="getPercentage(stats.cancelledEvents, stats.totalEvents)">
                        <span class="bar-value">{{ stats.cancelledEvents }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Summary Stats -->
          <div class="chart-card-wide fade-in-up" style="animation-delay: 0.4s">
            <div class="chart-header">
              <h3>Activity Summary</h3>
            </div>
            <div class="chart-body">
              <div class="summary-stats">
                <div class="summary-item summary-purple">
                  <div class="summary-icon">📋</div>
                  <div class="summary-content">
                    <p class="summary-label">Total Inquiries</p>
                    <p class="summary-value">{{ stats.totalInquiries }}</p>
                    <p class="summary-detail">{{ stats.newInquiries }} new, {{ stats.inProgressInquiries }} in progress</p>
                  </div>
                </div>
                <div class="summary-item summary-blue">
                  <div class="summary-icon">📅</div>
                  <div class="summary-content">
                    <p class="summary-label">Event Registrations</p>
                    <p class="summary-value">{{ stats.totalEvents }}</p>
                    <p class="summary-detail">{{ stats.confirmedEvents }} confirmed, {{ stats.pendingEvents }} pending</p>
                  </div>
                </div>
                <div class="summary-item summary-green">
                  <div class="summary-icon">📧</div>
                  <div class="summary-content">
                    <p class="summary-label">Newsletter Reach</p>
                    <p class="summary-value">{{ stats.totalSubscribers }}</p>
                    <p class="summary-detail">Active email subscribers</p>
                  </div>
                </div>
                <div class="summary-item summary-orange">
                  <div class="summary-icon">⭐</div>
                  <div class="summary-content">
                    <p class="summary-label">Satisfaction Score</p>
                    <p class="summary-value">{{ stats.avgSatisfaction || 'N/A' }}</p>
                    <p class="summary-detail">Average customer rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    /* Base Styles */
    .dashboard-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      padding-bottom: 3rem;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .dashboard-header {
      background: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      padding: 2rem 0;
      margin-bottom: 2rem;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .dashboard-title {
      font-size: 2.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 0.5rem 0;
      animation: slideInLeft 0.6s ease-out;
    }

    .dashboard-subtitle {
      color: #6b7280;
      font-size: 1.125rem;
      margin: 0;
      animation: slideInLeft 0.6s ease-out 0.1s backwards;
    }

    /* ANIMATED LOGOUT BUTTON */
    .btn-logout {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      color: #374151;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      animation: slideInRight 0.6s ease-out;
    }

    .btn-logout::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(220, 38, 38, 0.1);
      transform: translate(-50%, -50%);
      transition: width 0.6s, height 0.6s;
    }

    .btn-logout:hover::before {
      width: 300px;
      height: 300px;
    }

    .btn-logout:hover {
      background: #fee2e2;
      border-color: #dc2626;
      color: #dc2626;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
    }

    .btn-logout:active {
      transform: translateY(0);
    }

    .btn-logout svg {
      transition: transform 0.3s;
      position: relative;
      z-index: 1;
    }

    .btn-logout:hover svg {
      transform: translateX(4px);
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

    .stats-section {
      margin-bottom: 3rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    /* ANIMATED STAT CARDS */
    .stat-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      display: flex;
      align-items: flex-start;
      gap: 1.5rem;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border-left: 4px solid;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }

    .stat-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      transition: left 0.5s;
    }

    .stat-card:hover::before {
      left: 100%;
    }

    .stat-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
    }

    .stat-card:active {
      transform: translateY(-4px) scale(1.01);
    }

    .stat-card-purple { border-color: #667eea; }
    .stat-card-blue { border-color: #3b82f6; }
    .stat-card-green { border-color: #10b981; }
    .stat-card-orange { border-color: #f59e0b; }

    .stat-icon {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.3s;
    }

    .stat-card:hover .stat-icon {
      transform: rotate(10deg) scale(1.1);
    }

    .stat-card-purple .stat-icon {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
      color: #667eea;
    }

    .stat-card-blue .stat-icon {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
      color: #3b82f6;
    }

    .stat-card-green .stat-icon {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
      color: #10b981;
    }

    .stat-card-orange .stat-icon {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);
      color: #f59e0b;
    }

    .stat-icon svg {
      transition: transform 0.3s;
    }

    .stat-card:hover .stat-icon svg {
      transform: scale(1.2);
    }

    .stat-content {
      flex: 1;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #6b7280;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: color 0.3s;
    }

    .stat-card:hover .stat-label {
      color: #374151;
    }

    .stat-value {
      font-size: 2.5rem;
      font-weight: 900;
      color: #111827;
      margin: 0 0 0.5rem 0;
      line-height: 1;
      transition: transform 0.3s;
    }

    .stat-card:hover .stat-value {
      transform: scale(1.1);
    }

    .stat-change {
      font-size: 0.875rem;
      font-weight: 600;
      margin: 0;
      transition: transform 0.3s;
    }

    .stat-card:hover .stat-change {
      transform: translateX(4px);
    }

    .stat-change-positive {
      color: #10b981;
    }

    .section-title {
      font-size: 1.875rem;
      font-weight: 800;
      color: #111827;
      margin: 0 0 1.5rem 0;
      animation: fadeInDown 0.6s ease-out;
    }

    .actions-section {
      margin-bottom: 3rem;
    }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    /* SUPER ANIMATED ACTION CARDS */
    .action-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      display: block;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      border: 2px solid transparent;
    }

    .action-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      transition: left 0.6s;
    }

    .action-card:hover::before {
      left: 100%;
    }

    .action-card::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
      opacity: 0;
      transition: opacity 0.3s;
    }

    .action-card:hover::after {
      opacity: 1;
    }

    .action-card:hover {
      transform: translateY(-10px) scale(1.03);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
      border-color: rgba(102, 126, 234, 0.3);
    }

    .action-card:active {
      transform: translateY(-5px) scale(1.01);
    }

    .action-icon {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      position: relative;
      z-index: 1;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .action-card:hover .action-icon {
      transform: rotate(360deg) scale(1.2);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    }

    .action-icon-purple {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .action-icon-blue {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
    }

    .action-icon-green {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      color: white;
    }

    .action-icon-orange {
      background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
      color: white;
    }

    .action-icon svg {
      transition: transform 0.3s;
    }

    .action-card:hover .action-icon svg {
      transform: scale(1.3);
    }

    .action-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.75rem 0;
      position: relative;
      z-index: 1;
      transition: all 0.3s;
    }

    .action-card:hover h3 {
      color: #667eea;
      transform: translateX(8px);
    }

    .action-card p {
      color: #6b7280;
      font-size: 0.9375rem;
      margin: 0 0 1rem 0;
      line-height: 1.6;
      position: relative;
      z-index: 1;
      transition: all 0.3s;
    }

    .action-card:hover p {
      color: #374151;
      transform: translateX(4px);
    }

    .action-badge {
      display: inline-block;
      padding: 0.5rem 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 999px;
      font-size: 0.8125rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      position: relative;
      z-index: 1;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    }

    .action-card:hover .action-badge {
      transform: translateY(-4px) scale(1.1);
      box-shadow: 0 8px 16px rgba(102, 126, 234, 0.5);
    }

    .action-badge-blue {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      box-shadow: 0 2px 8px rgba(79, 172, 254, 0.3);
    }

    .action-card:hover .action-badge-blue {
      box-shadow: 0 8px 16px rgba(79, 172, 254, 0.5);
    }

    .action-badge-green {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      box-shadow: 0 2px 8px rgba(67, 233, 123, 0.3);
    }

    .action-card:hover .action-badge-green {
      box-shadow: 0 8px 16px rgba(67, 233, 123, 0.5);
    }

    .action-badge-orange {
      background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
      box-shadow: 0 2px 8px rgba(250, 112, 154, 0.3);
    }

    .action-card:hover .action-badge-orange {
      box-shadow: 0 8px 16px rgba(250, 112, 154, 0.5);
    }

    /* Charts Section */
    .charts-section {
      margin-bottom: 3rem;
    }

    .pie-charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .pie-chart-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }

    .pie-chart {
      width: 200px;
      height: 200px;
      transform: rotate(-90deg);
      transition: transform 0.3s;
    }

    .chart-card:hover .pie-chart {
      transform: rotate(-90deg) scale(1.05);
    }

    .pie-slice {
      transition: stroke-dasharray 1s ease-out, stroke-dashoffset 1s ease-out;
      animation: drawPie 1.5s ease-out backwards;
      cursor: pointer;
    }

    .pie-slice:hover {
      filter: brightness(1.2);
    }

    @keyframes drawPie {
      from {
        stroke-dasharray: 0 502;
      }
    }

    .pie-center-value {
      font-size: 2rem;
      font-weight: 900;
      fill: #111827;
      transform: rotate(90deg);
      transform-origin: center;
      transition: font-size 0.3s;
    }

    .pie-chart:hover .pie-center-value {
      font-size: 2.2rem;
    }

    .pie-center-label {
      font-size: 0.875rem;
      font-weight: 600;
      fill: #6b7280;
      transform: rotate(90deg);
      transform-origin: center;
    }

    .pie-legend {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      width: 100%;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem;
      border-radius: 8px;
      transition: all 0.3s;
      cursor: pointer;
    }

    .legend-item:hover {
      background: rgba(102, 126, 234, 0.05);
      transform: translateX(8px);
    }

    .legend-color {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      flex-shrink: 0;
      transition: transform 0.3s;
    }

    .legend-item:hover .legend-color {
      transform: rotate(45deg) scale(1.2);
    }

    .legend-label {
      font-size: 0.875rem;
      color: #6b7280;
      font-weight: 600;
      transition: color 0.3s;
    }

    .legend-item:hover .legend-label {
      color: #111827;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .chart-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .chart-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }

    .chart-card-wide {
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .chart-card-wide:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }

    .chart-header {
      padding: 1.5rem 2rem;
      border-bottom: 2px solid #f3f4f6;
    }

    .chart-header h3 {
      font-size: 1.125rem;
      font-weight: 700;
      color: #111827;
      margin: 0;
      transition: color 0.3s;
    }

    .chart-card:hover .chart-header h3 {
      color: #667eea;
    }

    .chart-body {
      padding: 2rem;
    }

    .simple-bar-chart {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .bar-item {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .bar-label {
      min-width: 100px;
      font-size: 0.875rem;
      font-weight: 600;
      color: #6b7280;
      transition: all 0.3s;
    }

    .bar-item:hover .bar-label {
      color: #111827;
      transform: translateX(-4px);
    }

    .bar-wrapper {
      flex: 1;
      background: #f3f4f6;
      border-radius: 8px;
      height: 40px;
      position: relative;
      overflow: hidden;
      transition: transform 0.3s;
    }

    .bar-item:hover .bar-wrapper {
      transform: scaleX(1.02);
    }

    .bar {
      height: 100%;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 1rem;
      transition: width 1s ease-out, transform 0.3s;
      min-width: 60px;
      position: relative;
      overflow: hidden;
    }

    .bar::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { left: -100%; }
      100% { left: 100%; }
    }

    .bar-item:hover .bar {
      transform: scaleY(1.1);
    }

    .bar-value {
      color: white;
      font-weight: 700;
      font-size: 0.875rem;
      position: relative;
      z-index: 1;
    }

    .bar-new {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    .bar-progress {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    }

    .bar-completed {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .bar-registered {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    .bar-confirmed {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .bar-cancelled {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    }

    .summary-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }

    .summary-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 12px;
      border-left: 4px solid;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
    }

    .summary-item:hover {
      transform: translateX(8px) scale(1.02);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .summary-purple {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
      border-color: #667eea;
    }

    .summary-blue {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%);
      border-color: #3b82f6;
    }

    .summary-green {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%);
      border-color: #10b981;
    }

    .summary-orange {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(217, 119, 6, 0.05) 100%);
      border-color: #f59e0b;
    }

    .summary-icon {
      font-size: 2.5rem;
      flex-shrink: 0;
      transition: transform 0.3s;
    }

    .summary-item:hover .summary-icon {
      transform: scale(1.2) rotate(10deg);
    }

    .summary-content {
      flex: 1;
    }

    .summary-label {
      font-size: 0.75rem;
      color: #6b7280;
      font-weight: 600;
      margin: 0 0 0.25rem 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: color 0.3s;
    }

    .summary-item:hover .summary-label {
      color: #374151;
    }

    .summary-value {
      font-size: 2rem;
      font-weight: 900;
      color: #111827;
      margin: 0 0 0.25rem 0;
      line-height: 1;
      transition: transform 0.3s;
    }

    .summary-item:hover .summary-value {
      transform: scale(1.1);
    }

    .summary-detail {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0;
      transition: all 0.3s;
    }

    .summary-item:hover .summary-detail {
      color: #374151;
      transform: translateX(4px);
    }

    /* Keyframe Animations */
    .fade-in-up {
      animation: fadeInUp 0.5s ease-out backwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }

    @media (max-width: 768px) {
      .stats-grid,
      .actions-grid {
        grid-template-columns: 1fr;
      }

      .charts-grid,
      .pie-charts-grid {
        grid-template-columns: 1fr;
      }

      .header-content {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }

      .dashboard-title {
        font-size: 2rem;
      }

      .summary-stats {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  isLoading = true;
  stats = {
    totalInquiries: 0,
    newInquiries: 0,
    inProgressInquiries: 0,
    completedInquiries: 0,
    totalEvents: 0,
    pendingEvents: 0,
    registeredEvents: 0,
    confirmedEvents: 0,
    cancelledEvents: 0,
    totalSubscribers: 0,
    avgSatisfaction: 0
  };

  constructor(
    private inquiryService: InquiryService,
    private eventService: EventService,
    private newsletterService: NewsletterService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.loadAllData();
  }

  loadAllData() {
    this.inquiryService.getAllInquiries().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          const inquiries = response.data || [];
          this.stats.totalInquiries = inquiries.length;
          this.stats.newInquiries = inquiries.filter((i: any) => i.status === 'new').length;
          this.stats.inProgressInquiries = inquiries.filter((i: any) => i.status === 'in_progress').length;
          this.stats.completedInquiries = inquiries.filter((i: any) => i.status === 'completed').length;
          
          const rated = inquiries.filter((i: any) => i.satisfactionRating);
          if (rated.length > 0) {
            const sum = rated.reduce((acc: number, i: any) => acc + i.satisfactionRating, 0);
            this.stats.avgSatisfaction = parseFloat((sum / rated.length).toFixed(1));
          }
        }
      },
      error: (error: any) => console.error('Error loading inquiries:', error)
    });

    this.eventService.getAllRegistrations().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          const events = response.data || [];
          this.stats.totalEvents = events.length;
          this.stats.pendingEvents = events.filter((e: any) => e.status === 'registered').length;
          this.stats.registeredEvents = events.filter((e: any) => e.status === 'registered').length;
          this.stats.confirmedEvents = events.filter((e: any) => e.status === 'confirmed').length;
          this.stats.cancelledEvents = events.filter((e: any) => e.status === 'cancelled').length;
        }
      },
      error: (error: any) => console.error('Error loading events:', error)
    });

    this.newsletterService.getAllSubscribers().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          const subscribers = response.data || [];
          this.stats.totalSubscribers = subscribers.length;
        }
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading newsletter subscribers:', error);
        this.isLoading = false;
      }
    });
  }

  getPercentage(value: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  }

  getPieSlice(value: number, total: number): number {
    if (total === 0) return 0;
    const circumference = 502; // 2 * π * r (r=80)
    return (value / total) * circumference;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }
}