import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EventRegistration } from '../models/event.model';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'https://localhost:7290/api/EventRegistration';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token'); // ✅ FIXED!
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  }

  registerForEvent(registration: EventRegistration): Observable<ApiResponse<EventRegistration>> {
    console.log('🎫 Registering for event:', registration);
    return this.http.post<ApiResponse<EventRegistration>>(
      this.apiUrl,
      registration,
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }
    );
  }

  getAllRegistrations(): Observable<ApiResponse<EventRegistration[]>> {
    console.log('🎫 Getting all registrations');
    return this.http.get<ApiResponse<EventRegistration[]>>(
      this.apiUrl,
      { headers: this.getHeaders() }
    );
  }

  getRegistrationById(id: number): Observable<ApiResponse<EventRegistration>> {
    return this.http.get<ApiResponse<EventRegistration>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  updateRegistrationStatus(id: number, status: string): Observable<ApiResponse<any>> {
    console.log(`🎫 Updating registration ${id} status to:`, status);
    return this.http.put<ApiResponse<any>>(
      `${this.apiUrl}/${id}/status`,
      { status },
      { headers: this.getHeaders() }
    );
  }

  deleteRegistration(id: number): Observable<ApiResponse<any>> {
    console.log(`🎫 Deleting registration:`, id);
    return this.http.delete<ApiResponse<any>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }
}