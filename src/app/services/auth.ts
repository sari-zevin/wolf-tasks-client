import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';
import { AuthStore } from '../stores/auth.store';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
constructor(
  private http: HttpClient,
  private authStore: AuthStore  
) { }

  private apiUrl = environment.apiUrl+'/auth';

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response=>this.authStore.setAuth(response.user, response.token))
    );
  }

    register(credentials: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, credentials).pipe(
      tap(response=>this.authStore.setAuth(response.user, response.token))
    );
  }

  logout(): void {
    this.authStore.clearAuth();
  }

  isLoggedIn(): boolean {
    return this.authStore.isLoggedIn();
  }
}