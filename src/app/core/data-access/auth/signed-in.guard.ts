import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { SIGN_IN } from '../../layout/navigation';
import { AtlasSession, returnToPath } from './atlas-session';

/**
 * Keeps visitors without a session out of the app (F9-4): it waits for `/me` and sends a `401` to `/sign-in`, keeping
 * the requested page as `returnTo`. With auth off, or when `/me` failed for another reason, the page opens and shows
 * its own errors.
 */
export const signedInGuard: CanActivateFn = async (_route, state) => {
  const session = inject(AtlasSession);
  const router = inject(Router);
  await session.bootstrap();
  if (session.status() !== 'signed-out') {
    return true;
  }
  const returnTo = returnToPath(state.url);
  return router.createUrlTree([SIGN_IN.path], {
    queryParams: returnTo && returnTo !== '/' ? { returnTo } : {},
  });
};
