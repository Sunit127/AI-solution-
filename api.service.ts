import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://localhost:7290/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  get<T>(endpoint: string, requiresAuth: boolean = false): Observable<T> {
    const headers = requiresAuth ? this.getHeaders() : new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.get<T>(`${this.apiUrl}/${endpoint}`, { headers });
  }

  post<T>(endpoint: string, data: any, requiresAuth: boolean = false): Observable<T> {
    const headers = requiresAuth ? this.getHeaders() : new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<T>(`${this.apiUrl}/${endpoint}`, data, { headers });
  }

  put<T>(endpoint: string, data: any, requiresAuth: boolean = false): Observable<T> {
    const headers = requiresAuth ? this.getHeaders() : new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<T>(`${this.apiUrl}/${endpoint}`, data, { headers });
  }

  delete<T>(endpoint: string, requiresAuth: boolean = false): Observable<T> {
    const headers = requiresAuth ? this.getHeaders() : new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.delete<T>(`${this.apiUrl}/${endpoint}`, { headers });
  }
}