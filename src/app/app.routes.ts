import { Route, Routes } from '@angular/router';
import { AtlasAppShell } from './core/layout/app-shell/app-shell';
import {
  AWARDS,
  AtlasNavLink,
  CONNECTIONS,
  DESTINATIONS,
  DIMENSIONS,
  HELP,
  JOURNEY,
  MONEY,
  MORE,
  MY_ATLAS,
  PROFILE,
  SETTINGS,
  SIGN_IN,
  STEPS,
  TIME,
  WAYPOINTS,
  WELCOME,
} from './core/layout/navigation';
import { signedInGuard } from './core/data-access/auth/signed-in.guard';
import { startGuard } from './core/onboarding/onboarding.store';
import { devRoutes } from './dev-routes';

/** Temporary page for an area until its feature lands (F1-14); route data feeds the page inputs. */
function placeholder(link: AtlasNavLink, description: string): Route {
  return {
    path: link.path.slice(1),
    title: link.label,
    data: { heading: link.label, description },
    loadComponent: () =>
      import('./features/placeholder/area-placeholder-page').then((m) => m.AreaPlaceholderPage),
  };
}

export const routes: Routes = [
  ...devRoutes,
  {
    path: SIGN_IN.path.slice(1),
    title: SIGN_IN.label,
    loadComponent: () => import('./features/sign-in/sign-in-page').then((m) => m.SignInPage),
  },
  {
    path: WELCOME.path.slice(1),
    canActivate: [signedInGuard],
    loadChildren: () =>
      import('./features/onboarding/onboarding.routes').then((m) => m.ONBOARDING_ROUTES),
  },
  {
    path: '',
    component: AtlasAppShell,
    canActivate: [signedInGuard],
    children: [
      { path: '', pathMatch: 'full', canActivate: [startGuard], children: [] },
      {
        path: MY_ATLAS.path.slice(1),
        loadChildren: () => import('./features/atlas/atlas.routes').then((m) => m.ATLAS_ROUTES),
      },
      {
        path: `${DESTINATIONS.path.slice(1)}/:goalId/waypoints`,
        loadChildren: () =>
          import('./features/waypoints/waypoints.routes').then((m) => m.WAYPOINT_DETAIL_ROUTES),
      },
      {
        path: `${DESTINATIONS.path.slice(1)}/:goalId/steps`,
        loadChildren: () =>
          import('./features/steps/steps.routes').then((m) => m.STEP_DETAIL_ROUTES),
      },
      {
        path: DESTINATIONS.path.slice(1),
        loadChildren: () =>
          import('./features/destinations/destinations.routes').then((m) => m.DESTINATIONS_ROUTES),
      },
      {
        path: WAYPOINTS.path.slice(1),
        loadChildren: () =>
          import('./features/waypoints/waypoints.routes').then((m) => m.WAYPOINTS_ROUTES),
      },
      {
        path: STEPS.path.slice(1),
        loadChildren: () => import('./features/steps/steps.routes').then((m) => m.STEPS_ROUTES),
      },
      {
        path: CONNECTIONS.path.slice(1),
        loadChildren: () =>
          import('./features/connections/connections.routes').then((m) => m.CONNECTIONS_ROUTES),
      },
      {
        path: JOURNEY.path.slice(1),
        loadChildren: () =>
          import('./features/journey/journey.routes').then((m) => m.JOURNEY_ROUTES),
      },
      {
        path: AWARDS.path.slice(1),
        loadChildren: () => import('./features/awards/awards.routes').then((m) => m.AWARDS_ROUTES),
      },
      {
        path: DIMENSIONS.path.slice(1),
        loadChildren: () =>
          import('./features/dimensions/dimensions.routes').then((m) => m.DIMENSIONS_ROUTES),
      },
      {
        path: MONEY.path.slice(1),
        loadChildren: () => import('./features/money/money.routes').then((m) => m.MONEY_ROUTES),
      },
      {
        path: TIME.path.slice(1),
        loadChildren: () => import('./features/time/time.routes').then((m) => m.TIME_ROUTES),
      },
      {
        path: SETTINGS.path.slice(1),
        loadChildren: () =>
          import('./features/settings/settings.routes').then((m) => m.SETTINGS_ROUTES),
      },
      {
        path: PROFILE.path.slice(1),
        title: PROFILE.label,
        loadComponent: () => import('./features/profile/profile-page').then((m) => m.ProfilePage),
      },
      placeholder(HELP, 'Answers and guidance for using your Atlas.'),
      {
        path: MORE.path.slice(1),
        title: MORE.label,
        loadComponent: () => import('./features/more/more-page').then((m) => m.MorePage),
      },
      {
        path: '**',
        title: 'Page not found',
        loadComponent: () =>
          import('./features/not-found/not-found-page').then((m) => m.NotFoundPage),
      },
    ],
  },
];
