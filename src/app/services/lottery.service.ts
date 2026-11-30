import { Injectable } from '@angular/core';
import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase';
import { environment } from '../../environments/environment';

export interface LotteryWinner { employeeId: string; ticketNumber: string; at: number; by: string; }
export interface LotteryHistory {
  slot: number; prize: string; winner: LotteryWinner; replacedWinner: LotteryWinner | null;
  reason: 'initial-draw' | 'did-not-come-forward'; at: number; by: string;
}
export interface LotteryState {
  canManagePrizes: boolean;
  revision: number; prizes: string[]; winners: LotteryWinner[]; history: LotteryHistory[];
  eligibleCount: number; remainingCount: number; excludedCount: number; previewTickets: string[];
}
export type LotteryCommand =
  | { action: 'state' }
  | { action: 'reset'; confirmed: true; expectedRevision: number; requestId: string }
  | { action: 'draw'; slot: number; expectedRevision: number; requestId: string }
  | { action: 'prizes'; prizes: string[]; expectedRevision: number; requestId: string };
@Injectable({ providedIn: 'root' })
export class LotteryService {
  async request(command: LotteryCommand): Promise<LotteryState> {
    const call = httpsCallable<LotteryCommand & { eventId: string }, LotteryState>(functions, 'lottery');
    return (await call({ ...command, eventId: environment.eventId })).data;
  }
}
