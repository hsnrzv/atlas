import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SignInPage } from './sign-in-page';

const text = (element: Element | null | undefined) =>
  element?.textContent?.replace(/\s+/g, ' ').trim();

describe('SignInPage (F9-4)', () => {
  async function render(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'sign-in', component: SignInPage }], withComponentInputBinding()),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return { harness, root: harness.routeNativeElement as HTMLElement };
  }

  const links = (root: HTMLElement) =>
    [...root.querySelectorAll('a')].map((a) => [text(a), a.getAttribute('href')]);

  it('links both buttons to the backend, without returnTo for the start page', async () => {
    const { root } = await render('/sign-in');

    expect(text(root.querySelector('h1'))).toBe('Your life, mapped with purpose.');
    expect(links(root)).toEqual([
      ['Create account', '/api/auth/signup'],
      ['Sign in', '/api/auth/login'],
    ]);
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it('passes a page of the app on as returnTo', async () => {
    const { root } = await render('/sign-in?returnTo=%2Fdestinations%3Fview%3Dlist');

    expect(links(root)).toEqual([
      ['Create account', '/api/auth/signup?returnTo=%2Fdestinations%3Fview%3Dlist'],
      ['Sign in', '/api/auth/login?returnTo=%2Fdestinations%3Fview%3Dlist'],
    ]);
  });

  it.each(['https://evil.example', '//evil.example', '/\\evil.example', '/api/v1/me', '/sign-in'])(
    'drops returnTo %s',
    async (target) => {
      const { root } = await render(`/sign-in?returnTo=${encodeURIComponent(target)}`);

      expect(links(root).map(([, href]) => href)).toEqual(['/api/auth/signup', '/api/auth/login']);
    },
  );

  it.each([
    ['access_denied', 'Sign-in was cancelled.'],
    ['sign_in_failed', 'Sign-in failed. Try again.'],
    ['anything_else', 'Sign-in failed. Try again.'],
  ])('explains authError=%s until dismissed', async (code, message) => {
    const { harness, root } = await render(`/sign-in?authError=${code}`);

    const alert = root.querySelector('atlas-plan-alert');
    expect(text(alert?.querySelector('[role="alert"]'))).toBe(message);

    (alert?.querySelector('button') as HTMLButtonElement).click();
    harness.detectChanges();
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });
});
