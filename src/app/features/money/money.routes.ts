import type { Routes } from '@angular/router';
import { MONEY } from '../../core/layout/navigation';
import { MoneyStore } from './data-access/money.store';
import { ProjectionStore } from './data-access/projection.store';
import { MoneyPage } from './money-page';
import { ProjectionPage } from './projection-page';

export const MONEY_ROUTES: Routes = [
  {
    path: '',
    title: MONEY.label,
    providers: [MoneyStore],
    component: MoneyPage,
  },
  {
    path: 'projection',
    title: 'Projection',
    providers: [ProjectionStore],
    component: ProjectionPage,
  },
];
