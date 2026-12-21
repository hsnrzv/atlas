import type { Routes } from '@angular/router';
import { MONEY } from '../../core/layout/navigation';
import { MoneyStore } from './data-access/money.store';
import { MoneyPage } from './money-page';

export const MONEY_ROUTES: Routes = [
  {
    path: '',
    title: MONEY.label,
    providers: [MoneyStore],
    component: MoneyPage,
  },
];
