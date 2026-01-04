import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { EventRegistration } from '../../../core/models/event.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-event-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="events-page">
      <div class="page-header">
        <div class="container">
          <div class="header-content">
            <div>
              <h1 class="page-title">Event Registrations</h1>
              <p class="page-subtitle">Manage all event registrations and attendee information</p>
            </div>
            <button (click)="loadEvents()" class="btn-refresh" [disabled]="isLoading">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="currentColor"/>
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div class="container">
        <!-- Loading State -->
        <div *ngIf="isLoading" class="loading-container">
          <div class="spinner"></div>
          <p>Loading event registrations...</p>
        </div>

        <!-- Stats Row -->
        <div *ngIf="!isLoading" class="stats-row">
          <div class="stat-box" [class.active]="activeFilter === 'all'" (click)="filterByStatus('all')">
            <div class="stat-icon">📋</div>
            <div class="stat-content">
              <p class="stat-label">Total Registrations</p>
              <p class="stat-value">{{ events.length }}</p>
            </div>
          </div>

          <div class="stat-box" [class.active]="activeFilter === 'registered'" (click)="filterByStatus('registered')">
            <div class="stat-icon">🎫</div>
            <div class="stat-content">
              <p class="stat-label">Registered</p>
              <p class="stat-value">{{ getCountByStatus('registered') }}</p>
            </div>
          </div>

          <div class="stat-box" [class.active]="activeFilter === 'confirmed'" (click)="filterByStatus('confirmed')">
            <div class="stat-icon">✅</div>
            <div class="stat-content">
              <p class="stat-label">Confirmed</p>
              <p class="stat-value">{{ getCountByStatus('confirmed') }}</p>
            </div>
          </div>

          <div class="stat-box" [class.active]="activeFilter === 'cancelled'" (click)="filterByStatus('cancelled')">
            <div class="stat-icon">❌</div>
            <div class="stat-content">
              <p class="stat-label">Cancelled</p>
              <p class="stat-value">{{ getCountByStatus('cancelled') }}</p>
            </div>
          </div>
        </div>

        <!-- Active Filter Banner -->
        <div *ngIf="!isLoading && activeFilter !== 'all'" class="filter-banner">
          <span>Showing: <strong>{{ getFilterLabel() }}</strong> registrations</span>
          <button (click)="clearFilter()" class="btn-clear">Clear Filter</button>
        </div>

        <!-- Search Bar -->
        <div *ngIf="!isLoading" class="search-bar">
          <input 
            type="text" 
            [(ngModel)]="searchTerm" 
            (ngModelChange)="onSearch()"
            placeholder="Search by name, email, or company..."
            class="search-input"
          />
        </div>

        <!-- Empty State -->
        <div *ngIf="!isLoading && filteredEvents.length === 0" class="empty-state">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="35" stroke="#e5e7eb" stroke-width="4"/>
            <path d="M40 25V45M40 52.5V55" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <h3>No Event Registrations Found</h3>
          <p *ngIf="searchTerm">Try adjusting your search terms</p>
          <p *ngIf="!searchTerm && activeFilter !== 'all'">No registrations with "{{ activeFilter }}" status</p>
          <p *ngIf="!searchTerm && activeFilter === 'all'">Event registrations will appear here once users register</p>
        </div>

        <!-- Events Table -->
        <div *ngIf="!isLoading && filteredEvents.length > 0" class="events-table-container">
          <table class="events-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Attendee</th>
                <th>Event</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Dietary</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let event of filteredEvents">
                <td class="id-cell">#{{ event.id }}</td>
                <td>
                  <div class="attendee-info">
                    <div class="attendee-avatar">{{ getInitials(event.name) }}</div>
                    <div>
                      <div class="attendee-name">{{ event.name }}</div>
                      <div class="attendee-email">{{ event.email }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="event-info">
                    <div class="event-title">{{ event.eventName }}</div>
                    <div class="event-date">{{ event.eventDate }}</div>
                  </div>
                </td>
                <td>{{ event.company || 'N/A' }}</td>
                <td>{{ event.phone }}</td>
                <td>
                  <span *ngIf="event.dietaryRequirements" class="dietary-badge">
                    {{ event.dietaryRequirements }}
                  </span>
                  <span *ngIf="!event.dietaryRequirements" class="text-muted">None</span>
                </td>
                <td>{{ formatDate(event.registrationDate) }}</td>
                <td>
                  <span class="badge badge-{{ event.status }}">{{ event.status }}</span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button (click)="viewDetails(event)" class="btn-action btn-view" title="View Details">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3C4.5 3 1.5 5.5 1 8c.5 2.5 3.5 5 7 5s6.5-2.5 7-5c-.5-2.5-3.5-5-7-5z" stroke="currentColor" stroke-width="1.5"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.5"/>
                      </svg>
                    </button>
                    <button (click)="editStatus(event)" class="btn-action btn-edit" title="Edit Status">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M11.5 2.5l2 2L6 12H4v-2l7.5-7.5z" stroke="currentColor" stroke-width="1.5"/>
                      </svg>
                    </button>
                    <button (click)="deleteEvent(event)" class="btn-action btn-delete" title="Delete">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 5h10M5 5V3h6v2M6 7v5M10 7v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- View Details Modal -->
    <div class="modal-overlay" *ngIf="showDetailsModal" (click)="closeDetailsModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Registration Details</h2>
          <button class="modal-close" (click)="closeDetailsModal()">×</button>
        </div>
        <div class="modal-body" *ngIf="selectedEvent">
          <div class="detail-group">
            <label>Attendee Name</label>
            <p>{{ selectedEvent.name }}</p>
          </div>
          <div class="detail-group">
            <label>Email</label>
            <p>{{ selectedEvent.email }}</p>
          </div>
          <div class="detail-group">
            <label>Phone</label>
            <p>{{ selectedEvent.phone }}</p>
          </div>
          <div class="detail-group">
            <label>Company</label>
            <p>{{ selectedEvent.company || 'Not specified' }}</p>
          </div>
          <div class="detail-group">
            <label>Event</label>
            <p>{{ selectedEvent.eventName }}</p>
          </div>
          <div class="detail-group">
            <label>Event Date</label>
            <p>{{ selectedEvent.eventDate }}</p>
          </div>
          <div class="detail-group">
            <label>Dietary Requirements</label>
            <p>{{ selectedEvent.dietaryRequirements || 'None' }}</p>
          </div>
          <div class="detail-group">
            <label>Registration Date</label>
            <p>{{ formatDate(selectedEvent.registrationDate) }}</p>
          </div>
          <div class="detail-group">
            <label>Status</label>
            <span class="badge badge-{{ selectedEvent.status }}">{{ selectedEvent.status }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Status Modal -->
    <div class="modal-overlay" *ngIf="showStatusModal" (click)="closeStatusModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Update Registration Status</h2>
          <button class="modal-close" (click)="closeStatusModal()">×</button>
        </div>
        <div class="modal-body" *ngIf="selectedEvent">
          <p class="modal-subtitle">Update status for: <strong>{{ selectedEvent.name }}</strong></p>
          <div class="form-group">
            <label>Current Status</label>
            <span class="badge badge-{{ selectedEvent.status }}">{{ selectedEvent.status }}</span>
          </div>
          <div class="form-group">
            <label>New Status</label>
            <select [(ngModel)]="newStatus" class="form-control">
              <option value="registered">Registered</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="attended">Attended</option>
            </select>
          </div>
          <div class="modal-actions">
            <button (click)="closeStatusModal()" class="btn btn-secondary">Cancel</button>
            <button (click)="updateStatus()" class="btn btn-primary" [disabled]="isUpdating">
              <span *ngIf="!isUpdating">Update Status</span>
              <span *ngIf="isUpdating">Updating...</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .events-page {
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

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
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

    .btn-refresh {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-refresh:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .btn-refresh:disabled {
      opacity: 0.6;
      cursor: not-allowed;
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
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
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
      cursor: pointer;
      transition: all 0.2s;
      border: 2px solid transparent;
    }

    .stat-box:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .stat-box.active {
      border-color: #667eea;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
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

    .filter-banner {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .btn-clear {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 1px solid rgba(255,255,255,0.3);
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }

    .btn-clear:hover {
      background: rgba(255,255,255,0.3);
    }

    .search-bar {
      margin-bottom: 2rem;
    }

    .search-input {
      width: 100%;
      padding: 1rem 1.5rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.2s;
    }

    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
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

    .events-table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .events-table {
      width: 100%;
      border-collapse: collapse;
    }

    .events-table thead {
      background: #f9fafb;
    }

    .events-table th {
      padding: 1rem;
      text-align: left;
      font-weight: 700;
      color: #374151;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 2px solid #e5e7eb;
    }

    .events-table td {
      padding: 1.25rem 1rem;
      border-bottom: 1px solid #f3f4f6;
    }

    .events-table tbody tr:hover {
      background: #f9fafb;
    }

    .id-cell {
      font-weight: 700;
      color: #667eea;
    }

    .attendee-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .attendee-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.875rem;
    }

    .attendee-name {
      font-weight: 700;
      color: #111827;
    }

    .attendee-email {
      font-size: 0.875rem;
      color: #6b7280;
    }

    .event-info {
      max-width: 200px;
    }

    .event-title {
      font-weight: 600;
      color: #111827;
      margin-bottom: 0.25rem;
    }

    .event-date {
      font-size: 0.875rem;
      color: #6b7280;
    }

    .dietary-badge {
      background: #fef3c7;
      color: #92400e;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .text-muted {
      color: #9ca3af;
      font-style: italic;
    }

    .badge {
      display: inline-block;
      padding: 0.375rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }

    .badge-registered { background: #dbeafe; color: #1e40af; }
    .badge-confirmed { background: #d1fae5; color: #065f46; }
    .badge-cancelled { background: #fee2e2; color: #991b1b; }
    .badge-attended { background: #e0e7ff; color: #3730a3; }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .btn-action {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .btn-view {
      background: #dbeafe;
      color: #1e40af;
    }

    .btn-view:hover {
      background: #bfdbfe;
    }

    .btn-edit {
      background: #fef3c7;
      color: #92400e;
    }

    .btn-edit:hover {
      background: #fde68a;
    }

    .btn-delete {
      background: #fee2e2;
      color: #991b1b;
    }

    .btn-delete:hover {
      background: #fecaca;
    }

    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 2rem;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      padding: 2rem;
      border-bottom: 2px solid #f3f4f6;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-header h2 {
      font-size: 1.5rem;
      font-weight: 800;
      color: #111827;
      margin: 0;
    }

    .modal-close {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: #f3f4f6;
      color: #6b7280;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .modal-close:hover {
      background: #e5e7eb;
      color: #374151;
    }

    .modal-body {
      padding: 2rem;
    }

    .modal-subtitle {
      color: #6b7280;
      margin-bottom: 1.5rem;
    }

    .detail-group {
      margin-bottom: 1.5rem;
    }

    .detail-group label {
      display: block;
      font-weight: 600;
      color: #6b7280;
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .detail-group p {
      margin: 0;
      color: #111827;
      font-size: 1rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      font-weight: 600;
      color: #374151;
      margin-bottom: 0.5rem;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.2s;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .modal-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }

    .btn {
      flex: 1;
      padding: 0.875rem 1.5rem;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      border: none;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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
      color: #374151;
    }

    @media (max-width: 1024px) {
      .events-table-container {
        overflow-x: auto;
      }

      .events-table {
        min-width: 1000px;
      }
    }
  `]
})
export class EventManagementComponent implements OnInit {
  events: EventRegistration[] = [];
  filteredEvents: EventRegistration[] = [];
  isLoading = true;
  searchTerm = '';
  activeFilter = 'all';
  showDetailsModal = false;
  showStatusModal = false;
  selectedEvent: EventRegistration | null = null;
  newStatus = '';
  isUpdating = false;

  constructor(
    private eventService: EventService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {
    this.isLoading = true;
    console.log('📅 Loading event registrations...');

    this.eventService.getAllRegistrations().subscribe({
      next: (response: any) => {
        console.log('📅 Response received:', response);
        
        if (response && response.success) {
          this.events = response.data || [];
          this.filteredEvents = [...this.events];
          console.log(`✅ Loaded ${this.events.length} event registrations`);
          this.toastr.success(`Loaded ${this.events.length} registrations`, 'Success');
        } else {
          console.error('❌ Response not successful:', response);
          this.toastr.error('Failed to load registrations', 'Error');
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ Error loading events:', error);
        this.toastr.error('Failed to load event registrations', 'Error');
        this.isLoading = false;
      }
    });
  }

  onSearch() {
    if (!this.searchTerm) {
      this.applyFilter();
      return;
    }

    const term = this.searchTerm.toLowerCase();
    let filtered = this.events.filter(e =>
      e.name?.toLowerCase().includes(term) ||
      e.email?.toLowerCase().includes(term) ||
      e.company?.toLowerCase().includes(term)
    );

    if (this.activeFilter !== 'all') {
      filtered = filtered.filter(e => e.status === this.activeFilter);
    }

    this.filteredEvents = filtered;
  }

  filterByStatus(status: string) {
    this.activeFilter = status;
    this.applyFilter();
  }

  applyFilter() {
    if (this.activeFilter === 'all') {
      this.filteredEvents = [...this.events];
    } else {
      this.filteredEvents = this.events.filter(e => e.status === this.activeFilter);
    }

    if (this.searchTerm) {
      this.onSearch();
    }
  }

  clearFilter() {
    this.activeFilter = 'all';
    this.applyFilter();
  }

  getFilterLabel(): string {
    return this.activeFilter.charAt(0).toUpperCase() + this.activeFilter.slice(1);
  }

  getCountByStatus(status: string): number {
    return this.events.filter(e => e.status === status).length;
  }

  getInitials(name: string): string {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  formatDate(date: any): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  viewDetails(event: EventRegistration) {
    this.selectedEvent = event;
    this.showDetailsModal = true;
  }

  closeDetailsModal() {
    this.showDetailsModal = false;
    this.selectedEvent = null;
  }

  editStatus(event: EventRegistration) {
    this.selectedEvent = event;
    this.newStatus = event.status || 'registered';
    this.showStatusModal = true;
  }

  closeStatusModal() {
    this.showStatusModal = false;
    this.selectedEvent = null;
    this.newStatus = '';
  }

  updateStatus() {
    if (!this.selectedEvent || !this.newStatus) return;

    this.isUpdating = true;

    this.eventService.updateRegistrationStatus(this.selectedEvent.id!, this.newStatus).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.toastr.success('Status updated successfully', 'Success');
          this.loadEvents();
          this.closeStatusModal();
        } else {
          this.toastr.error('Failed to update status', 'Error');
        }
        this.isUpdating = false;
      },
      error: (error) => {
        console.error('Error updating status:', error);
        this.toastr.error('Failed to update status', 'Error');
        this.isUpdating = false;
      }
    });
  }

  deleteEvent(event: EventRegistration) {
    if (!confirm(`Are you sure you want to delete registration for ${event.name}?`)) {
      return;
    }

    this.eventService.deleteRegistration(event.id!).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.toastr.success('Registration deleted successfully', 'Success');
          this.loadEvents();
        } else {
          this.toastr.error('Failed to delete registration', 'Error');
        }
      },
      error: (error) => {
        console.error('Error deleting registration:', error);
        this.toastr.error('Failed to delete registration', 'Error');
      }
    });
  }
}