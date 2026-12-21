import { TestBed } from '@angular/core/testing';
import { AtlasWeekSummary, type WeekSummaryVm } from './week-summary';

const VM: WeekSummaryVm = {
  title: 'Week of 21 Dec 2026 – 27 Dec 2026',
  availability: 'Weekly total availability, set from 1 Dec 2026.',
  figures: [
    { label: 'Available', value: '20 h', negative: false },
    { label: 'Free', value: '−30 min', negative: true },
  ],
  commitments: [{ key: 'c-1', title: 'Work', value: '10 h' }],
  plans: [],
  estimates: [],
  conflicts: [{ label: 'Over capacity', message: 'Planned time exceeds free time.' }],
};

describe('AtlasWeekSummary', () => {
  it('shows the figures, the lists and the conflicts as text, and moves between weeks', () => {
    const fixture = TestBed.createComponent(AtlasWeekSummary);
    fixture.componentRef.setInput('summary', VM);
    fixture.componentRef.setInput('current', true);
    const previous = vi.fn();
    fixture.componentInstance.previous.subscribe(previous);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const text = host.textContent!.replace(/\s+/g, ' ');

    expect(host.querySelector('h2')?.textContent).toBe(VM.title);
    expect(host.querySelector('.is-negative')?.textContent).toContain('−30 min');
    expect(text).toContain('Over capacity. Planned time exceeds free time.');
    expect(text).toContain('Work 10 h');
    expect(text).toContain('No time plans this week.');

    const buttons = [...host.querySelectorAll<HTMLButtonElement>('.nav button')];
    expect(buttons.map((button) => button.textContent?.trim())).toEqual([
      'Previous week',
      'This week',
      'Next week',
    ]);
    expect(buttons[1].disabled).toBe(true);
    buttons[0].click();
    expect(previous).toHaveBeenCalled();
  });
});
