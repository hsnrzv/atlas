import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { testBaseline } from '../../testing/money.fixture';
import {
  AtlasBaselineItemDialog,
  toBaselineItemInput,
  toBaselineItemModel,
  type BaselineItemDialogData,
} from './baseline-item-dialog';

describe('AtlasBaselineItemDialog', () => {
  function render(overrides: Partial<BaselineItemDialogData> = {}) {
    const close = vi.fn();
    const data: BaselineItemDialogData = {
      kind: 'income',
      item: null,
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
    const fixture = TestBed.createComponent(AtlasBaselineItemDialog);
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

  it('asks for a name and an amount before adding income', async () => {
    const { host, data, submitForm, errors } = render();
    expect(host.querySelector('h2')?.textContent).toBe('Add income');
    await submitForm();
    expect(data.save).not.toHaveBeenCalled();
    expect(errors()).toEqual(['Enter a name, for example Salary.', 'Enter an amount.']);
  });

  it('saves an edited expense with its id and shows server field errors', async () => {
    const item = testBaseline().expenses[0];
    const save = vi.fn(async () => ({
      message: 'Check the highlighted fields.',
      fieldErrors: { 'money.amount': 'must be greater than 0' },
    }));
    const { host, close, submitForm, errors } = render({ kind: 'expense', item, save });
    expect(host.querySelector('h2')?.textContent).toBe('Edit expense');
    await submitForm();
    expect(save).toHaveBeenCalledWith({
      id: 'exp-1',
      name: null,
      category: 'RENT',
      money: { amount: '1100.00', currency: 'EUR' },
      frequency: 'MONTHLY',
      effectiveFrom: '2026-01-01',
      effectiveTo: null,
      notes: null,
    });
    expect(close).not.toHaveBeenCalled();
    expect(errors()).toContain('must be greater than 0');
    expect(host.querySelector('.form-error')?.textContent).toBe('Check the highlighted fields.');
  });

  it('shows a valuation date instead of a schedule for a balance', () => {
    const item = testBaseline().savingPositions[0];
    const { host } = render({ kind: 'saving', item });
    const labels = [...host.querySelectorAll('mat-label')].map((label) => label.textContent);
    expect(labels).toContain('Value on');
    expect(labels).not.toContain('How often');
  });

  it('sends a balance without a schedule and a contribution without a valuation date', () => {
    const model = toBaselineItemModel('saving', testBaseline().savingPositions[0], 'EUR');
    expect(toBaselineItemInput('saving', 'sav-1', model)).toMatchObject({
      kind: 'BALANCE',
      valuationDate: '2026-11-01',
      frequency: null,
      effectiveFrom: null,
    });
    const contribution = toBaselineItemInput('saving', null, {
      ...model,
      savingKind: 'CONTRIBUTION',
      effectiveFrom: '2026-12-01',
      amount: ' 200 ',
      currency: 'eur',
    });
    expect(contribution).toMatchObject({
      kind: 'CONTRIBUTION',
      money: { amount: '200', currency: 'EUR' },
      frequency: 'MONTHLY',
      effectiveFrom: '2026-12-01',
      valuationDate: null,
    });
  });
});
