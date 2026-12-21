import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AtlasDataError } from '../../core/data-access/data-error';
import { FinanceRepository, GoalRepository } from '../../core/data-access/ports';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { MoneyStore } from './data-access/money.store';
import { MoneyPage } from './money-page';
import { testBaseline, testGoals, testImpact } from './testing/money.fixture';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('MoneyPage', () => {
  async function render(
    options: {
      fail?: boolean;
      goals?: ReturnType<typeof testGoals>;
      impacts?: ReturnType<typeof testImpact>[];
      confirm?: boolean;
    } = {},
  ) {
    const finance = {
      baseline: vi.fn(() =>
        options.fail
          ? throwError(() => new AtlasDataError('offline', 'network'))
          : of(testBaseline()),
      ),
      impacts: vi.fn(() =>
        of(
          options.impacts ?? [
            testImpact(),
            testImpact({
              id: 'imp-2',
              title: 'Running shoes',
              goalId: 'goal-2',
              state: 'REALIZED',
            }),
          ],
        ),
      ),
      deleteImpact: vi.fn(() => of(undefined)),
      realizeImpact: vi.fn(() => of(testImpact({ state: 'REALIZED' }))),
    };
    const open = vi.fn(() => ({ afterClosed: () => of(options.confirm ?? true) }));
    const show = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        MoneyStore,
        { provide: LOCALE_ID, useValue: 'en-US' },
        { provide: FinanceRepository, useValue: finance },
        { provide: GoalRepository, useValue: { list: () => of(options.goals ?? testGoals()) } },
        { provide: MatDialog, useValue: { open } },
        { provide: AtlasToast, useValue: { show } },
      ],
    });
    const fixture = TestBed.createComponent(MoneyPage);
    const settle = async () => {
      for (let i = 0; i < 3; i++) {
        fixture.detectChanges();
        TestBed.tick();
        await new Promise((resolve) => setTimeout(resolve));
      }
      fixture.detectChanges();
    };
    await settle();
    const host = fixture.nativeElement as HTMLElement;
    const button = (label: string) =>
      host.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
    return { fixture, host, finance, open, show, settle, button };
  }

  it('shows the baseline and the impacts grouped by Destination', async () => {
    const { host } = await render();
    expect(text(host.querySelector('h1'))).toBe('Money');
    expect([...host.querySelectorAll('h3')].map(text)).toEqual([
      'Income',
      'Expenses',
      'Savings and investments',
      'Earn a master’s degree',
      'Run a marathon',
    ]);
    expect(text(host.querySelector('.item'))).toContain('Salary');
    expect(text(host.querySelector('.item'))).toContain('€3,200.00');
    expect(host.querySelector('a[href="/destinations/goal-1"]')).not.toBeNull();
    expect(host.querySelector('nav[aria-label="Money views"]')).not.toBeNull();
  });

  it('offers to mark an impact as real only until it is realised', async () => {
    const { button } = await render();
    expect(button('Mark Course fees as real')).not.toBeNull();
    expect(button('Edit Course fees')).not.toBeNull();
    expect(button('Mark Running shoes as real')).toBeNull();
    expect(button('Edit Running shoes')).toBeNull();
    expect(button('Delete Running shoes')).not.toBeNull();
  });

  it('realises an impact after confirming', async () => {
    const { button, finance, show, settle } = await render();
    button('Mark Course fees as real')!.click();
    await settle();
    expect(finance.realizeImpact).toHaveBeenCalledWith(expect.objectContaining({ id: 'imp-1' }));
    expect(show).toHaveBeenCalledWith('Course fees is now in your baseline');
  });

  it('keeps an impact when the deletion is cancelled', async () => {
    const { button, finance, settle } = await render({ confirm: false });
    button('Delete Course fees')!.click();
    await settle();
    expect(finance.deleteImpact).not.toHaveBeenCalled();
  });

  it('points to Destinations when there is nothing to plan for', async () => {
    const { host } = await render({ goals: [], impacts: [] });
    expect(text(host)).toContain('Add a Destination first');
  });

  it('offers a retry when Money cannot load', async () => {
    const { host } = await render({ fail: true });
    expect(text(host)).toContain('Money could not load');
    expect([...host.querySelectorAll('button')].map(text)).toContain('Retry');
  });
});
