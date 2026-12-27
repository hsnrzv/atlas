import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, catchError, defer, switchMap, throwError } from 'rxjs';
import { AtlasSession } from '../auth/atlas-session';
import { API_BASE_URL, isApiUrl } from './api-config';
import { isCsrfRejected } from './problem-details';

/**
 * The session hooks (F4-5, F9-6) for API requests. Runs inside `atlasApiInterceptor`, so it still sees the HTTP
 * status, and the error always reaches the caller.
 * - `401`: tells {@link AtlasSession} that the session is gone (with the `auth` flag on it leads to sign-in).
 * - `403 CSRF_REJECTED`: the XSRF token was stale. `/me` renews the cookie and the request is sent once more, with
 *   the new token (Angular's XSRF interceptor runs after this one); a second rejection reaches the caller. Any other
 *   `403` (signed in but not allowed) is left to the error message.
 */
export const atlasAuthInterceptor: HttpInterceptorFn = (
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  if (!isApiUrl(request.url, inject(API_BASE_URL))) {
    return next(request);
  }
  const session = inject(AtlasSession);
  const unauthorized = (error: unknown) => {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      session.unauthorized();
    }
    return throwError(() => error);
  };
  return next(request).pipe(
    catchError((error: unknown) =>
      error instanceof HttpErrorResponse && isCsrfRejected(error)
        ? defer(() => session.refresh()).pipe(
            switchMap(() => next(request)),
            catchError(unauthorized),
          )
        : unauthorized(error),
    ),
  );
};
