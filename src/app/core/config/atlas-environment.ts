import { InjectionToken } from '@angular/core';

/**
 * Build-time flags. They only separate the development server from the production build; every deployed
 * environment runs the same production image (PLAN-FRONTEND D4), so nothing here is environment-specific.
 */
export interface AtlasEnvironment {
  /** Dev-only tooling such as the `/_design` route. */
  readonly devTools: boolean;
  /**
   * Real companion art (Figma raster candidates in `public/companion/`) instead of the Atlas symbol. On for the
   * development server; stays off in production until the art rights are cleared (roadmap R-9).
   */
  readonly companionArt: boolean;
  /**
   * Accounts (F4-5, F9-6): the `/me` bootstrap, `/sign-in` for visitors without a session, the sign-in redirect when
   * a session ends and "Sign out". On in the production build, which every deployed stage runs; off for the
   * development server, whose backend signs every request in as the local identity (atlas-microservices ADR-0005).
   * With it off, a 401 only shows the "sign in again" message.
   */
  readonly auth: boolean;
}

export const ATLAS_ENVIRONMENT = new InjectionToken<AtlasEnvironment>('ATLAS_ENVIRONMENT');
