import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class Authentication {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  public login(user: User) {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/login`, user);
  }

  public register(user: User) {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/register`, user);
  }

  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  public getToken(): string {
    return this.storage.getItem('travlr-token') || '';
  }

  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp > Date.now() / 1000;
  }

  public getCurrentUser(): User | null {
    if (!this.isLoggedIn()) {
      return null;
    }

    const token = this.getToken();
    const payload = JSON.parse(atob(token.split('.')[1]));

    const user = new User();
    user.email = payload.email;
    user.name = payload.name;

    return user;
  }
}