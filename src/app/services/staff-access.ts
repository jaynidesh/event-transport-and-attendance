export interface StaffAccess { active?: boolean; role?: string; }
export function canAccessLottery(staff: StaffAccess | null | undefined): boolean {
  return staff?.active === true && ['admin', 'lottery_operator'].includes(staff.role || '');
}
export function canControlLottery(staff: StaffAccess | null | undefined): boolean {
  return staff?.active === true && ['admin', 'lottery_drawer'].includes(staff.role || '');
}
export function canAccessAttendance(staff: StaffAccess | null | undefined): boolean {
  return staff?.active === true && ['admin', 'staff', 'moderator', 'checkin'].includes(staff.role || '');
}
export function staffLanding(staff: StaffAccess | null | undefined): string {
  if (staff?.active !== true) return '/staff/login';
  if (staff.role === 'lottery_drawer') return '/staff/lottery-control';
  if (staff.role === 'lottery_operator') return '/staff/lottery-home';
  return canAccessAttendance(staff) ? '/staff/dashboard' : '/staff/login';
}
export function loginDestination(staff: StaffAccess | null | undefined, destination: string | null): string {
  if (destination === 'lottery' && canAccessLottery(staff)) return '/staff/lottery';
  if (destination === 'import' && staff?.active === true && staff.role === 'admin') return '/staff/import';
  return staffLanding(staff);
}
