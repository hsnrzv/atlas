import { Component, input } from '@angular/core';

export interface ProjectionCellVm {
  readonly text: string;
  readonly negative: boolean;
}

export interface ProjectionRowVm {
  readonly label: string;
  readonly cells: readonly ProjectionCellVm[];
  readonly total: ProjectionCellVm;
  /** Net rows, set apart from the lines they come from. */
  readonly result: boolean;
}

export interface ProjectionTableVm {
  readonly currency: string;
  readonly caption: string;
  readonly months: readonly string[];
  readonly rows: readonly ProjectionRowVm[];
}

/**
 * One currency of a projection: a row per figure and a column per month, then the total. The table scrolls on its
 * own so long projections never widen the page.
 */
@Component({
  selector: 'atlas-projection-table',
  templateUrl: './projection-table.html',
  styleUrl: './projection-table.scss',
})
export class AtlasProjectionTable {
  readonly table = input.required<ProjectionTableVm>();
}
