import { Injectable, signal } from '@angular/core';

export type UserRole =
  | 'ADMIN'
  | 'EMPLOYEE'
  | 'CLIENT'
  | null;

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  role = signal<UserRole>(null);

  login(role: UserRole) {
    this.role.set(role);

    localStorage.setItem('role', role ?? '');
  }

  logout() {
    this.role.set(null);

    localStorage.removeItem('role');
  }

  loadRole() {
    const role = localStorage.getItem('role') as UserRole;

    if (role) {
      this.role.set(role);
    }
  }

  isAdmin() {
    return this.role() === 'ADMIN';
  }

  isEmployee() {
    return this.role() === 'EMPLOYEE';
  }

  isClient() {
    return this.role() === 'CLIENT';
  }
}