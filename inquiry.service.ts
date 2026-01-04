import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Inquiry, ApiResponse } from '../models/inquiry.model';

@Injectable({
  providedIn: 'root'
})
export class InquiryService {
  private apiUrl = 'https://localhost:7290/api/Inquiry';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  createInquiry(inquiry: Inquiry): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(
      this.apiUrl,
      inquiry,
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }
    );
  }

  getAllInquiries(): Observable<ApiResponse<Inquiry[]>> {
    return this.http.get<ApiResponse<Inquiry[]>>(
      this.apiUrl,
      { headers: this.getHeaders() }
    );
  }

  getInquiryById(id: number): Observable<ApiResponse<Inquiry>> {
    return this.http.get<ApiResponse<Inquiry>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  updateInquiryStatus(id: number, status: string): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(
      `${this.apiUrl}/${id}/status`,
      { status },
      { headers: this.getHeaders() }
    );
  }

  deleteInquiry(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  submitSatisfaction(id: number, rating: number, feedback: string): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(
      `${this.apiUrl}/${id}/satisfaction`,
      { rating, feedback },
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }
    );
  }
}