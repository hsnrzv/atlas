import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { FinanceRepository } from '../../core/data-access/ports/finance.repository';
import type { FinancialBaseline } from '../../core/models/finance';
import { OnboardingStore } from '../../core/onboarding/onboarding.store';
import { OnboardingFlow } from './data-access/onboarding-flow';
import { SetupPage } from './setup-page';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('SetupPage', () => {
  const store = { complete: vi.fn(), saveAreas: vi.fn(), saveFinancialBaseline: vi.fn() };
  const EMPTY: FinancialBaseline = {
    version: 0,
    incomeSources: [],
    expenses: [],
    savingPositions: [],
  };

  beforeEach(() => {
    store.complete.mockReset().mockResolvedValue(null);
    store.saveAreas.mockReset().mockResolvedValue(null);
    store.saveFinancialBaseline.mockReset().mockResolvedValue(null);
  });

  async function render(
    baseline: () => ReturnType<FinanceRepository['baseline']> = () => of(EMPTY),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        OnboardingFlow,
        { provide: OnboardingStore, useValue: store },
        { provide: FinanceRepository, useValue: { baseline } },
      ],
    });
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(SetupPage);
    await fixture.whenStable();
    return { root: fixture.nativeElement as HTMLElement, fixture, navigate };
  }

  async function type(
    fixture: Awaited<ReturnType<typeof render>>['fixture'],
    label: string,
    value: string,
  ) {
    const root = fixture.nativeElement as HTMLElement;
    const field = Array.from(root.querySelectorAll('mat-form-field')).find(
      (element) => text(element.querySelector('mat-label')) === label,
    );
    const input = field!.querySelector('input')!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  }

  const button = (root: HTMLElement, label: string) =>
    Array.from(root.querySelectorAll<HTMLElement>('a, button')).find(
      (element) => text(element) === label,
    );

  it('offers the seven dimensions and asks for nothing sensitive', async () => {
    const { root } = await render();

    expect(text(root.querySelector('h1'))).toBe('A little direction. Your pace.');
    expect(Array.from(root.querySelectorAll('mat-chip-option'), text)).toEqual([
      'Career',
      'Finance',
      'Health',
      'Love',
      'Passion',
      'Friendship',
      'Family',
    ]);
    expect(text(root)).toContain('No financial or health details required.');
    expect(button(root, 'Companion preferences')?.getAttribute('href')).toBe('/settings/companion');
  });

  it('saves the chosen areas and completes onboarding', async () => {
    const { root, fixture, navigate } = await render();

    root
      .querySelectorAll<HTMLElement>('mat-chip-option [role="option"], .mat-mdc-chip-action')[0]
      .click();
    fixture.detectChanges();
    button(root, 'Continue')!.click();

    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/atlas'));
    expect(store.saveAreas).toHaveBeenCalledWith({ areaKeys: ['CAREER'] });
    expect(store.complete).toHaveBeenCalledOnce();
  });

  it('skips the areas step when nothing is chosen', async () => {
    const { root, navigate } = await render();

    button(root, 'Continue')!.click();

    await vi.waitFor(() => expect(navigate).toHaveBeenCalled());
    expect(store.saveAreas).toHaveBeenCalledWith(null);
  });

  describe('money step', () => {
    it('is offered while the baseline is empty and saves the monthly figures', async () => {
      const { root, fixture, navigate } = await render();

      expect(text(root.querySelector('#atlas-setup-money'))).toBe('03 Money · Optional');
      button(root, 'Add monthly figures')!.click();
      await fixture.whenStable();
      await type(fixture, 'Monthly income', '3200');
      await type(fixture, 'Monthly living costs', '2100.50');
      button(root, 'Continue')!.click();

      await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/atlas'));
      const draft = store.saveFinancialBaseline.mock.calls[0][0];
      expect(draft.incomeSources[0]).toEqual(
        expect.objectContaining({ basis: 'UNKNOWN', money: { amount: '3200', currency: 'EUR' } }),
      );
      expect(draft.expenses[0].money).toEqual({ amount: '2100.50', currency: 'EUR' });
      expect(draft.savingPositions).toEqual([]);
      expect(store.complete).toHaveBeenCalledOnce();
    });

    it('checks the amounts before saving anything', async () => {
      const { root, fixture } = await render();

      button(root, 'Add monthly figures')!.click();
      await fixture.whenStable();
      await type(fixture, 'Monthly savings', 'a lot');
      button(root, 'Continue')!.click();
      await fixture.whenStable();

      expect(text(root.querySelector('mat-error'))).toBe(
        'Enter an amount such as 2500 or 2500.50.',
      );
      expect(store.saveAreas).not.toHaveBeenCalled();
    });

    it('shows backend field errors on their fields and stays on the page', async () => {
      store.saveFinancialBaseline.mockResolvedValue({
        message: 'Check the highlighted fields.',
        fieldErrors: { 'payload.incomeSources[0].money.amount': 'must have at most 2 decimals' },
      });
      const { root, fixture, navigate } = await render();

      button(root, 'Add monthly figures')!.click();
      await fixture.whenStable();
      await type(fixture, 'Monthly income', '10.123');
      button(root, 'Continue')!.click();

      await vi.waitFor(() => {
        fixture.detectChanges();
        expect(text(root.querySelector('mat-error'))).toBe('must have at most 2 decimals');
      });
      expect(text(root.querySelector('atlas-plan-alert'))).toContain(
        'Check the highlighted fields.',
      );
      expect(store.complete).not.toHaveBeenCalled();
      expect(navigate).not.toHaveBeenCalled();
    });

    it('leaves the money out when the owner closes it', async () => {
      const { root, fixture, navigate } = await render();

      button(root, 'Add monthly figures')!.click();
      await fixture.whenStable();
      await type(fixture, 'Monthly income', '3200');
      button(root, 'Leave out money')!.click();
      await fixture.whenStable();
      button(root, 'Continue')!.click();

      await vi.waitFor(() => expect(navigate).toHaveBeenCalled());
      expect(store.saveFinancialBaseline).not.toHaveBeenCalled();
    });

    it('is not offered over an existing or unreadable baseline', async () => {
      const kept = await render(() =>
        of({ ...EMPTY, version: 2, expenses: [{} as FinancialBaseline['expenses'][0]] }),
      );
      expect(kept.root.querySelector('#atlas-setup-money')).toBeNull();
      TestBed.resetTestingModule();
      const offline = await render(() => throwError(() => new Error('offline')));
      expect(offline.root.querySelector('#atlas-setup-money')).toBeNull();
    });
  });
});
