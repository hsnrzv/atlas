import { testMoneySnapshot, testTimeCapacity } from '../testing/dashboard.fixture';
import { toMoneyTileVm, toTimeTileVm } from './money-time.view-model';

describe('money and time tiles', () => {
  it('formats the month per currency and keeps planned impacts out of the figures', () => {
    const vm = toMoneyTileVm(testMoneySnapshot(), 'en-US')!;

    expect(vm.title).toBe('November 2026');
    expect(vm.currencies).toHaveLength(1);
    const [eur] = vm.currencies;
    expect(eur.figures.map((f) => [f.label, f.value, f.negative])).toEqual([
      ['Income', '€3,200.00', false],
      ['Expenses', '€2,100.00', false],
      ['Savings', '€400.00', false],
      ['Destination costs', '€1,500.00', false],
      ['Net', '-€400.00', true],
      ['Net after savings', '-€800.00', true],
    ]);
    expect(eur.planned).toBe('Planned for Destinations, not in the net: costs €250.00.');
  });

  it('keeps each currency apart and drops empty Destination lines', () => {
    const snapshot = testMoneySnapshot();
    const usd = (amount: string) => ({ amount, currency: 'USD' });
    const vm = toMoneyTileVm(
      {
        ...snapshot,
        currencies: [
          ...snapshot.currencies,
          {
            currency: 'USD',
            income: usd('100.00'),
            expenses: usd('0.00'),
            savings: usd('0.00'),
            goalIncome: usd('0.00'),
            goalCosts: usd('0.00'),
            net: usd('100.00'),
            netAfterSavings: usd('100.00'),
            planned: { goalIncome: usd('0'), goalCosts: usd('0'), savings: usd('0') },
          },
        ],
      },
      'en-US',
    )!;

    const usdBlock = vm.currencies[1];
    expect(usdBlock.currency).toBe('USD');
    expect(usdBlock.figures.map((f) => f.label)).toEqual([
      'Income',
      'Expenses',
      'Savings',
      'Net',
      'Net after savings',
    ]);
    expect(usdBlock.planned).toBeNull();
  });

  it('formats the week in hours and passes conflicts through with their backend message', () => {
    const vm = toTimeTileVm(testTimeCapacity(), 'en-US')!;

    expect(vm.title.replace(/\s+/g, ' ')).toBe('Week of Nov 16 – 22');
    expect(vm.figures.map((f) => [f.label, f.value, f.negative])).toEqual([
      ['Available', '10 h', false],
      ['Commitments', '4 h', false],
      ['Planned for Destinations', '7 h 30 min', false],
      ['Free', '−1 h 30 min', true],
    ]);
    expect(vm.estimates).toBe('2 h a week of estimated effort has no time plan yet.');
    expect(vm.conflicts).toEqual([
      {
        label: 'Over capacity',
        message: 'Commitments and time plans exceed the available time by 90 minutes.',
      },
    ]);
  });

  it('says when the week has no availability and leaves out empty notes', () => {
    const vm = toTimeTileVm(
      {
        ...testTimeCapacity(),
        availableMinutes: null,
        freeMinutes: null,
        unplannedEstimateMinutes: 0,
        conflicts: [],
      },
      'en-US',
    )!;

    expect(vm.figures[0].value).toBe('Not set');
    expect(vm.figures[3]).toEqual({ label: 'Free', value: 'Not set', negative: false });
    expect(vm.estimates).toBeNull();
  });

  it('has no tile without backend data', () => {
    expect(toMoneyTileVm(null, 'en-US')).toBeNull();
    expect(toTimeTileVm(null, 'en-US')).toBeNull();
  });
});
