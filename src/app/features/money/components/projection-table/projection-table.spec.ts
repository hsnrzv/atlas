import { TestBed } from '@angular/core/testing';
import { AtlasProjectionTable, type ProjectionTableVm } from './projection-table';

const TABLE: ProjectionTableVm = {
  currency: 'EUR',
  caption: 'EUR, January – February 2027',
  months: ['Jan 2027', 'Feb 2027'],
  rows: [
    {
      label: 'Income',
      cells: [
        { text: '€3,200.00', negative: false },
        { text: '€3,200.00', negative: false },
      ],
      total: { text: '€6,400.00', negative: false },
      result: false,
    },
    {
      label: 'Net',
      cells: [
        { text: '-€100.00', negative: true },
        { text: '€50.00', negative: false },
      ],
      total: { text: '-€50.00', negative: true },
      result: true,
    },
  ],
};

describe('AtlasProjectionTable', () => {
  it('shows a row per figure and a column per month with row and column headers', async () => {
    const fixture = TestBed.createComponent(AtlasProjectionTable);
    fixture.componentRef.setInput('table', TABLE);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const text = (selector: string) =>
      [...host.querySelectorAll(selector)].map((cell) => cell.textContent?.trim());
    expect(text('caption')).toEqual(['EUR, January – February 2027']);
    expect(text('thead th[scope="col"]')).toEqual(['Figure', 'Jan 2027', 'Feb 2027', 'Total']);
    expect(text('tbody th[scope="row"]')).toEqual(['Income', 'Net']);
    expect(host.querySelector('tr.is-result td.is-negative')?.textContent).toBe('-€100.00');
    expect(host.querySelector('[role="region"]')?.getAttribute('tabindex')).toBe('0');
  });
});
