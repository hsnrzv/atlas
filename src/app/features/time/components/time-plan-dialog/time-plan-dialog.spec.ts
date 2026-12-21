import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AtlasTimePlanDialog, type TimePlanDialogData } from './time-plan-dialog';

describe('AtlasTimePlanDialog', () => {
  it('plans time for the whole Destination by default', async () => {
    const close = vi.fn();
    const save = vi.fn<TimePlanDialogData['save']>(async () => null);
    const data: TimePlanDialogData = {
      goalTitle: 'Run a marathon',
      nodeOptions: [{ id: 'n-1', label: 'Waypoint · Base training' }],
      initial: null,
      save,
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const fixture = TestBed.createComponent(AtlasTimePlanDialog);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const type = (selector: string, value: string) => {
      const input = host.querySelector<HTMLInputElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    expect(host.textContent).toContain('Weekly time for Run a marathon.');
    type('input[inputmode="numeric"]', '90');
    type('input[type="date"]', '2027-01-04');
    host.querySelector('form')!.dispatchEvent(new Event('submit'));
    await new Promise((resolve) => setTimeout(resolve));

    expect(save).toHaveBeenCalledWith({
      nodeId: null,
      minutesPerWeek: 90,
      periodFrom: '2027-01-04',
      periodTo: null,
      notes: null,
    });
    expect(close).toHaveBeenCalledWith(true);
  });
});
