import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-inquiries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="inquiries-page">
      <div class="page-header">
        <div class="container">
          <h1 class="page-title">Contact Inquiries</h1>
          <p class="page-subtitle">Manage all customer inquiries and contact form submissions</p>
        </div>
      </div>

      <div class="container">
        <!-- Loading State -->
        <div *ngIf="isLoading" class="loading-container">
          <div class="spinner"></div>
          <p>Loading inquiries...</p>
        </div>

        <!-- Clickable Stats Cards -->
        <div *ngIf="!isLoading" class="stats-row">
          <div 
            class="stat-box stat-box-total clickable-card"
            [class.active]="activeFilter === 'all'"
            (click)="filterByStatus('all')"
          >
            <div class="stat-icon">📋</div>
            <div class="stat-content">
              <p class="stat-label">Total Inquiries</p>
              <p class="stat-value">{{ inquiries.length }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-new clickable-card"
            [class.active]="activeFilter === 'new'"
            (click)="filterByStatus('new')"
          >
            <div class="stat-icon">🆕</div>
            <div class="stat-content">
              <p class="stat-label">New</p>
              <p class="stat-value">{{ getCountByStatus('new') }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-progress clickable-card"
            [class.active]="activeFilter === 'in_progress'"
            (click)="filterByStatus('in_progress')"
          >
            <div class="stat-icon">⏳</div>
            <div class="stat-content">
              <p class="stat-label">In Progress</p>
              <p class="stat-value">{{ getCountByStatus('in_progress') }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-completed clickable-card"
            [class.active]="activeFilter === 'completed'"
            (click)="filterByStatus('completed')"
          >
            <div class="stat-icon">✅</div>
            <div class="stat-content">
              <p class="stat-label">Completed</p>
              <p class="stat-value">{{ getCountByStatus('completed') }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>
        </div>

        <!-- Active Filter Display -->
        <div *ngIf="!isLoading && activeFilter !== 'all'" class="active-filter-banner">
          <span class="filter-text">
            Showing: <strong>{{ getFilterLabel() }}</strong> inquiries
          </span>
          <button (click)="clearFilter()" class="btn-clear-filter">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Clear Filter
          </button>
        </div>

        <!-- Search Bar -->
        <div *ngIf="!isLoading" class="filter-bar">
          <div class="search-box">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="#6b7280" stroke-width="2"/>
              <path d="M14.5 14.5L19 19" stroke="#6b7280" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <input 
              type="text" 
              [(ngModel)]="searchTerm" 
              (ngModelChange)="applyFilters()"
              placeholder="Search by name, email, or company..."
              class="search-input"
            />
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!isLoading && filteredInquiries.length === 0" class="empty-state">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect width="80" height="80" rx="16" fill="#f3f4f6"/>
            <path d="M40 24V56M24 40H56" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <h3>No Inquiries Found</h3>
          <p>{{ searchTerm ? 'Try adjusting your search' : 'No inquiries match the selected filter' }}</p>
          <button *ngIf="activeFilter !== 'all'" (click)="clearFilter()" class="btn btn-primary" style="margin-top: 1rem;">
            Clear Filter
          </button>
        </div>

        <!-- Inquiries Table -->
        <div *ngIf="!isLoading && filteredInquiries.length > 0" class="inquiries-table-container">
          <div class="table-header-info">
            <p class="results-count">
              Showing <strong>{{ filteredInquiries.length }}</strong> of <strong>{{ inquiries.length }}</strong> inquiries
            </p>
          </div>

          <table class="inquiries-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Type</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let inquiry of filteredInquiries; let i = index" 
                  class="inquiry-row"
                  [@fadeInUp]="i">
                <td class="id-cell">#{{ inquiry.id }}</td>
                <td class="name-cell">
                  <div class="user-avatar-small">{{ getInitials(inquiry.name) }}</div>
                  <span>{{ inquiry.name }}</span>
                </td>
                <td class="email-cell">{{ inquiry.email }}</td>
                <td class="phone-cell">{{ inquiry.phone }}</td>
                <td class="company-cell">{{ inquiry.company || 'N/A' }}</td>
                <td class="type-cell">
                  <span class="type-badge">{{ formatType(inquiry.inquiryType) }}</span>
                </td>
                <td class="status-cell">
                  <select 
                    [(ngModel)]="inquiry.status" 
                    (change)="updateStatus(inquiry)"
                    class="status-select"
                    [class]="'status-' + inquiry.status"
                    [disabled]="isUpdatingStatus[inquiry.id]"
                  >
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>
                <td class="date-cell">{{ formatDate(inquiry.createdAt) }}</td>
                <td class="actions-cell">
                  <button 
                    (click)="viewDetails(inquiry)" 
                    class="btn-view" 
                    title="View Details"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M1 9C1 9 4 3 9 3C14 3 17 9 17 9C17 9 14 15 9 15C4 15 1 9 1 9Z" stroke="currentColor" stroke-width="2"/>
                      <circle cx="9" cy="9" r="2.5" stroke="currentColor" stroke-width="2"/>
                    </svg>
                  </button>
                  <button 
                    (click)="confirmDelete(inquiry)" 
                    class="btn-delete" 
                    title="Delete"
                    [disabled]="isDeletingInquiry[inquiry.id]"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M2 5H16M7 8V13M11 8V13M3 5L4 15C4 16.1046 4.89543 17 6 17H12C13.1046 17 14 16.1046 14 15L15 5M6 5V3C6 2.44772 6.44772 2 7 2H11C11.5523 2 12 2.44772 12 3V5" stroke="currentColor" stroke-width="2"/>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Back to Dashboard Button at Bottom -->
        <div class="bottom-actions">
          <button (click)="goToDashboard()" class="btn-back-bottom">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Back to Dashboard
          </button>
        </div>
      </div>

      <!-- Detail Modal -->
      <div *ngIf="selectedInquiry" class="modal-overlay" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()" [@modalSlide]>
          <div class="modal-header">
            <h2>Inquiry Details</h2>
            <button class="modal-close" (click)="closeModal()">×</button>
          </div>
          <div class="modal-body">
            <div class="detail-section">
              <h3>Contact Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <label>Name:</label>
                  <p>{{ selectedInquiry.name }}</p>
                </div>
                <div class="detail-item">
                  <label>Email:</label>
                  <p><a href="mailto:{{ selectedInquiry.email }}">{{ selectedInquiry.email }}</a></p>
                </div>
                <div class="detail-item">
                  <label>Phone:</label>
                  <p><a href="tel:{{ selectedInquiry.phone }}">{{ selectedInquiry.phone }}</a></p>
                </div>
                <div class="detail-item">
                  <label>Company:</label>
                  <p>{{ selectedInquiry.company || 'N/A' }}</p>
                </div>
                <div class="detail-item">
                  <label>Country:</label>
                  <p>{{ selectedInquiry.country || 'N/A' }}</p>
                </div>
                <div class="detail-item">
                  <label>Job Title:</label>
                  <p>{{ selectedInquiry.jobTitle || 'N/A' }}</p>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h3>Inquiry Details</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <label>Type:</label>
                  <p>{{ formatType(selectedInquiry.inquiryType) }}</p>
                </div>
                <div class="detail-item">
                  <label>Status:</label>
                  <p><span class="badge" [class]="'badge-' + selectedInquiry.status">{{ selectedInquiry.status }}</span></p>
                </div>
                <div class="detail-item">
                  <label>Submitted:</label>
                  <p>{{ formatDateTime(selectedInquiry.createdAt) }}</p>
                </div>
                <div class="detail-item" *ngIf="selectedInquiry.preferredDemoDate">
                  <label>Preferred Demo Date:</label>
                  <p>{{ formatDate(selectedInquiry.preferredDemoDate) }}</p>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h3>Message</h3>
              <div class="message-box">
                {{ selectedInquiry.jobDetails }}
              </div>
            </div>

            <div class="detail-section" *ngIf="selectedInquiry.satisfactionRating">
              <h3>Satisfaction Rating</h3>
              <div class="rating-display">
                <span class="stars">{{ getStars(selectedInquiry.satisfactionRating) }}</span>
                <span class="rating-value">{{ selectedInquiry.satisfactionRating }}/5</span>
              </div>
              <p *ngIf="selectedInquiry.satisfactionFeedback" class="feedback-text">
                "{{ selectedInquiry.satisfactionFeedback }}"
              </p>
            </div>
          </div>
          <div class="modal-footer">
            <button (click)="closeModal()" class="btn btn-secondary">Close</button>
            <a href="mailto:{{ selectedInquiry.email }}" class="btn btn-primary">Send Email</a>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div *ngIf="inquiryToDelete" class="modal-overlay" (click)="cancelDelete()">
        <div class="modal-content modal-small" (click)="$event.stopPropagation()" [@modalSlide]>
          <div class="modal-header">
            <h2>Confirm Delete</h2>
            <button class="modal-close" (click)="cancelDelete()">×</button>
          </div>
          <div class="modal-body">
            <p class="confirm-text">
              Are you sure you want to delete the inquiry from 
              <strong>{{ inquiryToDelete.name }}</strong> ({{ inquiryToDelete.email }})?
            </p>
            <p class="warning-text">This action cannot be undone.</p>
          </div>
          <div class="modal-footer">
            <button (click)="cancelDelete()" class="btn btn-secondary">Cancel</button>
            <button 
              (click)="deleteInquiry()" 
              class="btn btn-danger"
              [disabled]="isDeletingInquiry[inquiryToDelete.id]"
            >
              {{ isDeletingInquiry[inquiryToDelete.id] ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .inquiries-page {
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

    /* CLICKABLE STATS CARDS */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-box {
      background: white;
      padding: 1.75rem;
      border-radius: 16px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.08);
      display: flex;
      gap: 1rem;
      align-items: center;
      border-left: 4px solid;
      position: relative;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .clickable-card {
      cursor: pointer;
      user-select: none;
    }

    .clickable-card::before {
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

    .clickable-card:hover::before {
      opacity: 1;
    }

    .clickable-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    }

    .clickable-card.active {
      transform: translateY(-4px);
      box-shadow: 0 12px 32px rgba(102, 126, 234, 0.25);
      border-left-width: 6px;
    }

    .clickable-card.active::before {
      opacity: 1;
    }

    .card-indicator {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: transparent;
      transition: all 0.3s;
    }

    .clickable-card.active .card-indicator {
      background: #667eea;
      box-shadow: 0 0 8px rgba(102, 126, 234, 0.6);
    }

    .stat-box-total { border-color: #667eea; }
    .stat-box-new { border-color: #10b981; }
    .stat-box-progress { border-color: #f59e0b; }
    .stat-box-completed { border-color: #8b5cf6; }

    .stat-icon {
      font-size: 2.75rem;
      line-height: 1;
    }

    .stat-content {
      flex: 1;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0 0 0.5rem 0;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: 2.25rem;
      font-weight: 900;
      color: #111827;
      margin: 0;
      line-height: 1;
    }

    /* ACTIVE FILTER BANNER */
    .active-filter-banner {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .filter-text {
      font-size: 1.0625rem;
      font-weight: 500;
    }

    .filter-text strong {
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .btn-clear-filter {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.2);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 8px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.9375rem;
    }

    .btn-clear-filter:hover {
      background: rgba(255, 255, 255, 0.3);
      border-color: rgba(255, 255, 255, 0.5);
    }

    /* SEARCH BAR */
    .filter-bar {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 300px;
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: 0.875rem 1rem 0.875rem 3rem;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.2s;
    }

    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    /* TABLE */
    .table-header-info {
      padding: 1rem 1.5rem;
      background: white;
      border-radius: 12px 12px 0 0;
      border-bottom: 2px solid #f3f4f6;
    }

    .results-count {
      margin: 0;
      color: #6b7280;
      font-size: 0.9375rem;
    }

    .results-count strong {
      color: #111827;
      font-weight: 700;
    }

    .empty-state {
      text-align: center;
      padding: 5rem 2rem;
      background: white;
      border-radius: 12px;
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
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

    .inquiries-table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    .inquiries-table {
      width: 100%;
      border-collapse: collapse;
    }

    .inquiries-table thead {
      background: #f9fafb;
      border-bottom: 2px solid #e5e7eb;
    }

    .inquiries-table th {
      padding: 1.25rem 1rem;
      text-align: left;
      font-weight: 700;
      color: #374151;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .inquiries-table td {
      padding: 1.25rem 1rem;
      border-bottom: 1px solid #f3f4f6;
    }

    .inquiry-row {
      transition: all 0.2s;
      animation: fadeInUp 0.3s ease-out backwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .inquiry-row:hover {
      background: #f9fafb;
    }

    .id-cell {
      font-weight: 600;
      color: #6b7280;
    }

    .name-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-weight: 600;
    }

    .user-avatar-small {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.875rem;
      flex-shrink: 0;
    }

    .email-cell {
      color: #667eea;
    }

    .type-badge {
      display: inline-block;
      padding: 0.375rem 0.875rem;
      background: #ede9fe;
      color: #7c3aed;
      border-radius: 999px;
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .status-select {
      padding: 0.5rem 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .status-select:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .status-new { background: #dbeafe; color: #1e40af; border-color: #1e40af; }
    .status-in_progress { background: #fef3c7; color: #92400e; border-color: #92400e; }
    .status-completed { background: #d1fae5; color: #065f46; border-color: #065f46; }
    .status-closed { background: #e5e7eb; color: #374151; border-color: #374151; }

    .date-cell {
      color: #6b7280;
      font-size: 0.875rem;
    }

    .actions-cell {
      display: flex;
      gap: 0.5rem;
    }

    .btn-view,
    .btn-delete {
      padding: 0.5rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-view {
      background: #ede9fe;
      color: #7c3aed;
    }

    .btn-view:hover {
      background: #ddd6fe;
      transform: scale(1.1);
    }

    .btn-delete {
      background: #fee2e2;
      color: #dc2626;
    }

    .btn-delete:hover:not(:disabled) {
      background: #fecaca;
      transform: scale(1.1);
    }

    .btn-delete:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* BOTTOM BUTTON */
    .bottom-actions {
      display: flex;
      justify-content: center;
      padding: 3rem 0 2rem;
    }

    .btn-back-bottom {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
      border-radius: 12px;
      color: white;
      font-weight: 700;
      font-size: 1.0625rem;
      cursor: pointer;
      transition: all 0.3s;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .btn-back-bottom:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
    }

    .btn-back-bottom svg {
      transition: transform 0.2s;
    }

    .btn-back-bottom:hover svg {
      transform: translateX(-4px);
    }

    /* MODALS */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 2rem;
      animation: fadeIn 0.2s ease-out;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      max-width: 800px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      animation: modalSlide 0.3s ease-out;
    }

    @keyframes modalSlide {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-small {
      max-width: 500px;
    }

    .modal-header {
      padding: 2rem;
      border-bottom: 2px solid #f3f4f6;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-header h2 {
      margin: 0;
      font-size: 1.75rem;
      font-weight: 800;
    }

    .modal-close {
      background: none;
      border: none;
      font-size: 2rem;
      cursor: pointer;
      color: #6b7280;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      transition: all 0.2s;
    }

    .modal-close:hover {
      background: #f3f4f6;
      color: #111827;
      transform: rotate(90deg);
    }

    .modal-body {
      padding: 2rem;
    }

    .detail-section {
      margin-bottom: 2rem;
    }

    .detail-section:last-child {
      margin-bottom: 0;
    }

    .detail-section h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: #111827;
    }

    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }

    .detail-item label {
      display: block;
      font-size: 0.875rem;
      font-weight: 700;
      color: #6b7280;
      margin-bottom: 0.25rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .detail-item p {
      margin: 0;
      color: #111827;
      font-size: 1rem;
    }

    .detail-item a {
      color: #667eea;
      text-decoration: none;
    }

    .detail-item a:hover {
      text-decoration: underline;
    }

    .message-box {
      background: #f9fafb;
      padding: 1.5rem;
      border-radius: 12px;
      border-left: 4px solid #667eea;
      line-height: 1.7;
      color: #374151;
    }

    .rating-display {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .stars {
      font-size: 1.75rem;
      color: #fbbf24;
    }

    .rating-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111827;
    }

    .feedback-text {
      background: #f9fafb;
      padding: 1rem;
      border-radius: 8px;
      font-style: italic;
      color: #374151;
    }

    .confirm-text {
      font-size: 1.125rem;
      color: #374151;
      margin-bottom: 1rem;
    }

    .warning-text {
      color: #dc2626;
      font-weight: 600;
      margin: 0;
    }

    .modal-footer {
      padding: 1.5rem 2rem;
      border-top: 2px solid #f3f4f6;
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      border: none;
      font-size: 1rem;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      text-decoration: none;
      display: inline-block;
    }

    .btn-primary:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .btn-danger {
      background: #dc2626;
      color: white;
    }

    .btn-danger:hover:not(:disabled) {
      background: #b91c1c;
    }

    .btn-danger:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .badge-new { background: #dbeafe; color: #1e40af; }
    .badge-in_progress { background: #fef3c7; color: #92400e; }
    .badge-completed { background: #d1fae5; color: #065f46; }
    .badge-closed { background: #e5e7eb; color: #374151; }

    @media (max-width: 768px) {
      .stats-row {
        grid-template-columns: 1fr;
      }

      .filter-bar {
        flex-direction: column;
      }

      .search-box {
        min-width: 100%;
      }

      .active-filter-banner {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .btn-clear-filter {
        width: 100%;
        justify-content: center;
      }

      .inquiries-table-container {
        overflow-x: auto;
      }

      .table-header-info {
        text-align: center;
      }

      .modal-content {
        margin: 1rem;
      }

      .detail-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
  animations: [
    // Animation triggers removed for simplicity - animations are in CSS
  ]
})
export class InquiriesComponent implements OnInit {
  inquiries: any[] = [];
  filteredInquiries: any[] = [];
  selectedInquiry: any = null;
  inquiryToDelete: any = null;
  isLoading = true;
  searchTerm = '';
  activeFilter: string = 'all';
  isUpdatingStatus: { [key: number]: boolean } = {};
  isDeletingInquiry: { [key: number]: boolean } = {};

  constructor(
    private inquiryService: InquiryService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadInquiries();
  }

  goToDashboard() {
    this.router.navigate(['/admin/dashboard']);
  }

  loadInquiries() {
    this.isLoading = true;
    this.inquiryService.getAllInquiries().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          this.inquiries = response.data || [];
          this.applyFilters();
          console.log('✅ Loaded inquiries:', this.inquiries.length);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Error loading inquiries:', error);
        this.toastr.error('Failed to load inquiries', 'Error');
        this.isLoading = false;
      }
    });
  }

  filterByStatus(status: string) {
    this.activeFilter = status;
    this.applyFilters();
    
    // Show toast notification
    const filterLabel = this.getFilterLabel();
    this.toastr.info(`Showing ${filterLabel} inquiries`, 'Filter Applied');
  }

  clearFilter() {
    this.activeFilter = 'all';
    this.searchTerm = '';
    this.applyFilters();
    this.toastr.success('All filters cleared', 'Filters Reset');
  }

  applyFilters() {
    this.filteredInquiries = this.inquiries.filter(inquiry => {
      // Apply status filter
      const matchesStatus = this.activeFilter === 'all' || inquiry.status === this.activeFilter;
      
      // Apply search filter
      const matchesSearch = !this.searchTerm || 
        inquiry.name?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        inquiry.email?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        inquiry.company?.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesStatus && matchesSearch;
    });
  }

  getFilterLabel(): string {
    switch (this.activeFilter) {
      case 'new': return 'New';
      case 'in_progress': return 'In Progress';
      case 'completed': return 'Completed';
      case 'closed': return 'Closed';
      default: return 'All';
    }
  }

  getCountByStatus(status: string): number {
    return this.inquiries.filter(i => i.status === status).length;
  }

  updateStatus(inquiry: any) {
    this.isUpdatingStatus[inquiry.id] = true;
    
    this.inquiryService.updateInquiryStatus(inquiry.id, inquiry.status).subscribe({
      next: (response: any) => {
        if (response && response.success) {
          this.toastr.success('Status updated successfully', 'Success');
          // Reapply filters to update counts
          this.applyFilters();
        }
        this.isUpdatingStatus[inquiry.id] = false;
      },
      error: (error) => {
        console.error('Error updating status:', error);
        this.toastr.error('Failed to update status', 'Error');
        this.isUpdatingStatus[inquiry.id] = false;
        this.loadInquiries();
      }
    });
  }

  viewDetails(inquiry: any) {
    this.selectedInquiry = inquiry;
  }

  closeModal() {
    this.selectedInquiry = null;
  }

  confirmDelete(inquiry: any) {
    this.inquiryToDelete = inquiry;
  }

  cancelDelete() {
    this.inquiryToDelete = null;
  }

  deleteInquiry() {
    if (!this.inquiryToDelete) return;

    const inquiryId = this.inquiryToDelete.id;
    this.isDeletingInquiry[inquiryId] = true;

    this.inquiryService.deleteInquiry(inquiryId).subscribe({
      next: (response: any) => {
        if (response && response.success) {
          this.toastr.success('Inquiry deleted successfully', 'Success');
          this.inquiryToDelete = null;
          this.loadInquiries();
        }
        this.isDeletingInquiry[inquiryId] = false;
      },
      error: (error) => {
        console.error('Error deleting inquiry:', error);
        this.toastr.error('Failed to delete inquiry', 'Error');
        this.isDeletingInquiry[inquiryId] = false;
      }
    });
  }

  getInitials(name: string): string {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  formatType(type: string): string {
    if (!type) return 'N/A';
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  formatDate(date: any): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  formatDateTime(date: any): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}