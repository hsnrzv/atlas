import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { AtlasSession } from '../../core/data-access/auth/atlas-session';
import { PROFILE } from '../../core/layout/navigation';
import { AtlasSignOut } from '../../core/layout/sign-out';
import { AtlasIcon } from '../../shared/icons/atlas-icon';
import { AtlasPageHeader } from '../../shared/ui/page-header/page-header';

/**
 * Profile (F9-5): the name the identity provider knows and "Sign out". Email, password and account deletion live on
 * Microsoft Entra's pages; Atlas holds no credentials. Not drawn in Figma V3; built like Settings.
 */
@Component({
  selector: 'atlas-profile-page',
  imports: [AtlasIcon, AtlasPageHeader, MatButton],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage {
  protected readonly title = PROFILE.label;
  protected readonly session = inject(AtlasSession);
  protected readonly signOut = inject(AtlasSignOut);
}
