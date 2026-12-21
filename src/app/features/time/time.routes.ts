import type { Routes } from '@angular/router';
import { TIME } from '../../core/layout/navigation';
import { TimeStore } from './data-access/time.store';
import { TimePage } from './time-page';

/** Time (F6-6): the UI name of the API `capacity` resources (ADR-0006). */
export const TIME_ROUTES: Routes = [
  {
    path: '',
    title: TIME.label,
    providers: [TimeStore],
    component: TimePage,
  },
];
