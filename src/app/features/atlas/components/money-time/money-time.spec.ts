import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AtlasMoneyTime, type MoneyTileVm, type TimeTileVm } from './money-time';

const MONEY: MoneyTileVm = {
  title: 'November 2026',
  currencies: [
    {
      currency: 'EUR',
      figures: [
        { label: 'Income', value: '€3,200.00', negative: false },
        { label: 'Net', value: '-€400.00', negative: true },
      ],
      planned: 'Planned for Destinations, not in the net: costs €250.00.',
    },
  ],
};
const TIME: TimeTileVm = {
  title: 'Week of Nov 16 – 22',
  figures: [{ label: 'Free', value: '−1 h 30 min', negative: true }],
  estimates: null,
  conflicts: [{ label: 'Over capacity', message: 'Plans exceed the available time.' }],
};

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

async function render(money: MoneyTileVm | null, time: TimeTileVm | null) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(AtlasMoneyTime);
  fixture.componentRef.setInput('money', money);
  fixture.componentRef.setInput('time', time);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('AtlasMoneyTime', () => {
  it('shows both tiles in a region named by its heading, with links to Money and Time', async () => {
    const host = await render(MONEY, TIME);

    expect(host.getAttribute('role')).toBe('region');
    expect(host.getAttribute('aria-labelledby')).toBe(host.querySelector('h2')?.id);
    expect(Array.from(host.querySelectorAll('h3'), text)).toEqual([
      'Money · November 2026',
      'Time · Week of Nov 16 – 22',
    ]);
    const tiles = host.querySelectorAll('article');
    expect(tiles[0].getAttribute('aria-labelledby')).toBe(tiles[0].querySelector('h3')?.id);
    expect(Array.from(host.querySelectorAll('a'), (a) => a.getAttribute('href'))).toEqual([
      '/money',
      '/time',
    ]);
  });

  it('lists the figures as terms and values and marks shortfalls', async () => {
    const host = await render(MONEY, TIME);

    expect(host.querySelector('dl')?.getAttribute('aria-label')).toBe('EUR');
    const figures = Array.from(host.querySelectorAll('.figure'), (row) => [
      text(row.querySelector('dt')),
      text(row.querySelector('dd')),
      row.classList.contains('is-negative'),
    ]);
    expect(figures).toEqual([
      ['Income', '€3,200.00', false],
      ['Net', '-€400.00', true],
      ['Free', '−1 h 30 min', true],
    ]);
    expect(text(host.querySelector('article p'))).toContain('not in the net');
    expect(text(host.querySelector('.conflict'))).toBe(
      'Over capacity. Plans exceed the available time.',
    );
  });

  it('hints at the area to set up when one tile has no data', async () => {
    const host = await render(null, TIME);

    expect(text(host.querySelector('article h3'))).toBe('Money');
    expect(text(host.querySelector('article p'))).toBe(
      'No income, expenses or Destination impacts this month yet.',
    );
  });
});
