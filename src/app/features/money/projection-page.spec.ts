import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AtlasDataError } from '../../core/data-access/data-error';
import { FinanceRepository, GoalRepository } from '../../core/data-access/ports';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { ProjectionStore } from './data-access/projection.store';
import { ProjectionPage } from './projection-page';
import {
  testGoals,
  testImpact,
  testProjection,
  testScenario,
  testSnapshot,
} from './testing/money.fixture';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('ProjectionPage', () => {
  async function render(options: { fail?: boolean } = {}) {
    const finance = {
      projection: vi.fn(() =>
        options.fail
          ? throwError(() => new AtlasDataError('offline', 'network'))
          : of(testProjection()),
      ),
      scenarios: vi.fn(() => of([testScenario()])),
      snapshots: vi.fn(() => of([testSnapshot()])),
      impacts: vi.fn(() => of([testImpact()])),
      snapshot: vi.fn(() =>
        of(
          testSnapshot({
            projection: testProjection({
              scenario: { id: 'scn-1', version: 1, name: 'Study abroad' },
            }),
          }),
        ),
      ),
      createSnapshot: vi.fn(() => of(testSnapshot())),
      deleteScenario: vi.fn(() => of(undefined)),
    };
    const open = vi.fn(() => ({ afterClosed: () => of(true) }));
    const show = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        ProjectionStore,
        { provide: LOCALE_ID, useValue: 'en-US' },
        { provide: FinanceRepository, useValue: finance },
        { provide: GoalRepository, useValue: { list: () => of(testGoals()) } },
        { provide: MatDialog, useValue: { open } },
        { provide: AtlasToast, useValue: { show } },
      ],
    });
    const fixture = TestBed.createComponent(ProjectionPage);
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
      [...host.querySelectorAll<HTMLButtonElement>('button')].find(
        (item) => text(item) === label || item.getAttribute('aria-label') === label,
      );
    return { fixture, host, finance, open, show, settle, button };
  }

  it('shows the projection, its inputs, scenarios and saved projections', async () => {
    const { host } = await render();
    expect(text(host.querySelector('h1'))).toBe('Money');
    expect([...host.querySelectorAll('h2')].map(text)).toEqual([
      'Projection',
      'Scenarios',
      'Saved projections',
    ]);
    expect(text(host.querySelector('#atlas-projection-title + p'))).toBe(
      'Baseline and committed impacts · 2 months from January 2027',
    );
    expect(host.querySelectorAll('atlas-projection-table')).toHaveLength(1);
    expect(text(host.querySelector('caption'))).toBe('In EUR');
    expect([...host.querySelectorAll('summary')].map(text)).toEqual([
      'What this projection counts (1)',
      'Left out (1)',
    ]);
    expect(host.textContent).toContain('Study abroad');
    expect(host.textContent).toContain('Before the move');
  });

  it('saves the projection shown with a label', async () => {
    const { host, finance, show, settle } = await render();
    const input = host.querySelector<HTMLInputElement>('form.save input')!;
    input.value = 'Before the move';
    input.dispatchEvent(new Event('input'));
    host.querySelector('form.save')!.dispatchEvent(new Event('submit'));
    await settle();
    expect(finance.createSnapshot).toHaveBeenCalledWith({
      scenarioId: null,
      from: null,
      months: 12,
      label: 'Before the move',
    });
    expect(show).toHaveBeenCalledWith('Projection saved');
    expect(input.value).toBe('');
  });

  it('shows a scenario, then opens and leaves a saved projection', async () => {
    const { host, finance, button, settle } = await render();
    button('Show Study abroad')!.click();
    await settle();
    expect(finance.projection).toHaveBeenLastCalledWith({
      scenarioId: 'scn-1',
      from: null,
      months: 12,
    });
    expect(host.textContent).toContain('Shown above');

    button('View Before the move')!.click();
    await settle();
    expect(text(host.querySelector('.banner p'))).toBe(
      'Viewing saved projection Before the move. Its figures do not change.',
    );
    expect(host.querySelector('.controls')).toBeNull();
    expect(text(host.querySelector('#atlas-projection-title + p'))).toBe(
      'Scenario: Study abroad · 2 months from January 2027',
    );
    button('Back to live projection')!.click();
    await settle();
    expect(host.querySelector('.banner')).toBeNull();
    expect(host.querySelector('.controls')).not.toBeNull();
  });

  it('deletes a scenario after confirming', async () => {
    const { finance, show, button, settle } = await render();
    button('Delete Study abroad')!.click();
    await settle();
    expect(finance.deleteScenario).toHaveBeenCalledWith(testScenario());
    expect(show).toHaveBeenCalledWith('Study abroad deleted');
  });

  it('offers a retry when the projection cannot load', async () => {
    const { host, finance, button, settle } = await render({ fail: true });
    expect(text(host.querySelector('atlas-feedback-state h2, atlas-feedback-state p'))).toContain(
      'could not load',
    );
    button('Retry')!.click();
    await settle();
    expect(finance.projection).toHaveBeenCalledTimes(2);
  });
});
