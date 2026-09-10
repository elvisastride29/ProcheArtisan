import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, User } from '../models';

const TOKEN_KEY = 'pa_token';
const USER_KEY = 'pa_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSignal = signal<User | null>(this.readUser());
  readonly user = this.userSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.userSignal() !== null);
  readonly role = computed(() => this.userSignal()?.role ?? null);

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
  ) {}

  token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(tap((res) => this.persist(res)));
  }

  registerClient(payload: Record<string, string>) {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/register/client`, payload)
      .pipe(tap((res) => this.persist(res)));
  }

  registerArtisan(payload: Record<string, string>) {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/register/artisan`, payload)
      .pipe(tap((res) => this.persist(res)));
  }

  forgotPassword(email: string) {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/auth/forgot-password`, { email });
  }

  validateResetToken(email: string, token: string) {
    return this.http.get<{ valid: boolean }>(`${environment.apiUrl}/auth/reset-password`, {
      params: { email, token },
    });
  }

  resetPassword(payload: { email: string; token: string; password: string; password_confirmation: string }) {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/auth/reset-password`, payload);
  }

  logout() {
    const token = this.token();
    const finish = () => {
      this.clearSession();
      void this.router.navigate(['/login']);
    };

    if (!token) {
      finish();
      return;
    }

    this.http.post(`${environment.apiUrl}/auth/logout`, {}).subscribe({
      next: finish,
      error: finish,
    });
  }

  sessionExpired(): void {
    if (!this.token() && !this.user()) {
      return;
    }
    this.clearSession();
    void this.router.navigate(['/login']);
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.userSignal.set(null);
  }

  refreshMe() {
    return this.http.get<{ user: User }>(`${environment.apiUrl}/auth/me`).pipe(
      tap((res) => {
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        this.userSignal.set(res.user);
      }),
    );
  }

  homeForRole(role = this.role()): string {
    switch (role) {
      case 'admin':
        return '/admin/dashboard';
      case 'artisan':
        return '/artisan/dashboard';
      case 'client':
        return '/client/dashboard';
      default:
        return '/';
    }
  }

  private persist(res: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    this.userSignal.set(res.user);
  }

  private readUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
