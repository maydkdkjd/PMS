import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'   // makes it available everywhere
})
export class AuthService {
  private role: string = 'GUEST';

  constructor() {}

  // Set user role after login
  setRole(role: string) {
    this.role = role;
    localStorage.setItem('role', role); // persist across refresh
  }

  // Get current role
  getRole(): string {
    return localStorage.getItem('role') || this.role;
  }

  // Clear role on logout
  logout() {
    this.role = 'GUEST';
    localStorage.removeItem('role');
  }
}
