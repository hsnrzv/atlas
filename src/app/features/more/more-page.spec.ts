import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ATLAS_ENVIRONMENT } from '../../core/config/atlas-environment';
import { AtlasSession } from '../../core/data-access/auth/atlas-session';
import { MorePage } from './more-page';

describe('MorePage', () => {
  it('lists the remaining areas in labelled groups and links back home', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MorePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toBe('More of your Atlas');
    expect(root.querySelector('a.back')?.getAttribute('href')).toBe('/atlas');
    const groups = [...root.querySelectorAll('section')];
    expect(groups.map((group) => group.querySelector('h2')?.textContent)).toEqual([
      'Your Atlas',
      'Your space',
    ]);
    expect([...groups[0].querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      '/waypoints',
      '/steps',
      '/connections',
      '/dimensions',
      '/money',
      '/time',
    ]);
  });

  it('ends Your space with Sign out when the build has accounts (F9-5)', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ATLAS_ENVIRONMENT,
          useValue: { devTools: false, companionArt: false, auth: true },
        },
      ],
    });
    const signOut = vi.spyOn(TestBed.inject(AtlasSession), 'signOut').mockResolvedValue(true);
    const fixture = TestBed.createComponent(MorePage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    const button = root.querySelector<HTMLButtonElement>('section:last-of-type button.row');
    expect(button?.textContent?.trim()).toBe('Sign out');
    button?.click();
    expect(signOut).toHaveBeenCalledOnce();
  });

  it('has no Sign out without accounts', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MorePage);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('button.row')).toBeNull();
  });
});
