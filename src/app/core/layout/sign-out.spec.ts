import { TestBed } from '@angular/core/testing';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { AtlasSession } from '../data-access/auth/atlas-session';
import { AtlasSignOut, SIGN_OUT_FAILED } from './sign-out';

describe('AtlasSignOut (F9-5)', () => {
  const session = { signOut: vi.fn(), accounts: true, signingOut: () => false };
  const toast = { show: vi.fn() };

  function setup() {
    TestBed.configureTestingModule({
      providers: [
        { provide: AtlasSession, useValue: session },
        { provide: AtlasToast, useValue: toast },
      ],
    });
    return TestBed.inject(AtlasSignOut);
  }

  beforeEach(() => {
    session.signOut.mockReset();
    toast.show.mockReset();
  });

  it('says nothing when the session ended', async () => {
    session.signOut.mockResolvedValue(true);
    await setup().signOut();
    expect(toast.show).not.toHaveBeenCalled();
  });

  it('explains a sign-out the backend did not confirm', async () => {
    session.signOut.mockResolvedValue(false);
    await setup().signOut();
    expect(toast.show).toHaveBeenCalledWith(SIGN_OUT_FAILED);
  });
});
