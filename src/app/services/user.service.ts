import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, delay, catchError } from 'rxjs/operators';
import { User, AuthUser } from '../models/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  private customUsers: User[] = [];
  private nextId = 100;

  constructor(private http: HttpClient) {}

  // --- Auth ---
  login(username: string, password: string, role: string): boolean {
    const creds: Record<string, { pass: string; role: string }> = {
      admin: { pass: '1234', role: 'admin' },
      user:  { pass: '1234', role: 'user' },
    };
    const c = creds[username];
    if (c && c.pass === password && c.role === role) {
      const session: AuthUser = {
        username,
        role,
        token: 'tok_' + Math.random().toString(36).slice(2),
      };
      localStorage.setItem('rm_session', JSON.stringify(session));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('rm_session');
  }

  getSession(): AuthUser | null {
    const raw = localStorage.getItem('rm_session');
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getSession();
  }

  getRole(): string {
    return this.getSession()?.role ?? '';
  }

  // --- API Users ---
  getUsers(): Observable<User[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      delay(2000),
      map(users =>
        users.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          city: u.address.city,
          role: 'user',
        }))
      ),
      catchError(err => throwError(() => new Error('Failed to fetch users: ' + err.message)))
    );
  }

  // --- Custom CRUD Users ---
  getCustomUsers(): User[] {
    return [...this.customUsers];
  }

  addUser(user: Omit<User, 'id'>): User {
    const newUser: User = { id: this.nextId++, ...user };
    this.customUsers.push(newUser);
    return newUser;
  }

  updateUser(id: number, data: Partial<User>): User | null {
    const idx = this.customUsers.findIndex(u => u.id === id);
    if (idx === -1) return null;
    this.customUsers[idx] = { ...this.customUsers[idx], ...data };
    return this.customUsers[idx];
  }

  deleteUser(id: number): boolean {
    const idx = this.customUsers.findIndex(u => u.id === id);
    if (idx === -1) return false;
    this.customUsers.splice(idx, 1);
    return true;
  }
}
