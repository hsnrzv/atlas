import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  provideRouter,
  Router,
  type ActivatedRouteSnapshot,
  type RouterStateSnapshot,
} from '@angular/router';
import { AtlasSession, type SessionStatus } from './atlas-session';
import { signedInGuard } from './signed-in.guard';

describe('signedInGuard (F9-4)', () => {
  function run(status: SessionStatus, url: string) {
    const bootstrap = vi.fn().mockResolvedValue(undefined);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AtlasSession, useValue: { bootstrap, status: signal(status) } },
      ],
    });
    const result = TestBed.runInInjectionContext(() =>
      signedInGuard({} as ActivatedRouteSnapshot, { url } as RouterStateSnapshot),
    ) as Promise<unknown>;
    return { result, bootstrap };
  }

  it.each(['signed-in', 'disabled', 'unknown'] as const)(
    'opens the page when %s',
    async (status) => {
      const { result, bootstrap } = run(status, '/steps');
      await expect(result).resolves.toBe(true);
      expect(bootstrap).toHaveBeenCalledOnce();
    },
  );

  it('sends a visitor without a session to /sign-in, keeping the page', async () => {
    const { result } = run('signed-out', '/destinations/g-1?tab=steps');
    const tree = await result;
    expect(TestBed.inject(Router).serializeUrl(tree as never)).toBe(
      '/sign-in?returnTo=%2Fdestinations%2Fg-1%3Ftab%3Dsteps',
    );
  });

  it('leaves returnTo out for the start page', async () => {
    const { result } = run('signed-out', '/');
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
  });
});
