import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { get, ref } from 'firebase/database';
import { auth, database } from './firebase';
import { environment } from '../../environments/environment';
import { staffLanding } from './staff-access';

export const adminGuard: CanActivateFn = async (_route, state) => {
  const router = inject(Router);
  const loginUrl = state.url.startsWith('/staff/lottery') ? '/staff/login?returnUrl=lottery' : '/staff/login?returnUrl=import';
  await auth.authStateReady();
  if (!auth.currentUser) return router.parseUrl(loginUrl);
  try {
    const snapshot = await get(ref(database, `events/${environment.eventId}/staff/${auth.currentUser.uid}`));
    const staff = snapshot.val();
    return staff?.active === true && staff?.role === 'admin'
      ? true : router.parseUrl(staffLanding(staff));
  } catch {
    return router.parseUrl(loginUrl);
  }
};
