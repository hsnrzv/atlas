import { COMMITMENT, NODES, PLAN, SUMMARY } from '../testing/time-fixtures';
import {
  availabilityLines,
  commitmentLines,
  planLines,
  shiftDays,
  toWeekSummaryVm,
} from './time.view-model';

describe('time view model', () => {
  it('formats the backend’s week figures, lists and conflicts', () => {
    const vm = toWeekSummaryVm({ ...SUMMARY, availableMinutes: null }, 'en-GB');

    expect(vm.title).toBe('Week of 21 Dec 2026 – 27 Dec 2026');
    expect(vm.figures).toEqual([
      { label: 'Available', value: 'Not set', negative: false },
      { label: 'Commitments', value: '10 h', negative: false },
      { label: 'Planned for Destinations', value: '10 h 30 min', negative: false },
      { label: 'Free', value: '−30 min', negative: true },
    ]);
    expect(vm.plans[0]).toMatchObject({
      title: 'Run a marathon · Base training',
      value: '10 h 30 min',
    });
    expect(vm.estimates[0]).toMatchObject({ title: 'Learn Spanish', value: '1 h 30 min' });
    expect(vm.conflicts).toEqual([
      { label: 'Over capacity', message: 'Planned time exceeds free time.' },
    ]);
  });

  it('steps weeks across month and year ends', () => {
    expect(shiftDays('2026-12-28', 7)).toBe('2027-01-04');
    expect(shiftDays('2027-03-01', -7)).toBe('2027-02-22');
  });

  it('describes availability, commitments and plan entries', () => {
    expect(
      availabilityLines(
        [
          {
            effectiveFrom: '2027-01-04',
            mode: 'PER_WEEKDAY',
            totalMinutes: null,
            weekdayMinutes: {
              MONDAY: 60,
              TUESDAY: 0,
              WEDNESDAY: 90,
              THURSDAY: 0,
              FRIDAY: 0,
              SATURDAY: 240,
              SUNDAY: 0,
            },
          },
        ],
        'en-GB',
      )[0].detail,
    ).toBe('Mon 1 h · Tue 0 h · Wed 1 h 30 min · Thu 0 h · Fri 0 h · Sat 4 h · Sun 0 h');
    expect(commitmentLines([{ ...COMMITMENT, dayOfWeek: 'MONDAY' }], 'en-GB')[0].detail).toBe(
      'Every Monday · 10 h · From 1 Jan 2026',
    );
    expect(
      planLines(
        [...PLAN.entries, { ...PLAN.entries[0], nodeId: null, periodTo: '2027-06-30' }],
        NODES,
        'en-GB',
      ).map((line) => `${line.title}: ${line.detail}`),
    ).toEqual([
      'Waypoint · Base training: 10 h 30 min a week · From 1 Dec 2026',
      'The whole Destination: 10 h 30 min a week · 1 Dec 2026 – 30 Jun 2027',
    ]);
  });
});
