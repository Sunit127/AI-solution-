import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NewsletterSubscriber {
  id?: number;
  email: string;
  status?: string;
  subscribedAt?: Date;
  createdAt?: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class NewsletterService {
  private apiUrl = 'https://localhost:7290/api/Newsletter';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    const token = localStorage.getItem('auth_token');
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  subscribe(email: string): Observable<ApiResponse<any>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<ApiResponse<any>>(this.apiUrl, { email }, { headers });
  }

  getAllSubscribers(): Observable<ApiResponse<NewsletterSubscriber[]>> {
    return this.http.get<ApiResponse<NewsletterSubscriber[]>>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  getSubscriberById(id: number): Observable<ApiResponse<NewsletterSubscriber>> {
    return this.http.get<ApiResponse<NewsletterSubscriber>>(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders()
    });
  }

  deleteSubscriber(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders()
    });
  }

  updateSubscriberStatus(id: number, status: string): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(
      `${this.apiUrl}/${id}/status`,
      { status },
      { headers: this.getHeaders() }
    );
  }
}