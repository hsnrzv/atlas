import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { NEVER, of, throwError } from 'rxjs';
import { AtlasDataError } from '../../core/data-access/data-error';
import { CapacityRepository, GoalRepository } from '../../core/data-access/ports';
import type { AvailabilityDialogData } from './components/availability-dialog/availability-dialog';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { TimeStore } from './data-access/time.store';
import { AVAILABILITY, capacityStub, COMMITMENT, goalsStub } from './testing/time-fixtures';
import { TimePage } from './time-page';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('TimePage', () => {
  function render(capacity = capacityStub()) {
    const dialog = { open: vi.fn(() => ({ afterClosed: () => of(true) })) };
    const toast = { show: vi.fn() };
    TestBed.configureTestingModule({
      providers: [
        TimeStore,
        { provide: CapacityRepository, useValue: capacity },
        { provide: GoalRepository, useValue: goalsStub() },
        { provide: MatDialog, useValue: dialog },
        { provide: AtlasToast, useValue: toast },
      ],
    });
    const fixture = TestBed.createComponent(TimePage);
    const settle = async () => {
      fixture.detectChanges();
      for (let i = 0; i < 3; i++) {
        TestBed.tick();
        await new Promise((resolve) => setTimeout(resolve));
      }
      fixture.detectChanges();
    };
    return { fixture, root: fixture.nativeElement as HTMLElement, dialog, toast, capacity, settle };
  }

  it('shows the loading and error states with Retry', async () => {
    const capacity = capacityStub();
    capacity.summary = () => NEVER;
    capacity.availability = () => throwError(() => new AtlasDataError('Down', 'unavailable'));
    const { root, settle } = render(capacity);
    await settle();

    expect(text(root.querySelector('h1'))).toBe('Time');
    expect(text(root.querySelector('.week'))).toContain('Loading your week');
    expect(text(root)).toContain('Time settings could not load');
    expect(text(root.querySelector('atlas-feedback-state button'))).toBe('Retry');
  });

  it.each([
    ['the week summary', 'availability' as const],
    ['the settings', 'summary' as const],
  ])('holds %s back until the other read arrives, so both appear together', async (_, pending) => {
    const capacity = capacityStub();
    capacity[pending] = () => NEVER;
    const { root, settle } = render(capacity);
    await settle();

    expect(text(root.querySelector('.week'))).toContain('Loading your week');
    expect(text(root)).toContain('Loading your time settings');
    expect(root.querySelector('atlas-week-summary')).toBeNull();
    expect(root.querySelector('section.card')).toBeNull();
  });

  it('shows the week, availability, commitments and the first Destination’s time plan', async () => {
    const { root, settle } = render();
    await settle();

    expect(text(root.querySelector('atlas-week-summary h2'))).toBe(
      'Week of Dec 21, 2026 – Dec 27, 2026',
    );
    expect(text(root.querySelector('atlas-week-summary'))).toContain(
      'Over capacity. Planned time exceeds free time.',
    );
    const sections = [...root.querySelectorAll('section.card')].map(text);
    expect(sections[0]).toContain('From Dec 1, 2026 20 h a week');
    expect(sections[1]).toContain('Work Every week · 10 h · From Jan 1, 2026');
    expect(sections[2]).toContain('Run a marathon');
    expect(sections[2]).toContain('Waypoint · Base training 10 h 30 min a week');
  });

  it('adds availability to the whole list with the version read and confirms it', async () => {
    const { root, dialog, toast, capacity, settle } = render();
    const save = vi.spyOn(capacity, 'saveAvailability');
    await settle();

    [...root.querySelectorAll('button')].find((b) => text(b) === 'Add availability')!.click();
    const data = (dialog.open.mock.calls[0] as unknown[])[1] as { data: AvailabilityDialogData };
    const entry = {
      effectiveFrom: '2026-11-01',
      mode: 'WEEKLY_TOTAL' as const,
      totalMinutes: 600,
      weekdayMinutes: null,
    };
    expect(await data.data.save(entry)).toBeNull();

    expect(save).toHaveBeenCalledWith([entry, ...AVAILABILITY.entries], 3);
    expect(toast.show).toHaveBeenCalledWith('Availability saved');
  });

  it('deletes a commitment after confirmation and keeps a failure on screen', async () => {
    const capacity = capacityStub();
    const remove = vi
      .spyOn(capacity, 'deleteCommitment')
      .mockReturnValue(
        throwError(() => new AtlasDataError('This commitment no longer exists.', 'not-found')),
      );
    const { root, dialog, settle } = render(capacity);
    await settle();

    root.querySelector<HTMLButtonElement>('[aria-label="Delete commitment Work"]')!.click();
    await settle();

    expect(dialog.open).toHaveBeenCalledTimes(1);
    expect(text(root.querySelector('atlas-plan-alert'))).toContain(
      'This commitment no longer exists.',
    );
    expect(remove).toHaveBeenCalledWith(COMMITMENT);
  });
});
