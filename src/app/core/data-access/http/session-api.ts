import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { AtlasUser } from '../../models';
import { API_BASE_URL, apiUrl } from './api-config';
import type { ApiResponse } from './api-types';
import { isCsrfRejected } from './problem-details';

/** The backend's session endpoints outside `/api/v1` (atlas-microservices bff-session.md §3); not in the snapshot. */
export const AUTH_PATHS = {
  login: '/api/auth/login',
  signup: '/api/auth/signup',
  logout: '/api/auth/logout',
} as const;

/** `POST /api/auth/logout` (bff-session.md §3.3): Entra's end-session URL, or `null` without an IdP session. */
interface LogoutResponse {
  readonly logoutUrl: string | null;
}

/** HTTP adapter for the browser session: `GET /me` and the BFF logout. */
@Injectable({ providedIn: 'root' })
export class AtlasSessionApi {
  private readonly http = inject(HttpClient);
  private readonly base = inject(API_BASE_URL);

  /** The signed-in user; fails with `reason: 'unauthorized'` without a session. Also sets a fresh `XSRF-TOKEN`. */
  async me(): Promise<AtlasUser> {
    const me = await firstValueFrom(this.http.get<ApiResponse<'Me'>>(apiUrl(this.base, 'me')));
    return { displayName: me?.displayName ?? null };
  }

  /**
   * Ends the backend session and returns where the browser goes next. A rejected XSRF token (an old cookie) is
   * renewed through `/me` and the logout sent once more; logout is idempotent.
   */
  async logout(): Promise<string | null> {
    try {
      return await this.postLogout();
    } catch (error) {
      if (!(error instanceof HttpErrorResponse && isCsrfRejected(error))) {
        throw error;
      }
      await this.me().catch(() => undefined);
      return this.postLogout();
    }
  }

  private async postLogout(): Promise<string | null> {
    const response = await firstValueFrom(
      this.http.post<LogoutResponse | null>(AUTH_PATHS.logout, null),
    );
    return response?.logoutUrl ?? null;
  }
}
