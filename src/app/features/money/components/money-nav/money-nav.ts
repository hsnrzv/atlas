import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MONEY } from '../../../../core/layout/navigation';

/** The two Money views: what is (baseline and impacts) and what may come (projection). */
@Component({
  selector: 'atlas-money-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './money-nav.html',
  styleUrl: './money-nav.scss',
})
export class AtlasMoneyNav {
  protected readonly links = [
    { label: 'Baseline and impacts', path: MONEY.path, exact: true },
    { label: 'Projection', path: `${MONEY.path}/projection`, exact: false },
  ];
}
