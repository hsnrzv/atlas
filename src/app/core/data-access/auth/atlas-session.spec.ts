import { HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ATLAS_ENVIRONMENT, AtlasEnvironment } from '../../config/atlas-environment';
import { AtlasDataError } from '../data-error';
import { provideAtlasHttp } from '../http/provide-atlas-http';
import { AUTH_REDIRECT, AtlasSession, authUrl, returnToPath } from './atlas-session';

function setup(auth: boolean) {
  const redirect = vi.fn();
  TestBed.configureTestingModule({
    providers: [
      provideAtlasHttp(),
      provideHttpClientTesting(),
      { provide: AUTH_REDIRECT, useValue: redirect },
      {
        provide: ATLAS_ENVIRONMENT,
        useValue: {
          devTools: false,
          companionArt: false,
          auth,
        } satisfies AtlasEnvironment,
      },
    ],
  });
  return {
    redirect,
    session: TestBed.inject(AtlasSession),
    http: TestBed.inject(HttpClient),
    backend: TestBed.inject(HttpTestingController),
  };
}

const UNAUTHORIZED = { status: 401, statusText: 'Unauthorized' };
const CSRF_REJECTED = {
  body: { status: 403, title: 'Forbidden', code: 'CSRF_REJECTED' },
  options: { status: 403, statusText: 'Forbidden' },
};

/** Lets the promise chain behind a request reach the next request. */
const settle = () => new Promise((resolve) => setTimeout(resolve));

async function signIn(session: AtlasSession, backend: HttpTestingController) {
  const done = session.bootstrap();
  backend.expectOne('/api/v1/me').flush({ displayName: 'Mara' });
  await done;
}

describe('AtlasSession (F4-5, F9-4…F9-6)', () => {
  const start = `${location.pathname}${location.search}${location.hash}`;
  afterEach(() => {
    history.replaceState(null, '', start);
    TestBed.inject(HttpTestingController).verify();
  });

  it('does nothing while the auth flag is off, and a 401 only reaches the caller', async () => {
    const { session, http, backend, redirect } = setup(false);
    await session.bootstrap();
    backend.expectNone('/api/v1/me');
    expect(session.status()).toBe('disabled');
    expect(session.accounts).toBe(false);

    const read = firstValueFrom(http.get('/api/v1/dashboard'));
    backend.expectOne('/api/v1/dashboard').flush(null, UNAUTHORIZED);
    await expect(read).rejects.toMatchObject({ reason: 'unauthorized' });
    expect(redirect).not.toHaveBeenCalled();
  });

  it('loads /me once and reports the signed-in user', async () => {
    const { session, backend } = setup(true);
    expect(session.status()).toBe('unknown');
    const first = session.bootstrap();
    const second = session.bootstrap();
    backend.expectOne('/api/v1/me').flush({ displayName: 'Mara' });
    await Promise.all([first, second]);
    expect(session.signedIn()).toBe(true);
    expect(session.user()).toEqual({ displayName: 'Mara' });
    await session.bootstrap();
  });

  it('treats a 401 from /me at start as "not signed in", without leaving the page', async () => {
    const { session, backend, redirect } = setup(true);
    const done = session.bootstrap();
    backend.expectOne('/api/v1/me').flush(null, UNAUTHORIZED);
    await done;
    expect(session.status()).toBe('signed-out');
    expect(redirect).not.toHaveBeenCalled();
  });

  it('sends the browser to sign in once, back to this page, when a session ends during use', async () => {
    const { session, http, backend, redirect } = setup(true);
    await signIn(session, backend);
    history.replaceState(null, '', '/destinations?view=list#top');

    for (const path of ['/api/v1/dashboard', '/api/v1/goals']) {
      const read = firstValueFrom(http.get(path));
      backend.expectOne(path).flush(null, UNAUTHORIZED);
      await expect(read).rejects.toBeInstanceOf(AtlasDataError);
    }
    expect(session.status()).toBe('signed-out');
    expect(redirect).toHaveBeenCalledExactlyOnceWith(
      '/api/auth/login?returnTo=%2Fdestinations%3Fview%3Dlist%23top',
    );
  });

  it('leaves a 403 and other failures to the error message', async () => {
    const { session, http, backend, redirect } = setup(true);
    const read = firstValueFrom(http.get('/api/v1/dashboard'));
    backend.expectOne('/api/v1/dashboard').flush(null, { status: 403, statusText: 'Forbidden' });
    await expect(read).rejects.toMatchObject({ reason: 'unauthorized' });

    const done = session.bootstrap();
    backend.expectOne('/api/v1/me').flush(null, { status: 400, statusText: 'Bad Request' });
    await done;
    expect(session.status()).toBe('unknown');
    expect(redirect).not.toHaveBeenCalled();
  });

  it('ignores requests outside the API', async () => {
    const { http, backend, redirect } = setup(true);
    const read = firstValueFrom(http.get('/assets/x.json'));
    backend.expectOne('/assets/x.json').flush(null, UNAUTHORIZED);
    await expect(read).rejects.toBeTruthy();
    expect(redirect).not.toHaveBeenCalled();
  });

  describe('a stale XSRF token (403 CSRF_REJECTED)', () => {
    it('renews the token through /me and sends the write once more', async () => {
      const { http, backend } = setup(true);
      const write = firstValueFrom(http.post('/api/v1/goals', { title: 'Run' }));
      backend.expectOne('/api/v1/goals').flush(CSRF_REJECTED.body, CSRF_REJECTED.options);
      await settle();
      backend.expectOne('/api/v1/me').flush({ displayName: 'Mara' });
      await settle();
      const retry = backend.expectOne('/api/v1/goals');
      expect(retry.request.body).toEqual({ title: 'Run' });
      retry.flush({ id: 'g-1' });
      await expect(write).resolves.toEqual({ id: 'g-1' });
    });

    it('gives up after one retry', async () => {
      const { http, backend } = setup(true);
      const write = firstValueFrom(http.post('/api/v1/goals', {}));
      backend.expectOne('/api/v1/goals').flush(CSRF_REJECTED.body, CSRF_REJECTED.options);
      await settle();
      backend.expectOne('/api/v1/me').flush({ displayName: 'Mara' });
      await settle();
      backend.expectOne('/api/v1/goals').flush(CSRF_REJECTED.body, CSRF_REJECTED.options);
      await expect(write).rejects.toMatchObject({
        reason: 'unauthorized',
        message: 'This page is out of date. Reload it, then try again.',
      });
    });
  });

  describe('signOut (F9-5)', () => {
    it("ends the backend session and follows Entra's logout", async () => {
      const { session, http, backend, redirect } = setup(true);
      await signIn(session, backend);

      const done = session.signOut();
      expect(session.signingOut()).toBe(true);
      backend
        .expectOne({ method: 'POST', url: '/api/auth/logout' })
        .flush({ logoutUrl: 'https://login.example/logout' });
      await expect(done).resolves.toBe(true);
      expect(session.status()).toBe('signed-out');
      expect(session.user()).toBeNull();
      expect(redirect).toHaveBeenCalledExactlyOnceWith('https://login.example/logout');

      const read = firstValueFrom(http.get('/api/v1/dashboard'));
      backend.expectOne('/api/v1/dashboard').flush(null, UNAUTHORIZED);
      await expect(read).rejects.toBeInstanceOf(AtlasDataError);
      expect(redirect).toHaveBeenCalledTimes(1);
    });

    it('goes to /sign-in when there is no Entra session to end', async () => {
      const { session, backend, redirect } = setup(true);
      const done = session.signOut();
      backend.expectOne('/api/auth/logout').flush({ logoutUrl: null });
      await done;
      expect(redirect).toHaveBeenCalledExactlyOnceWith('/sign-in');
    });

    it('renews a stale XSRF token once', async () => {
      const { session, backend, redirect } = setup(true);
      const done = session.signOut();
      backend.expectOne('/api/auth/logout').flush(CSRF_REJECTED.body, CSRF_REJECTED.options);
      await settle();
      backend.expectOne('/api/v1/me').flush({ displayName: 'Mara' });
      await settle();
      backend.expectOne('/api/auth/logout').flush({ logoutUrl: null });
      await expect(done).resolves.toBe(true);
      expect(redirect).toHaveBeenCalledExactlyOnceWith('/sign-in');
    });

    it('stays signed in when the backend cannot be reached', async () => {
      const { session, backend, redirect } = setup(true);
      await signIn(session, backend);
      const done = session.signOut();
      backend
        .expectOne('/api/auth/logout')
        .flush(null, { status: 503, statusText: 'Service Unavailable' });
      await expect(done).resolves.toBe(false);
      expect(session.signingOut()).toBe(false);
      expect(session.signedIn()).toBe(true);
      expect(redirect).not.toHaveBeenCalled();
    });
  });
});

