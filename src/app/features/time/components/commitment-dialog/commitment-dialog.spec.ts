import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AtlasCommitmentDialog, type CommitmentDialogData } from './commitment-dialog';

describe('AtlasCommitmentDialog', () => {
  function render(data: Partial<CommitmentDialogData> = {}) {
    const close = vi.fn();
    const save = vi.fn<CommitmentDialogData['save']>(async () => null);
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { initial: null, save, ...data } },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const fixture = TestBed.createComponent(AtlasCommitmentDialog);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const submitForm = async () => {
      host.querySelector('form')!.dispatchEvent(new Event('submit'));
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    };
    return { host, save, close, submitForm };
  }

  const initial = {
    title: 'Work',
    recurrence: 'WEEKLY' as const,
    dayOfWeek: null,
    minutes: 600,
    effectiveFrom: '2026-01-01',
    effectiveTo: null,
    notes: null,
  };

  it('saves an edited commitment as whole minutes', async () => {
    const { host, save, close, submitForm } = render({ initial });
    expect(host.querySelector('h2')?.textContent).toBe('Edit commitment');
    expect(host.querySelector('mat-hint')?.textContent).toBe('= 10 h');

    await submitForm();
    expect(save).toHaveBeenCalledWith(initial);
    expect(close).toHaveBeenCalledWith(true);
  });

  it('requires a title, minutes and a first day before saving', async () => {
    const { host, save, submitForm } = render();
    await submitForm();

    expect(save).not.toHaveBeenCalled();
    expect([...host.querySelectorAll('mat-error')].map((error) => error.textContent)).toEqual([
      'Enter a title.',
      'Enter whole minutes, for example 90.',
      'Choose the first day.',
    ]);
  });

  it('shows the backend’s field errors on their fields', async () => {
    const { host, close, submitForm } = render({
      initial,
      save: async () => ({
        message: 'Check the highlighted fields.',
        fieldErrors: { effectiveTo: 'The end must be after the start.' },
      }),
    });
    await submitForm();

    expect(close).not.toHaveBeenCalled();
    expect(host.querySelector('mat-error')?.textContent).toBe('The end must be after the start.');
  });
});
