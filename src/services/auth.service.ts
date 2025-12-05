import { Injectable, signal, WritableSignal, computed } from '@angular/core';
import { User } from '../types';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser: WritableSignal<User | null> = signal(null);
  token: WritableSignal<string | null> = signal(null);

  isAuthenticated = computed(() => this.currentUser() !== null);
  isSeller = computed(() => this.currentUser()?.role === 'seller');

  constructor(private router: Router) {
    this.loadAuthState();
  }

  private loadAuthState(): void {
    const storedUser = localStorage.getItem('currentUser');
    const storedToken = localStorage.getItem('jwt_token');

    if (storedUser && storedToken) {
      this.currentUser.set(JSON.parse(storedUser));
      this.token.set(storedToken);
    }
  }

  async login(username: string, password: string): Promise<boolean> {
    // Simulate API call
    return new Promise(resolve => {
      setTimeout(() => {
        // Simple mock login logic
        if (username === 'buyer' && password === 'password') {
          const user: User = { id: '1', username: 'buyer', email: 'buyer@example.com', role: 'buyer' };
          const token = 'mock_jwt_buyer_token';
          this.setAuthState(user, token);
          resolve(true);
        } else if (username === 'seller' && password === 'password') {
          const user: User = { id: '2', username: 'seller', email: 'seller@example.com', role: 'seller' };
          const token = 'mock_jwt_seller_token';
          this.setAuthState(user, token);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 500);
    });
  }

  async register(username: string, password: string, email: string, role: 'buyer' | 'seller'): Promise<boolean> {
    // Simulate API call
    return new Promise(resolve => {
      setTimeout(() => {
        // Simple mock registration logic (assuming unique usernames for simplicity)
        if (username === 'buyer' || username === 'seller') {
          resolve(false); // Username already taken (mock)
          return;
        }

        const newUser: User = { id: `user_${Date.now()}`, username, email, role };
        const newToken = `mock_jwt_${role}_${Date.now()}_token`;
        this.setAuthState(newUser, newToken);
        resolve(true);
      }, 500);
    });
  }

  logout(): void {
    this.currentUser.set(null);
    this.token.set(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('jwt_token');
    this.router.navigate(['/login']);
  }

  private setAuthState(user: User, token: string): void {
    this.currentUser.set(user);
    this.token.set(token);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('jwt_token', token);
  }
}