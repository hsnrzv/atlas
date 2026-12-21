import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { testImpact } from '../../testing/money.fixture';
import {
  AtlasImpactDialog,
  frequencyOptions,
  toImpactDraft,
  toImpactModel,
  toImpactPatch,
  type ImpactDialogData,
} from './impact-dialog';

const GOALS = [{ id: 'goal-1', title: 'Earn a master’s degree' }];

describe('AtlasImpactDialog', () => {
  function render(overrides: Partial<ImpactDialogData> = {}) {
    const close = vi.fn();
    const data: ImpactDialogData = {
      impact: null,
      goals: GOALS,
      defaultCurrency: 'EUR',
      save: vi.fn(async () => null),
      ...overrides,
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const fixture = TestBed.createComponent(AtlasImpactDialog);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const submitForm = async () => {
      host.querySelector('form')!.dispatchEvent(new Event('submit'));
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    };
    const errors = () => [...host.querySelectorAll('mat-error')].map((item) => item.textContent);
    return { fixture, host, data, close, submitForm, errors };
  }

  it('asks for a Destination, a name and an amount before adding', async () => {
    const { host, data, submitForm, errors } = render();
    expect(host.querySelector('h2')?.textContent).toBe('Add money impact');
    await submitForm();
    expect(data.save).not.toHaveBeenCalled();
    expect(errors()).toEqual([
      'Choose the Destination this belongs to.',
      'Enter a name, for example Course fees.',
      'Enter an amount.',
    ]);
  });

  it('saves an edited impact and closes', async () => {
    const impact = testImpact();
    const { host, data, close, submitForm } = render({ impact });
    expect(host.querySelector('h2')?.textContent).toBe('Edit money impact');
    expect(host.textContent).not.toContain('Destination');
    await submitForm();
    expect(data.save).toHaveBeenCalledWith({
      goalId: 'goal-1',
      title: 'Course fees',
      category: 'EXPENSE',
      state: 'PLANNED',
      money: { amount: '250.00', currency: 'EUR' },
      confidence: null,
      frequency: 'MONTHLY',
      effectiveFrom: { date: '2027-01-01', precision: 'MONTH' },
      effectiveTo: { date: '2027-12-01', precision: 'MONTH' },
      notes: 'Part-time tuition',
      accountCategory: 'EDUCATION',
    });
    expect(close).toHaveBeenCalledWith(true);
  });

  it('asks for both ends of a likely range', async () => {
    const { fixture, submitForm, errors } = render({ impact: testImpact() });
    const low = [...(fixture.nativeElement as HTMLElement).querySelectorAll('mat-form-field')]
      .find((field) => field.querySelector('mat-label')?.textContent === 'Lowest')!
      .querySelector('input')!;
    low.value = '200';
    low.dispatchEvent(new Event('input'));
    await submitForm();
    expect(errors()).toContain('Enter both the lowest and the highest likely amount.');
  });

  it('offers only one time for assets, liabilities and one-time costs', () => {
    expect(frequencyOptions('ASSET', null).map((option) => option.value)).toEqual(['ONE_TIME']);
    expect(frequencyOptions('ONE_TIME_COST', 'CUSTOM').map((option) => option.value)).toEqual([
      'ONE_TIME',
      'CUSTOM',
    ]);
    expect(frequencyOptions('INCOME', null).map((option) => option.value)).not.toContain('CUSTOM');
  });

  it('drops a baseline category that does not fit the kind and a schedule that no longer applies', () => {
    const impact = testImpact({
      frequency: 'CUSTOM',
      schedule: [{ date: '2027-01-01', money: { amount: '250.00', currency: 'EUR' } }],
    });
    const model = {
      ...toImpactModel({ impact, goals: [], defaultCurrency: 'EUR', save: vi.fn() }),
    };
    const draft = toImpactDraft({ ...model, category: 'LIABILITY', frequency: 'ONE_TIME' });
    expect(draft.accountCategory).toBeNull();
    const patch = toImpactPatch(impact, draft);
    expect(patch).toMatchObject({ schedule: null, frequency: 'ONE_TIME' });
    expect(patch).not.toHaveProperty('goalId');
    expect(toImpactPatch(impact, { ...draft, frequency: 'CUSTOM' })).not.toHaveProperty('schedule');
  });
});
