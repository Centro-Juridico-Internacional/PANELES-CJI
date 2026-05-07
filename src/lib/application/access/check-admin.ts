import type { User } from 'firebase/auth';

import { isSuperAdminEmail } from '@lib/domain/access';
import { isUserAllowed } from '@lib/infrastructure/firebase/auth';

export function isSuperAdmin(user: User | null): boolean {
  if (!isUserAllowed(user)) return false;
  return isSuperAdminEmail(user?.email);
}
