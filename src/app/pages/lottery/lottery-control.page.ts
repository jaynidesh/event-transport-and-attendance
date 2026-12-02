import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { LotteryService, LotteryState } from '../../services/lottery.service';
import { remainingRevealMs, beforeReveal } from '../../services/lottery-presentation';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `<section class="panel controller" aria-label="Remote lucky draw controller">
    <div class="eyebrow">REMOTE CONTROL</div><h1>Lucky Draw</h1>
    <p>Keep the lottery view open on the big screen using the lottery operator login.</p>
    <p *ngIf="!state && !error" role="status">Connecting to the shared draw…</p>
    <ng-container *ngIf="state">
      <h2>{{revealing ? state.prizes[state.presentation!.slot] : state.prizes[state.winners.length] || 'All eight prizes drawn'}}</h2>
      <p role="status" aria-live="polite">{{revealing ? 'Drawing on the big screen…' : state.winners.length + ' of 8 prizes drawn · ' + state.remainingCount + ' tickets remaining'}}</p>
    </ng-container>
    <p *ngIf="error" class="error" role="alert">{{error}}</p>
    <button type="button" class="trigger" (click)="draw()" [disabled]="!canDraw">{{busy ? 'Starting draw…' : revealing ? 'Draw in progress…' : state && state.winners.length >= 8 ? 'Draw complete' : state && !state.remainingCount ? 'No eligible tickets remain' : 'Draw winner'}}</button>
    <section *ngIf="visibleWinners.length" class="winner-list" aria-label="Completed prizes">
      <h2>Prize winners</h2>
      <article *ngFor="let winner of visibleWinners; let i = index">
        <div><strong>{{state?.prizes?.[i]}}</strong><span>Ticket {{winner.ticketNumber}}</span></div>
        <button type="button" class="secondary" (click)="redraw(i)" [disabled]="!canSubmit" [attr.aria-label]="'Redraw ' + state?.prizes?.[i]">Redraw</button>
      </article>
      <p>Redraw if a winner does not come forward. Their ticket stays excluded.</p>
    </section>
    <button *ngIf="error" type="button" class="secondary" (click)="refresh()" [disabled]="busy || refreshing">Refresh results</button>
    <button type="button" class="secondary" (click)="logout()" [disabled]="busy">Sign out</button>
  </section>`,
  styles: [`.controller{max-width:520px;margin:24px auto;display:flex;flex-direction:column;gap:12px;text-align:center}.controller h1{margin:0}.controller p{margin:0}.trigger{font-size:24px;min-height:90px;white-space:normal}.controller h2{overflow-wrap:anywhere}.winner-list{border-top:1px solid var(--border);padding-top:18px}.winner-list article{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;text-align:left}.winner-list article div{min-width:0;overflow-wrap:anywhere}.winner-list span{display:block}.winner-list p{font-size:13px}`],
})
export class LotteryControlPage implements OnInit, OnDestroy {
  state: LotteryState | null = null;
  busy = false;
  refreshing = false;
  error = '';
  private destroyed = false;
  private generation = 0;
  private pollTimer?: ReturnType<typeof setInterval>;
  constructor(private lottery: LotteryService, private router: Router) {}
  ngOnInit() {
    void this.refresh();
    this.pollTimer = setInterval(() => {
      if (!this.busy && !this.refreshing && !document.hidden) void this.refresh();
    }, 1000);
  }
  ngOnDestroy() { this.destroyed = true; this.generation++; clearInterval(this.pollTimer); }
  get revealing() { return remainingRevealMs(this.state) > 0; }
  get canSubmit() { return !!this.state && !this.busy && !this.error && !this.revealing && this.state.remainingCount > 0; }
  get canDraw() { return this.canSubmit && this.state!.winners.length < 8; }
  get visibleWinners() { return this.state ? (this.revealing ? beforeReveal(this.state).winners : this.state.winners) : []; }
  async refresh() {
    const generation = ++this.generation;
    this.refreshing = true;
    try {
      const state = await this.lottery.request({ action: 'state' });
      if (!this.destroyed && generation === this.generation) { this.state = state; this.error = ''; }
    } catch (error: any) {
      if (!this.destroyed && generation === this.generation) this.error = error?.message || 'Unable to connect to the shared draw.';
    } finally { if (!this.destroyed && generation === this.generation) this.refreshing = false; }
  }
  async draw() {
    if (!this.canDraw || !this.state) return;
    await this.submitDraw(this.state.winners.length, this.state.revision);
  }
  async redraw(slot: number) {
    if (!this.canSubmit || !this.state || !Number.isInteger(slot) || slot < 0 || !this.state.winners[slot]) return;
    const winner = this.state.winners[slot], expectedRevision = this.state.revision;
    if (!confirm(`Ticket ${winner.ticketNumber} did not come forward for ${this.state.prizes[slot]}? Replace this winner and exclude their ticket from all remaining draws?`)) return;
    await this.submitDraw(slot, expectedRevision);
  }
  private async submitDraw(slot: number, expectedRevision: number) {
    this.busy = true;
    this.generation++;
    this.refreshing = false;
    try {
      const state = await this.lottery.request({ action: 'draw', slot, expectedRevision, requestId: crypto.randomUUID() });
      if (!this.destroyed) { this.state = state; this.error = ''; }
    } catch (error: any) {
      if (!this.destroyed) {
        await this.refresh();
        this.error = `${error?.message || 'Unable to start the draw.'} Review the saved results before trying again.`;
      }
    } finally { if (!this.destroyed) this.busy = false; }
  }
  async logout() {
    if (this.busy) return;
    this.busy = true;
    try { await signOut(auth); await this.router.navigateByUrl('/staff/login'); }
    catch { if (!this.destroyed) this.error = 'Unable to sign out. Please try again.'; }
    finally { if (!this.destroyed) this.busy = false; }
  }
}
