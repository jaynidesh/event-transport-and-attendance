import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { get, ref } from 'firebase/database';
import { auth, database } from './firebase';
import { environment } from '../../environments/environment';
import { canAccessLottery, canControlLottery, staffLanding } from './staff-access';

export const lotteryGuard: CanActivateFn = async (_route, state) => {
  const router = inject(Router);
  const loginUrl = state.url === '/staff/lottery-home' ? '/staff/login' : '/staff/login?returnUrl=lottery';
  await auth.authStateReady();
  if (!auth.currentUser) return router.parseUrl(loginUrl);
  try {
    const snapshot = await get(ref(database, `events/${environment.eventId}/staff/${auth.currentUser.uid}`));
    const staff = snapshot.val();
    return canAccessLottery(staff) ? true : router.parseUrl(staffLanding(staff));
  } catch { return router.parseUrl(loginUrl); }
};

export const lotteryControllerGuard: CanActivateFn = async () => {
  const router = inject(Router);
  await auth.authStateReady();
  if (!auth.currentUser) return router.parseUrl('/staff/login');
  try {
    const snapshot = await get(ref(database, `events/${environment.eventId}/staff/${auth.currentUser.uid}`));
    const staff = snapshot.val();
    return canControlLottery(staff) ? true : router.parseUrl(staffLanding(staff));
  } catch { return router.parseUrl('/staff/login'); }
};
