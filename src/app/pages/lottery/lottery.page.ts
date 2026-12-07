import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { remainingRevealMs, beforeReveal } from '../../services/lottery-presentation';
import { LotteryService, LotteryState } from '../../services/lottery.service';

@Component({
  selector: 'app-lottery-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lottery.page.html',
  styleUrl: './lottery.page.css',
})
export class LotteryPage implements OnInit, OnDestroy {
  @Input() settingsOnly = false;
  @ViewChild('blacklistDialog') blacklistDialog?: ElementRef<HTMLDialogElement>;
  draftBlacklist = '';
  blacklistRevision = 0;
  @ViewChild('prizeDialog') prizeDialog?: ElementRef<HTMLDialogElement>;
  @ViewChild('drawStage', { static: true }) drawStage!: ElementRef<HTMLElement>;
  state: LotteryState | null = null;
  featured = 0;
  displayTicket = '––––';
  winnerCelebrating = false;
  busy = false;
  loading = true;
  refreshing = false;
  syncError = '';
  actionError = '';
  announcement = '';
  editing = false;
  draftPrizes: string[] = [];
  settingsRevision = 0;
  private destroyed = false;
  private revealedDrawId = '';
  private generation = 0;
  private pollTimer?: ReturnType<typeof setInterval>;
  private animationTimer?: ReturnType<typeof setInterval>;
  private revealTimer?: ReturnType<typeof setTimeout>;
  private resolveReveal?: () => void;