describe('returnTo (F9-4)', () => {
  it.each(['/', '/destinations', '/goals/1?tab=steps#a', '/welcome/setup'])('keeps %s', (path) =>
    expect(returnToPath(path)).toBe(path),
  );

  it.each([
    undefined,
    '',
    'destinations',
    'https://evil.example/',
    '//evil.example',
    '/\\evil.example',
    '/a b',
    '/a\tb',
    '/api/v1/me',
    '/sign-in',
    '/sign-in?returnTo=%2F',
  ])('drops %j', (value) => expect(returnToPath(value)).toBeNull());

  it('drops a path longer than 512 characters', () => {
    expect(returnToPath(`/${'a'.repeat(511)}`)).not.toBeNull();
    expect(returnToPath(`/${'a'.repeat(512)}`)).toBeNull();
  });

  it('adds returnTo to the backend URL unless it is the start page', () => {
    expect(authUrl('/api/auth/login', '/')).toBe('/api/auth/login');
    expect(authUrl('/api/auth/login', '//x')).toBe('/api/auth/login');
    expect(authUrl('/api/auth/signup', '/steps?x=1')).toBe(
      '/api/auth/signup?returnTo=%2Fsteps%3Fx%3D1',
    );
  });
});

describe('XSRF configuration (F4-5)', () => {
  it('sends the XSRF-TOKEN cookie back as X-XSRF-TOKEN on same-origin writes', async () => {
    const { http, backend } = setup(false);
    document.cookie = 'XSRF-TOKEN=t-123; path=/';
    try {
      const write = firstValueFrom(http.post('/api/v1/goals', {}));
      const request = backend.expectOne('/api/v1/goals');
      expect(request.request.headers.get('X-XSRF-TOKEN')).toBe('t-123');
      request.flush({});
      await write;
    } finally {
      document.cookie = 'XSRF-TOKEN=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    }
  });
});
