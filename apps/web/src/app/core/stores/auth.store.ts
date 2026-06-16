import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../services/api.service';
import { AuthTokens, JwtPayload } from '@neavyinventory/shared';

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  businessId?: string;
  branchId?: string;
  business?: { id: string; name: string };
}

interface AuthResponse {
  user: UserProfile;
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private api = inject(ApiService);
  private router = inject(Router);

  private readonly _user = signal<UserProfile | null>(null);
  private readonly _accessToken = signal<string | null>(null);
  private readonly _refreshToken = signal<string | null>(null);
  private readonly _loading = signal(false);

  readonly user = this._user.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly isAuthenticated = computed(() => !!this._accessToken());
  readonly fullName = computed(() => {
    const u = this._user();
    return u ? `${u.firstName} ${u.lastName}` : '';
  });

  constructor() {
    this.loadFromStorage();
  }

  getAccessToken(): string | null {
    return this._accessToken();
  }

  getRefreshToken(): string | null {
    return this._refreshToken();
  }

  async login(email: string, password: string): Promise<void> {
    this._loading.set(true);
    try {
      const res = await firstValueFrom(
        this.api.post<AuthResponse>('/auth/login', { email, password }),
      );
      this.setSession(res);
      await this.router.navigate(['/app/dashboard']);
    } finally {
      this._loading.set(false);
    }
  }

  async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    businessName: string;
    phone?: string;
  }): Promise<void> {
    this._loading.set(true);
    try {
      const res = await firstValueFrom(
        this.api.post<AuthResponse>('/auth/register', data),
      );
      this.setSession(res);
      await this.router.navigate(['/app/dashboard']);
    } finally {
      this._loading.set(false);
    }
  }

  async refreshTokens(): Promise<boolean> {
    const refreshToken = this._refreshToken();
    if (!refreshToken) return false;

    try {
      const res = await firstValueFrom(
        this.api.post<AuthTokens>('/auth/refresh', { refreshToken }),
      );
      this._accessToken.set(res.accessToken);
      this._refreshToken.set(res.refreshToken);
      this.persist();
      return true;
    } catch {
      this.logout();
      return false;
    }
  }

  async logout(): Promise<void> {
    const refreshToken = this._refreshToken();
    if (refreshToken) {
      try {
        await firstValueFrom(this.api.post('/auth/logout', { refreshToken }));
      } catch { /* ignore */ }
    }
    this.clearSession();
    await this.router.navigate(['/auth/login']);
  }

  private setSession(res: AuthResponse): void {
    this._user.set(res.user);
    this._accessToken.set(res.accessToken);
    this._refreshToken.set(res.refreshToken);
    this.persist();
  }

  private clearSession(): void {
    this._user.set(null);
    this._accessToken.set(null);
    this._refreshToken.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('neavy_auth');
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      'neavy_auth',
      JSON.stringify({
        user: this._user(),
        accessToken: this._accessToken(),
        refreshToken: this._refreshToken(),
      }),
    );
  }

  private loadFromStorage(): void {
    if (typeof localStorage === 'undefined') return;
    const stored = localStorage.getItem('neavy_auth');
    if (!stored) return;
    try {
      const data = JSON.parse(stored);
      this._user.set(data.user);
      this._accessToken.set(data.accessToken);
      this._refreshToken.set(data.refreshToken);
    } catch {
      this.clearSession();
    }
  }
}
