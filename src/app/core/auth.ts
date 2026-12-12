
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  email: string;
  firstName: string;
  lastName: string;
  role: unknown[];
}

export interface ApiResponse<T> {
  data: T;
  error: unknown | null;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly baseUrl = 'http://localhost:1414/auth';

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.http.post<ApiResponse<LoginResponse>>(
      `${this.baseUrl}/login`,
      credentials
    );
  }
}
