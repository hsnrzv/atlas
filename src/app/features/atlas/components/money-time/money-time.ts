import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MONEY, TIME } from '../../../../core/layout/navigation';
import { AtlasIcon } from '../../../../shared/icons/atlas-icon';

/** One label and backend value; `negative` styles a shortfall, whose minus sign is already in the text. */
export interface FigureVm {
  readonly label: string;
  readonly value: string;
  readonly negative: boolean;
}

/** The month tile: one block per currency, never added across currencies (frontend.md §6.4). */
export interface MoneyTileVm {
  readonly title: string;
  readonly currencies: readonly {
    readonly currency: string;
    readonly figures: readonly FigureVm[];
    /** `PLANNED` and `SCENARIO` impacts of the month, which the backend leaves out of the net. */
    readonly planned: string | null;
  }[];
}

/** The week tile. */
export interface TimeTileVm {
  readonly title: string;
  readonly figures: readonly FigureVm[];
  readonly estimates: string | null;
  readonly conflicts: readonly { readonly label: string; readonly message: string }[];
}

let nextId = 0;

/**
 * My Atlas "This month and this week" (F6-2, not in Figma V3): the dashboard money snapshot and time capacity as the
 * backend calculated them. A missing tile gets a short hint that links to its area.
 */
@Component({
  selector: 'atlas-money-time',
  imports: [AtlasIcon, RouterLink],
  templateUrl: './money-time.html',
  styleUrl: './money-time.scss',
  host: { role: 'region', '[attr.aria-labelledby]': 'titleId' },
})
export class AtlasMoneyTime {
  readonly money = input.required<MoneyTileVm | null>();
  readonly time = input.required<TimeTileVm | null>();

  protected readonly moneyLink = MONEY;
  protected readonly timeLink = TIME;
  private readonly id = nextId++;
  protected readonly titleId = `atlas-money-time-${this.id}`;
  protected readonly moneyId = `atlas-money-${this.id}`;
  protected readonly timeId = `atlas-time-${this.id}`;
}
