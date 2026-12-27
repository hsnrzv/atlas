import { DOCUMENT, Injectable, InjectionToken, computed, inject, signal } from '@angular/core';
import type { AtlasUser } from '../../models';
import { ATLAS_ENVIRONMENT } from '../../config/atlas-environment';
import { SIGN_IN } from '../../layout/navigation';
import { AUTH_PATHS, AtlasSessionApi } from '../http/session-api';

export type { AtlasUser } from '../../models';

/** Full-page navigation (sign-in, Entra's logout); a token so tests can observe it without leaving the page. */
export const AUTH_REDIRECT = new InjectionToken<(url: string) => void>('AUTH_REDIRECT', {
  providedIn: 'root',
  factory: () => {
    const view = inject(DOCUMENT).defaultView;
    return (url: string) => view?.location.assign(url);
  },
});

const RETURN_TO_MAX = 512;

/**
 * `value` if it is a path of this app that sign-in may return to, else `null`. The backend applies the same rules
 * and falls back to `/` (atlas-microservices bff-session.md §3.1); `/sign-in` itself is never a target.
 */
export function returnToPath(value: unknown): string | null {
  if (
    typeof value !== 'string' ||
    value.length > RETURN_TO_MAX ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    value.startsWith('/api/') ||
    // eslint-disable-next-line no-control-regex
    /[\\\s\u0000-\u001f\u007f]/.test(value) ||
    value === SIGN_IN.path ||
    value.startsWith(`${SIGN_IN.path}?`) ||
    value.startsWith(`${SIGN_IN.path}/`)
  ) {
    return null;
  }
  return value;
}

/** `/api/auth/login` or `/api/auth/signup`, with `returnTo` unless it is missing, invalid or `/` (the default). */
export function authUrl(path: string, returnTo: unknown): string {
  const target = returnToPath(returnTo);
  return target && target !== '/' ? `${path}?returnTo=${encodeURIComponent(target)}` : path;
}

/** `disabled`: the build has auth off (F4-5 flag); `unknown`: `/me` not answered yet, or failed without a `401`. */
export type SessionStatus = 'disabled' | 'unknown' | 'signed-in' | 'signed-out';

/**
 * The browser session (F4-5, F9-4…F9-6; frontend.md §14). The backend keeps the tokens; the browser holds only the
 * HttpOnly session cookie, which same-origin `fetch` sends by default, so nothing here reads or stores a token.
 *
 * With the `auth` flag on, {@link bootstrap} asks `/me` once. A `401` there means "not signed in": the shell's guard
 * then shows `/sign-in` and nothing redirects to the identity provider on its own. A `401` later, from a session
 * that ended during use, sends the browser to sign in once, back to the current page.
 */
@Injectable({ providedIn: 'root' })
export class AtlasSession {
  private readonly api = inject(AtlasSessionApi);
  private readonly redirect = inject(AUTH_REDIRECT);
  private readonly location = inject(DOCUMENT).defaultView?.location;
  private readonly enabled = inject(ATLAS_ENVIRONMENT, { optional: true })?.auth ?? false;
  private readonly state = signal<SessionStatus>(this.enabled ? 'unknown' : 'disabled');
  private readonly current = signal<AtlasUser | null>(null);
  private readonly leaving = signal(false);
  private loading: Promise<void> | null = null;
  private bootstrapping = false;

  readonly status = this.state.asReadonly();
  readonly user = this.current.asReadonly();
  readonly signedIn = computed(() => this.state() === 'signed-in');
  /** Whether this build has accounts at all, and so a "Sign out". */
  readonly accounts = this.enabled;
  /** Sign-out has started; the page is about to be left. */
  readonly signingOut = this.leaving.asReadonly();

  /** Loads `/me` once when auth is on; later calls share the answer. Never rejects. */
  bootstrap(): Promise<void> {
    if (!this.enabled) {
      return Promise.resolve();
    }
    this.loading ??= this.load();
    return this.loading;
  }

  /** Asks `/me` again, which also renews the `XSRF-TOKEN` cookie (`403 CSRF_REJECTED`). */
  async refresh(): Promise<void> {
    if (this.enabled) {
      await this.loadUser();
    }
  }

  /** Called for every API `401`. See the class comment for when it leads to sign-in. */
  unauthorized(): void {
    if (!this.enabled) {
      return;
    }
    this.current.set(null);
    this.state.set('signed-out');
    if (this.bootstrapping || this.leaving()) {
      return;
    }
    this.leaving.set(true);
    this.redirect(authUrl(AUTH_PATHS.login, this.currentPath()));
  }

  /**
   * Ends the backend session, then leaves the app for Entra's logout, which returns to `/` and so to `/sign-in`, or
   * straight to `/sign-in` without an Entra session. The full-page navigation discards every in-memory store.
   * Resolves `false` if the backend could not be reached; the session is then unchanged.
   */
  async signOut(): Promise<boolean> {
    if (this.leaving()) {
      return true;
    }
    this.leaving.set(true);
    try {
      const logoutUrl = await this.api.logout();
      this.current.set(null);
      this.state.set('signed-out');
      this.redirect(logoutUrl ?? SIGN_IN.path);
      return true;
    } catch {
      this.leaving.set(false);
      return false;
    }
  }

  private async load(): Promise<void> {
    this.bootstrapping = true;
    try {
      await this.loadUser();
    } finally {
      this.bootstrapping = false;
    }
  }

  private async loadUser(): Promise<void> {
    try {
      this.current.set(await this.api.me());
      this.state.set('signed-in');
    } catch {
      // A 401 already went through `atlasAuthInterceptor`; anything else leaves the status as it was.
    }
  }

  private currentPath(): string {
    const location = this.location;
    return location ? `${location.pathname}${location.search}${location.hash}` : '/';
  }
}
