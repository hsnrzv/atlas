import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AtlasScenarioDialog, type ScenarioDialogData } from './scenario-dialog';

const IMPACTS = [
  { id: 'imp-1', label: 'Earn a master’s degree · Course fees' },
  { id: 'imp-2', label: 'Run a marathon · Shoes' },
];

describe('AtlasScenarioDialog', () => {
  function render(overrides: Partial<ScenarioDialogData> = {}) {
    const close = vi.fn();
    const data: ScenarioDialogData = {
      scenario: null,
      impacts: IMPACTS,
      save: vi.fn(async () => null),
      ...overrides,
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { close } },
      ],
    });
    const fixture = TestBed.createComponent(AtlasScenarioDialog);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const submitForm = async () => {
      host.querySelector('form')!.dispatchEvent(new Event('submit'));
      await new Promise((resolve) => setTimeout(resolve));
      fixture.detectChanges();
    };
    return { fixture, host, data, close, submitForm };
  }

  it('asks for a name', async () => {
    const { host, data, submitForm } = render();
    await submitForm();
    expect(data.save).not.toHaveBeenCalled();
    expect(host.querySelector('mat-error')?.textContent).toBe(
      'Enter a name, for example Move to Munich.',
    );
  });

  it('saves the picked impacts and keeps ones that can no longer be picked', async () => {
    const { fixture, host, data, close, submitForm } = render({
      scenario: {
        id: 's1',
        version: 1,
        name: 'Study abroad',
        assumptionNotes: 'Scholarship covers rent',
        impactIds: ['imp-realised', 'imp-1'],
        createdAt: '2026-11-01T09:00:00Z',
        updatedAt: '2026-11-01T09:00:00Z',
      },
    });
    expect(host.querySelector('h2')?.textContent).toBe('Edit scenario');
    const boxes = host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    expect([...boxes].map((box) => box.checked)).toEqual([true, false]);
    boxes[0].click();
    boxes[1].click();
    fixture.detectChanges();
    await submitForm();
    expect(data.save).toHaveBeenCalledWith({
      name: 'Study abroad',
      assumptionNotes: 'Scholarship covers rent',
      impactIds: ['imp-realised', 'imp-2'],
    });
    expect(close).toHaveBeenCalledWith(true);
  });
});
