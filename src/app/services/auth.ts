import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;
  private userRole = 'user'; // ou 'admin'

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    // Simulation - remplacez par votre vraie logique d'authentification
    if (email && password) {
      this.isAuthenticated = true;
      localStorage.setItem('auth_token', 'simulated-token');
      localStorage.setItem('user_role', this.userRole);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated = false;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || !!localStorage.getItem('auth_token');
  }

  isAdmin(): boolean {
    return localStorage.getItem('user_role') === 'admin';
  }
}