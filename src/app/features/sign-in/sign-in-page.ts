import { Component, computed, input, linkedSignal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { authUrl } from '../../core/data-access/auth/atlas-session';
import { AUTH_PATHS } from '../../core/data-access/http/session-api';
import { AtlasLogo } from '../../shared/brand/atlas-logo';
import { AtlasPlanAlert } from '../../shared/ui/plan-alert/plan-alert';

/** `authError` values from the backend's sign-in callback (atlas-microservices bff-session.md §3.1). */
export const AUTH_ERROR_MESSAGES: Readonly<Record<string, string>> = {
  access_denied: 'Sign-in was cancelled.',
};
export const AUTH_ERROR_FALLBACK = 'Sign-in failed. Try again.';

/**
 * Public sign-in page (F9-4), outside the app shell. Both buttons are full-page links to the backend, which sends
 * the browser to Microsoft Entra's hosted pages; Atlas never sees a password. `returnTo` is where the app goes after
 * sign-in; `authError` is set when the backend sends the browser back here after a failed sign-in.
 */
@Component({
  selector: 'atlas-sign-in-page',
  imports: [AtlasLogo, AtlasPlanAlert, MatButton],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.scss',
})
export class SignInPage {
  readonly returnTo = input<string>();
  readonly authError = input<string>();

  protected readonly signUpUrl = computed(() => authUrl(AUTH_PATHS.signup, this.returnTo()));
  protected readonly signInUrl = computed(() => authUrl(AUTH_PATHS.login, this.returnTo()));
  protected readonly error = linkedSignal<string | null>(() => {
    const code = this.authError();
    return code ? (AUTH_ERROR_MESSAGES[code] ?? AUTH_ERROR_FALLBACK) : null;
  });
}
