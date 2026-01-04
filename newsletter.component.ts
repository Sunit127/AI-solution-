import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NewsletterService } from '../../../core/services/newsletter.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="newsletter-page">
      <div class="page-header">
        <div class="container">
          <h1 class="page-title">Newsletter Subscribers</h1>
          <p class="page-subtitle">Manage all email subscribers and newsletter distribution</p>
        </div>
      </div>

      <div class="container">
        <div *ngIf="isLoading" class="loading-container">
          <div class="spinner"></div>
          <p>Loading subscribers...</p>
        </div>

        <div *ngIf="!isLoading" class="stats-row">
          <div 
            class="stat-box stat-box-total clickable-card"
            [class.active]="activeFilter === 'all'"
            (click)="filterByStatus('all')"
          >
            <div class="stat-icon">📧</div>
            <div class="stat-content">
              <p class="stat-label">Total Subscribers</p>
              <p class="stat-value">{{ subscribers.length }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-active clickable-card"
            [class.active]="activeFilter === 'active'"
            (click)="filterByStatus('active')"
          >
            <div class="stat-icon">✅</div>
            <div class="stat-content">
              <p class="stat-label">Active</p>
              <p class="stat-value">{{ getCountByStatus('active') }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-recent clickable-card"
            [class.active]="activeFilter === 'recent'"
            (click)="filterByStatus('recent')"
          >
            <div class="stat-icon">🆕</div>
            <div class="stat-content">
              <p class="stat-label">This Month</p>
              <p class="stat-value">{{ getRecentCount() }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>

          <div 
            class="stat-box stat-box-inactive clickable-card"
            [class.active]="activeFilter === 'inactive'"
            (click)="filterByStatus('inactive')"
          >
            <div class="stat-icon">⏸️</div>
            <div class="stat-content">
              <p class="stat-label">Inactive</p>
              <p class="stat-value">{{ getCountByStatus('inactive') }}</p>
            </div>
            <div class="card-indicator"></div>
          </div>
        </div>

        <div *ngIf="!isLoading && activeFilter !== 'all'" class="active-filter-banner">
          <span class="filter-text">
            Showing: <strong>{{ getFilterLabel() }}</strong> subscribers
          </span>
          <button (click)="clearFilter()" class="btn-clear-filter">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Clear Filter
          </button>
        </div>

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
              placeholder="Search by email..."
              class="search-input"
            />
          </div>
        </div>

        <div *ngIf="!isLoading && filteredSubscribers.length === 0" class="empty-state">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect width="80" height="80" rx="16" fill="#f3f4f6"/>
            <path d="M16 28L40 44L64 28M16 28V56C16 58.2091 17.7909 60 20 60H60C62.2091 60 64 58.2091 64 56V28M16 28L40 12L64 28" stroke="#9ca3af" stroke-width="4"/>
          </svg>
          <h3>No Subscribers Found</h3>
          <p>{{ searchTerm ? 'Try adjusting your search' : 'No subscribers match the selected filter' }}</p>
          <button *ngIf="activeFilter !== 'all'" (click)="clearFilter()" class="btn btn-primary" style="margin-top: 1rem;">
            Clear Filter
          </button>
        </div>

        <div *ngIf="!isLoading && filteredSubscribers.length > 0" class="subscribers-container">
          <div class="table-header-info">
            <p class="results-count">
              Showing <strong>{{ filteredSubscribers.length }}</strong> of <strong>{{ subscribers.length }}</strong> subscribers
            </p>
          </div>

          <div class="subscribers-grid">
            <div *ngFor="let subscriber of filteredSubscribers; let i = index" 
                 class="subscriber-card"
                 [style.animation-delay]="(i * 0.03) + 's'">
              <div class="subscriber-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8L10.89 13.26C11.5056 13.6583 12.1232 13.8574 12.7427 13.8574C13.3621 13.8574 13.9798 13.6583 14.5954 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="subscriber-info">
                <div class="subscriber-email">{{ subscriber.email }}</div>
                <div class="subscriber-meta">
                  <span class="subscriber-date">{{ formatDate(subscriber.subscribedAt || subscriber.createdAt) }}</span>
                  <span class="subscriber-status" [class.status-active]="subscriber.status === 'active'">
                    {{ subscriber.status || 'active' }}
                  </span>
                </div>
              </div>
              <div class="subscriber-actions">
                <button 
                  (click)="copyEmail(subscriber.email)" 
                  class="btn-icon" 
                  title="Copy Email"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M5 5V3C5 1.89543 5.89543 1 7 1H15C16.1046 1 17 1.89543 17 3V11C17 12.1046 16.1046 13 15 13H13M3 7H11C12.1046 7 13 7.89543 13 9V15C13 16.1046 12.1046 17 11 17H3C1.89543 17 1 16.1046 1 15V9C1 7.89543 1.89543 7 3 7Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
                <button 
                  (click)="viewDetails(subscriber)" 
                  class="btn-icon" 
                  title="View Details"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M1 9C1 9 4 3 9 3C14 3 17 9 17 9C17 9 14 15 9 15C4 15 1 9 1 9Z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="9" cy="9" r="2.5" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
                <button 
                  (click)="confirmDelete(subscriber)" 
                  class="btn-icon btn-delete" 
                  title="Delete"
                  [disabled]="isDeletingSubscriber[subscriber.id!]"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M2 5H16M7 8V13M11 8V13M3 5L4 15C4 16.1046 4.89543 17 6 17H12C13.1046 17 14 16.1046 14 15L15 5M6 5V3C6 2.44772 6.44772 2 7 2H11C11.5523 2 12 2.44772 12 3V5" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="bottom-actions">
          <button (click)="goToDashboard()" class="btn-back-bottom">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Back to Dashboard
          </button>
        </div>
      </div>

      <div *ngIf="selectedSubscriber" class="modal-overlay" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Subscriber Details</h2>
            <button class="modal-close" (click)="closeModal()">×</button>
          </div>
          <div class="modal-body">
            <div class="detail-section">
              <h3>Subscriber Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <label>Email:</label>
                  <p><a href="mailto:{{ selectedSubscriber.email }}">{{ selectedSubscriber.email }}</a></p>
                </div>
                <div class="detail-item">
                  <label>Status:</label>
                  <p><span class="badge" [class]="'badge-' + (selectedSubscriber.status || 'active')">{{ selectedSubscriber.status || 'active' }}</span></p>
                </div>
                <div class="detail-item">
                  <label>Subscribed On:</label>
                  <p>{{ formatDateTime(selectedSubscriber.subscribedAt || selectedSubscriber.createdAt) }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button (click)="closeModal()" class="btn btn-secondary">Close</button>
            <a href="mailto:{{ selectedSubscriber.email }}" class="btn btn-primary">Send Email</a>
          </div>
        </div>
      </div>

      <div *ngIf="subscriberToDelete" class="modal-overlay" (click)="cancelDelete()">
        <div class="modal-content modal-small" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Confirm Delete</h2>
            <button class="modal-close" (click)="cancelDelete()">×</button>
          </div>
          <div class="modal-body">
            <p class="confirm-text">
              Are you sure you want to delete the subscriber 
              <strong>{{ subscriberToDelete.email }}</strong>?
            </p>
            <p class="warning-text">This action cannot be undone.</p>
          </div>
          <div class="modal-footer">
            <button (click)="cancelDelete()" class="btn btn-secondary">Cancel</button>
            <button 
              (click)="deleteSubscriber()" 
              class="btn btn-danger"
              [disabled]="isDeletingSubscriber[subscriberToDelete.id!]"
            >
              {{ isDeletingSubscriber[subscriberToDelete.id!] ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .newsletter-page { min-height: 100vh; background: #f9fafb; padding-bottom: 3rem; }
    .page-header { background: white; border-bottom: 2px solid #e5e7eb; padding: 2.5rem 0; margin-bottom: 2rem; }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 2rem; }
    .page-title { font-size: 2.5rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; }
    .page-subtitle { color: #6b7280; font-size: 1.125rem; margin: 0; }
    .loading-container { text-align: center; padding: 4rem; }
    .spinner { width: 60px; height: 60px; border: 4px solid #e5e7eb; border-top-color: #43e97b; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 1rem; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-box { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); display: flex; align-items: center; gap: 1rem; transition: all 0.3s; cursor: pointer; border: 2px solid transparent; position: relative; }
    .stat-box:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
    .stat-box.active { border-color: #43e97b; box-shadow: 0 4px 16px rgba(67,233,123,0.2); }
    .stat-box.active .card-indicator { opacity: 1; }
    .card-indicator { position: absolute; top: 0.75rem; right: 0.75rem; width: 8px; height: 8px; background: #43e97b; border-radius: 50%; opacity: 0; transition: opacity 0.3s; }
    .stat-icon { font-size: 2rem; min-width: 50px; text-align: center; }
    .stat-content { flex: 1; }
    .stat-label { font-size: 0.75rem; color: #6b7280; font-weight: 600; margin: 0 0 0.25rem 0; text-transform: uppercase; letter-spacing: 0.5px; }
    .stat-value { font-size: 2rem; font-weight: 800; color: #111827; margin: 0; line-height: 1; }
    .active-filter-banner { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between; animation: slideDown 0.3s ease-out; }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
    .filter-text { font-size: 0.9375rem; }
    .btn-clear-filter { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 6px; color: white; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .btn-clear-filter:hover { background: rgba(255,255,255,0.3); }
    .filter-bar { margin-bottom: 2rem; }
    .search-box { position: relative; max-width: 500px; }
    .search-icon { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
    .search-input { width: 100%; padding: 0.875rem 1rem 0.875rem 3rem; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 0.9375rem; transition: all 0.2s; }
    .search-input:focus { outline: none; border-color: #43e97b; box-shadow: 0 0 0 3px rgba(67,233,123,0.1); }
    .empty-state { text-align: center; padding: 4rem 2rem; background: white; border-radius: 12px; animation: fadeIn 0.5s; }
    .empty-state svg { margin: 0 auto 1.5rem; }
    .empty-state h3 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0 0 0.5rem 0; }
    .empty-state p { color: #6b7280; font-size: 1rem; margin: 0; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .table-header-info { margin-bottom: 1rem; }
    .results-count { color: #6b7280; font-size: 0.9375rem; margin: 0; }
    .subscribers-grid { display: grid; gap: 1rem; }
    .subscriber-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); display: flex; align-items: center; gap: 1.5rem; transition: all 0.3s; border: 2px solid transparent; animation: fadeInUp 0.5s backwards; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    .subscriber-card:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.12); border-color: #43e97b; }
    .subscriber-icon { width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .subscriber-info { flex: 1; min-width: 0; }
    .subscriber-email { font-size: 1rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .subscriber-meta { display: flex; align-items: center; gap: 1rem; }
    .subscriber-date { font-size: 0.875rem; color: #6b7280; }
    .subscriber-status { padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; background: #e5e7eb; color: #6b7280; }
    .subscriber-status.status-active { background: #d1fae5; color: #065f46; }
    .subscriber-actions { display: flex; gap: 0.5rem; }
    .btn-icon { width: 36px; height: 36px; border-radius: 8px; border: 2px solid #e5e7eb; background: white; color: #6b7280; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
    .btn-icon:hover { background: #f9fafb; border-color: #43e97b; color: #43e97b; }
    .btn-icon.btn-delete:hover { border-color: #dc2626; color: #dc2626; background: #fee2e2; }
    .btn-icon:disabled { opacity: 0.5; cursor: not-allowed; }
    .bottom-actions { text-align: center; margin-top: 3rem; }
    .btn-back-bottom { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.875rem 2rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s; }
    .btn-back-bottom:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(102,126,234,0.3); }
    .btn-back-bottom svg { transition: transform 0.3s; }
    .btn-back-bottom:hover svg { transform: translateX(-4px); }
    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; animation: fadeIn 0.2s; }
    .modal-content { background: white; border-radius: 16px; width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; animation: slideDown 0.3s; }
    .modal-small { max-width: 450px; }
    .modal-header { padding: 1.5rem 2rem; border-bottom: 2px solid #f3f4f6; display: flex; align-items: center; justify-content: space-between; }
    .modal-header h2 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
    .modal-close { width: 36px; height: 36px; border-radius: 8px; border: none; background: #f3f4f6; color: #6b7280; font-size: 1.5rem; cursor: pointer; transition: all 0.2s; }
    .modal-close:hover { background: #e5e7eb; color: #111827; }
    .modal-body { padding: 2rem; }
    .detail-section h3 { font-size: 1.125rem; font-weight: 600; color: #111827; margin: 0 0 1rem 0; }
    .detail-grid { display: grid; gap: 1rem; }
    .detail-item label { display: block; font-size: 0.875rem; color: #6b7280; font-weight: 600; margin-bottom: 0.25rem; }
    .detail-item p { font-size: 1rem; color: #111827; margin: 0; }
    .detail-item a { color: #43e97b; text-decoration: none; }
    .detail-item a:hover { text-decoration: underline; }
    .badge { display: inline-block; padding: 0.375rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .badge-active { background: #d1fae5; color: #065f46; }
    .badge-inactive { background: #fee2e2; color: #991b1b; }
    .confirm-text { font-size: 1rem; color: #111827; margin: 0 0 1rem 0; }
    .warning-text { font-size: 0.875rem; color: #dc2626; margin: 0; }
    .modal-footer { padding: 1.5rem 2rem; border-top: 2px solid #f3f4f6; display: flex; gap: 1rem; justify-content: flex-end; }
    .btn { padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s; text-decoration: none; display: inline-block; }
    .btn-primary { background: #43e97b; color: white; border: none; }
    .btn-primary:hover { background: #38d46a; }
    .btn-secondary { background: #f3f4f6; color: #6b7280; border: none; }
    .btn-secondary:hover { background: #e5e7eb; color: #111827; }
    .btn-danger { background: #dc2626; color: white; border: none; }
    .btn-danger:hover { background: #b91c1c; }
    .btn-danger:disabled { opacity: 0.5; cursor: not-allowed; }
    @media (max-width: 768px) {
      .stats-row { grid-template-columns: 1fr; }
      .subscriber-card { flex-direction: column; align-items: flex-start; }
      .subscriber-actions { width: 100%; justify-content: flex-end; }
      .active-filter-banner { flex-direction: column; gap: 1rem; }
      .modal-content { width: 95%; }
    }
  `]
})
export class NewsletterComponent implements OnInit {
  subscribers: any[] = [];
  filteredSubscribers: any[] = [];
  selectedSubscriber: any = null;
  subscriberToDelete: any = null;
  isLoading = true;
  searchTerm = '';
  activeFilter: string = 'all';
  isDeletingSubscriber: { [key: number]: boolean } = {};

  constructor(
    private newsletterService: NewsletterService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadSubscribers();
  }

  loadSubscribers() {
    this.isLoading = true;
    this.newsletterService.getAllSubscribers().subscribe({
      next: (response: any) => {
        console.log('Newsletter API Response:', response);
        if (response && response.success && response.data) {
          this.subscribers = response.data;
          this.applyFilters();
          console.log('Loaded subscribers:', this.subscribers);
        } else {
          console.warn('API returned no data');
          this.subscribers = [];
          this.filteredSubscribers = [];
        }
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading subscribers:', error);
        this.toastr.error('Failed to load subscribers', 'Error');
        this.subscribers = [];
        this.filteredSubscribers = [];
        this.isLoading = false;
      }
    });
  }

  filterByStatus(status: string) {
    this.activeFilter = status;
    this.applyFilters();
    const filterLabel = this.getFilterLabel();
    this.toastr.info(`Showing ${filterLabel} subscribers`, 'Filter Applied');
  }

  clearFilter() {
    this.activeFilter = 'all';
    this.searchTerm = '';
    this.applyFilters();
    this.toastr.success('All filters cleared', 'Filters Reset');
  }

  applyFilters() {
    this.filteredSubscribers = this.subscribers.filter(subscriber => {
      const matchesStatus = this.getStatusMatch(subscriber);
      const matchesSearch = !this.searchTerm || 
        subscriber.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  getStatusMatch(subscriber: any): boolean {
    if (this.activeFilter === 'all') return true;
    if (this.activeFilter === 'active') return (subscriber.status || 'active') === 'active';
    if (this.activeFilter === 'inactive') return subscriber.status === 'inactive';
    if (this.activeFilter === 'recent') {
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
      const subDate = new Date(subscriber.subscribedAt || subscriber.createdAt);
      return subDate >= oneMonthAgo;
    }
    return true;
  }

  getFilterLabel(): string {
    switch (this.activeFilter) {
      case 'active': return 'Active';
      case 'inactive': return 'Inactive';
      case 'recent': return 'Recent (This Month)';
      default: return 'All';
    }
  }

  getCountByStatus(status: string): number {
    return this.subscribers.filter(s => (s.status || 'active') === status).length;
  }

  getRecentCount(): number {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return this.subscribers.filter(s => {
      const subDate = new Date(s.subscribedAt || s.createdAt);
      return subDate >= oneMonthAgo;
    }).length;
  }

  copyEmail(email: string) {
    navigator.clipboard.writeText(email).then(() => {
      this.toastr.success('Email copied to clipboard!', 'Success');
    });
  }

  viewDetails(subscriber: any) {
    this.selectedSubscriber = subscriber;
  }

  closeModal() {
    this.selectedSubscriber = null;
  }

  confirmDelete(subscriber: any) {
    this.subscriberToDelete = subscriber;
  }

  cancelDelete() {
    this.subscriberToDelete = null;
  }

  deleteSubscriber() {
    if (!this.subscriberToDelete) return;

    const subscriberId = this.subscriberToDelete.id;
    this.isDeletingSubscriber[subscriberId] = true;

    this.newsletterService.deleteSubscriber(subscriberId).subscribe({
      next: (response: any) => {
        if (response && response.success) {
          this.toastr.success('Subscriber deleted successfully', 'Success');
          this.subscriberToDelete = null;
          this.loadSubscribers();
        }
        this.isDeletingSubscriber[subscriberId] = false;
      },
      error: (error: any) => {
        console.error('Error deleting subscriber:', error);
        this.toastr.error('Failed to delete subscriber', 'Error');
        this.isDeletingSubscriber[subscriberId] = false;
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/admin/dashboard']);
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
}