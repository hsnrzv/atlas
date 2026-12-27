import { Injectable, Injector, inject } from '@angular/core';
import { AtlasSession } from '../data-access/auth/atlas-session';

export const SIGN_OUT_FAILED = "Couldn't sign you out. Check your connection, then try again.";

/** "Sign out" for the account menu, More and Profile (F9-5); only shown when the build has accounts. */
@Injectable({ providedIn: 'root' })
export class AtlasSignOut {
  private readonly session = inject(AtlasSession);
  private readonly injector = inject(Injector);

  readonly available = this.session.accounts;
  readonly busy = this.session.signingOut;

  async signOut(): Promise<void> {
    if (!(await this.session.signOut())) {
      // Loaded on failure only: the topbar is in the initial bundle, and the snack bar is not needed there otherwise.
      const { AtlasToast } = await import('../../shared/ui/toast/atlas-toast');
      this.injector.get(AtlasToast).show(SIGN_OUT_FAILED);
    }
  }
}
