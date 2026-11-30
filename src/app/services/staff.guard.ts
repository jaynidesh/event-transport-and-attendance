import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { get, ref } from 'firebase/database';
import { auth, database } from './firebase';
import { environment } from '../../environments/environment';
import { canAccessAttendance, staffLanding } from './staff-access';

export const staffGuard: CanActivateFn = async () => {
  const router = inject(Router);
  await auth.authStateReady();
  if (!auth.currentUser) return router.parseUrl('/staff/login');
  try {
    const snapshot = await get(ref(database, `events/${environment.eventId}/staff/${auth.currentUser.uid}`));
    const staff = snapshot.val();
    return canAccessAttendance(staff) ? true : router.parseUrl(staffLanding(staff));
  } catch { return router.parseUrl('/staff/login'); }
};
