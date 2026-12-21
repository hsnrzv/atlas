import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AtlasAvailabilityDialog, type AvailabilityDialogData } from './availability-dialog';

describe('AtlasAvailabilityDialog', () => {
  function render(save: AvailabilityDialogData['save'] = vi.fn(async () => null)) {
    const close = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { initial: null, save } },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const fixture = TestBed.createComponent(AtlasAvailabilityDialog);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const type = (selector: string, value: string) => {
      const input = host.querySelector<HTMLInputElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
      input.dispatchEvent(new Event('blur'));
      fixture.detectChanges();
    };
    const submitForm = async () => {
      host.querySelector('form')!.dispatchEvent(new Event('submit'));
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    };
    return { host, save, close, type, submitForm };
  }

  it('checks whole minutes and saves a weekly total', async () => {
    const { host, save, close, type, submitForm } = render();
    expect(host.querySelector('h2')?.textContent).toBe('Add availability');

    type('input[type="date"]', '2027-01-04');
    type('input[inputmode="numeric"]', '10.5');
    await submitForm();
    expect(save).not.toHaveBeenCalled();
    expect(host.querySelector('mat-error')?.textContent).toContain('Enter whole minutes');

    type('input[inputmode="numeric"]', '600');
    expect(host.querySelector('mat-hint')?.textContent).toBe('= 10 h');
    await submitForm();
    expect(save).toHaveBeenCalledWith({
      effectiveFrom: '2027-01-04',
      mode: 'WEEKLY_TOTAL',
      totalMinutes: 600,
      weekdayMinutes: null,
    });
    expect(close).toHaveBeenCalledWith(true);
  });

  it('keeps the dialog open and puts the backend’s field error on its field', async () => {
    const { host, close, type, submitForm } = render(async () => ({
      message: 'Check the highlighted fields.',
      fieldErrors: { 'entries[0].totalMinutes': 'A week has at most 10080 minutes.' },
    }));
    type('input[type="date"]', '2027-01-04');
    type('input[inputmode="numeric"]', '20000');
    await submitForm();

    expect(close).not.toHaveBeenCalled();
    expect(host.querySelector('[role="alert"]')?.textContent).toBe('Check the highlighted fields.');
    expect(host.querySelector('mat-error')?.textContent).toContain(
      'A week has at most 10080 minutes.',
    );
  });
});
