import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AtlasSession, type AtlasUser } from '../../core/data-access/auth/atlas-session';
import { AtlasSignOut } from '../../core/layout/sign-out';
import { ProfilePage } from './profile-page';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('ProfilePage (F9-5)', () => {
  const signOut = { available: true, busy: signal(false), signOut: vi.fn() };

  async function render(user: AtlasUser | null, available = true) {
    signOut.available = available;
    signOut.signOut.mockReset().mockResolvedValue(undefined);
    TestBed.configureTestingModule({
      providers: [
        { provide: AtlasSession, useValue: { user: signal(user) } },
        { provide: AtlasSignOut, useValue: signOut },
      ],
    });
    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the signed-in name and signs out', async () => {
    const root = await render({ displayName: 'Atlas E2E' });

    expect(text(root.querySelector('h1'))).toBe('Profile');
    expect(text(root.querySelector('.name'))).toBe('Atlas E2E');
    const button = root.querySelector<HTMLButtonElement>('button.action');
    expect(text(button)).toBe('Sign out');
    button?.click();
    expect(signOut.signOut).toHaveBeenCalledOnce();
  });

  it('copes with an account without a name', async () => {
    const root = await render({ displayName: null });
    expect(text(root.querySelector('.name'))).toBe('Your account has no name yet.');
  });

  it('has no Sign out without accounts', async () => {
    const root = await render(null, false);
    expect(root.querySelector('button')).toBeNull();
    expect(text(root.querySelector('.hint'))).toContain('no accounts');
  });
});