  constructor(private lottery: LotteryService) {}
  ngOnInit() {
    void this.refresh();
    this.pollTimer = setInterval(() => {
      if (!this.busy && !this.refreshing && !this.editing && !document.hidden) void this.refresh();
    }, 1000);
  }
  ngOnDestroy() {
    this.destroyed = true;
    this.generation++;
    clearInterval(this.pollTimer);
    this.stopAnimation();
    if (document.fullscreenElement === this.drawStage?.nativeElement) void document.exitFullscreen().catch(() => {});
  }
  get canDraw() { return !!this.state && !this.loading && !this.busy && !this.syncError && this.state.remainingCount > 0; }
  get nextSlot() { return this.state?.winners.length || 0; }
  get digits() { return Array.from(this.displayTicket); }
  get history() { return [...(this.state?.history || [])].reverse(); }
  get stageLabel() {
    if (this.busy) return 'Drawing ticket…';
    return this.state?.winners[this.featured] ? `Winning ticket · Prize ${this.featured + 1} of 8` : 'First draw · 1 of 8';
  }
  trackIndex(index: number) { return index; }
  private accept(state: LotteryState) {
    if (this.destroyed || (this.state && state.revision < this.state.revision)) return;
    const changed = state.revision !== this.state?.revision;
    this.state = state;
    if (changed) this.featured = state.history.at(-1)?.slot ?? 0;
    this.displayTicket = state.winners[this.featured]?.ticketNumber || '––––';
    this.syncError = '';
    if (changed) this.announcement = state.winners[this.featured]
      ? `${state.prizes[this.featured]}, winning ticket ${this.displayTicket}`
      : state.revision > 0 ? 'Draw results cleared. Ready for a new draw.' : '';
  }
  async refresh() {
    const generation = ++this.generation;
    this.refreshing = true;
    try {
      const state = await this.lottery.request({ action: 'state' });
      if (!this.destroyed && generation === this.generation) {
        if (this.settingsOnly) this.accept(state);
        else await this.present(state);
      }
    } catch (error: any) {
      if (!this.destroyed && generation === this.generation) this.syncError = error?.message || 'Unable to refresh the shared draw. Please retry.';
    } finally {
      if (!this.destroyed && generation === this.generation) { this.loading = false; this.refreshing = false; }
    }
  }
  selectPrize(slot: number) {
    if (this.busy || !this.state?.winners[slot]) return;
    this.winnerCelebrating = false;
    this.featured = slot;
    this.displayTicket = this.state.winners[slot].ticketNumber;
  }
  async draw(slot: number) {
    if (!this.canDraw || !this.state || slot < 0 || slot > this.nextSlot || slot >= 8) return;
    const revision = this.state.revision;
    const oldWinner = this.state.winners[slot];
    if (oldWinner && !confirm(`Ticket ${oldWinner.ticketNumber} did not come forward for ${this.state.prizes[slot]}? Replace this winner and exclude their ticket from all remaining draws?`)) return;
    this.generation++; // Discard a read that began before this command.
    this.refreshing = false;
    this.busy = true;
    this.winnerCelebrating = false;
    this.actionError = '';
    this.featured = slot;
    try {
      const state = await this.lottery.request({ action: 'draw', slot, expectedRevision: revision, requestId: crypto.randomUUID() });
      if (!this.destroyed) await this.present(state);
    } catch (error: any) {
      this.stopAnimation();
      if (!this.destroyed) {
        this.actionError = `${error?.message || 'The draw request failed.'} The latest saved results have been requested; review them before drawing again.`;
        await this.refresh();
        this.displayTicket = this.state?.winners[this.featured]?.ticketNumber || '––––';
      }
    } finally { if (!this.destroyed) this.busy = false; }
  }
  private async present(state: LotteryState) {
    if (this.destroyed || (this.state && state.revision < this.state.revision)) return;
    const presentation = state.presentation;
    const duration = remainingRevealMs(state);
    if (!presentation || duration === 0 || presentation.id === this.revealedDrawId) {
      const newWinner = !!presentation && !!this.state &&
        presentation.id !== this.state.presentation?.id &&
        presentation.id !== this.revealedDrawId;
      this.accept(state);
      if (newWinner) {
        this.revealedDrawId = presentation!.id;
        this.winnerCelebrating = true;
      }
      return;
    }
    this.winnerCelebrating = false;
    this.stopAnimation();
    this.busy = true;
    this.syncError = '';
    this.state = beforeReveal(state);
    this.featured = presentation.slot;
    this.displayTicket = '––––';
    this.announcement = `Drawing ${state.prizes[presentation.slot]}`;
    const pool = [...state.previewTickets, state.winners[presentation.slot].ticketNumber];
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.animationTimer = setInterval(() => {
        this.displayTicket = pool[Math.floor(Math.random() * pool.length)] || '––––';
      }, 85);
    }
    await new Promise<void>(resolve => {
      this.resolveReveal = resolve;
      this.revealTimer = setTimeout(resolve, duration);
    });
    this.stopAnimation();
    if (this.destroyed) return;
    this.revealedDrawId = presentation.id;
    this.accept(state);
    this.winnerCelebrating = true;
    this.announcement = `${state.prizes[presentation.slot]}, winning ticket ${this.displayTicket}`;
    this.busy = false;
  }
  private stopAnimation() {
    clearInterval(this.animationTimer);
    clearTimeout(this.revealTimer);
    this.resolveReveal?.();
    this.resolveReveal = undefined;
  }
  openBlacklist() {
    if (!this.state?.canManagePrizes || this.busy || this.syncError) return;
    this.draftBlacklist = (this.state.blacklistedTickets || []).join('\n');
    this.blacklistRevision = this.state.revision;
    this.editing = true;
    this.actionError = '';
    this.blacklistDialog?.nativeElement.showModal();
  }
  closeBlacklist() { this.blacklistDialog?.nativeElement.close(); this.editing = false; }
  async saveBlacklist() {
    if (!this.state?.canManagePrizes || this.busy) return;
    this.busy = true;
    this.actionError = '';
    this.generation++;
    this.refreshing = false;
    try {
      const blacklistedTickets = this.draftBlacklist.split(/[,\r\n]+/).map(t => t.trim()).filter(Boolean);
      const state = await this.lottery.request({ action: 'blacklist', blacklistedTickets, expectedRevision: this.blacklistRevision, requestId: crypto.randomUUID() });
      if (!this.destroyed) { this.accept(state); this.closeBlacklist(); }
    } catch (error: any) {
      if (!this.destroyed) {
        this.actionError = error?.message || 'Unable to save blacklisted tickets.';
        if (['functions/aborted', 'functions/permission-denied'].includes(error?.code)) { this.closeBlacklist(); await this.refresh(); }
      }
    } finally { if (!this.destroyed) this.busy = false; }
  }
  openPrizes() {
    if (!this.state?.canManagePrizes || this.busy || this.syncError) return;
    this.draftPrizes = [...this.state.prizes];
    this.settingsRevision = this.state.revision;
    this.editing = true;
    this.actionError = '';
    this.prizeDialog?.nativeElement.showModal();
  }
  async savePrizes() {
    if (!this.state?.canManagePrizes || this.busy) return;
    this.busy = true;
    this.actionError = '';
    this.generation++;
    this.refreshing = false;
    try {
      const state = await this.lottery.request({ action: 'prizes', prizes: this.draftPrizes, expectedRevision: this.settingsRevision, requestId: crypto.randomUUID() });
      if (!this.destroyed) { this.accept(state); this.closePrizes(); }
    } catch (error: any) {
      if (!this.destroyed) {
        this.actionError = error?.message || 'Unable to save prize names.';
        if (['functions/aborted', 'functions/permission-denied'].includes(error?.code)) { this.closePrizes(); await this.refresh(); }
      }
    } finally { if (!this.destroyed) this.busy = false; }
  }
  async clearResults() {
    if (!this.state?.canManagePrizes || !this.state.history.length || this.busy || this.syncError) return;
    if (!confirm('Are you sure you want to clear ALL draw results? This permanently clears all eight winners, redraw history and ticket exclusions for all lottery users. Prize names, blacklisted tickets and attendance records will be kept. This cannot be undone.')) return;
    this.busy = true;
    this.actionError = '';
    this.generation++;
    this.refreshing = false;
    try {
      const state = await this.lottery.request({ action: 'reset', confirmed: true, expectedRevision: this.settingsRevision, requestId: crypto.randomUUID() });
      if (!this.destroyed) { this.accept(state); this.closePrizes(); }
    } catch (error: any) {
      if (!this.destroyed) {
        this.actionError = `${error?.message || 'Unable to clear draw results.'} Review the refreshed results before trying again.`;
        this.closePrizes();
        await this.refresh();
      }
    } finally { if (!this.destroyed) this.busy = false; }
  }
  closePrizes() { this.prizeDialog?.nativeElement.close(); this.editing = false; }
  async fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await this.drawStage.nativeElement.requestFullscreen();
    } catch { this.actionError = 'Fullscreen is unavailable. Use your browser’s fullscreen option.'; }
  }
}
