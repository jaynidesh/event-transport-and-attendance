import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { EventService } from "../services/event.service";
import { LookupResult, EventNotice } from "../services/models";
@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<section class="hero"><div class="eyebrow">SBM EOY TRANSPORT INFORMATION</div><h1>Find your transport details</h1><p>Enter your ticket number to view your pickup and drop-off arrangements.</p></section>
<section class="panel search"><label for="employee">Ticket number</label><div class="inline"><input #ticketSearch id="employee" type="text" inputmode="numeric" enterkeyhint="search" [(ngModel)]="id" (keyup.enter)="search()" placeholder="Enter your lucky draw ticket number here" maxlength="64"/><button [disabled]="loading || !id.trim()" (click)="search()">{{loading?'Searching…':'Search transport'}}</button></div><p class="error" *ngIf="error">{{error}}</p></section>
<section *ngIf="result" class="results"><div class="panel" *ngIf="canViewLotteryTicket"><h2>{{notice.eventName || 'Your event transport'}}</h2><p *ngIf="result.ticketNumber">Ticket number: <strong>{{result.ticketNumber}}</strong></p><button *ngIf="result.ticketNumber" type="button" (click)="openLotteryTicket()">See lottery ticket</button></div>
<div class="cards"><article class="panel" *ngIf="result.transport?.pickup as leg"><div class="eyebrow">PICKUP</div><h2>Pickup information</h2><dl><dt>Pickup point</dt><dd>{{leg.point || 'To be confirmed'}}</dd><dt>Time</dt><dd>{{leg.time || 'To be confirmed'}}</dd><dt>Route</dt><dd>{{leg.route || '—'}}</dd><dt>Vehicle</dt><dd>{{leg.vehicle || '—'}}</dd><dt>Driver</dt><dd>{{leg.driverName || '—'}}</dd><dt>Driver phone</dt><dd><a *ngIf="leg.driverPhone" [href]="'tel:'+leg.driverPhone">{{leg.driverPhone}}</a></dd><dt>Coordinator</dt><dd>{{leg.coordinator || '—'}}</dd></dl></article>
<article class="panel" *ngIf="result.transport?.dropoff as leg"><div class="eyebrow">DROP-OFF</div><h2>Drop-off information</h2><dl><dt>Address</dt><dd>{{leg.region || 'To be confirmed'}}</dd><dt>Route</dt><dd>{{leg.route || '—'}}</dd><dt>Vehicle</dt><dd>{{leg.vehicle || '—'}}</dd><dt>Driver</dt><dd>{{leg.driverName || '—'}}</dd><dt>Driver phone</dt><dd><a *ngIf="leg.driverPhone" [href]="'tel:'+leg.driverPhone">{{leg.driverPhone}}</a></dd><dt>Coordinator</dt><dd>{{leg.coordinator || '—'}}</dd></dl></article></div>
</section>
<div class="panel notice" aria-live="polite">
  <h2>Event notice</h2>
  <p *ngIf="noticeLoading">Loading event notice…</p>
  <p *ngIf="noticeError" class="error">{{noticeError}} <button type="button" class="secondary" (click)="loadNotice()">Retry</button></p>
  <p *ngIf="notice.departureNotice">{{notice.departureNotice}}</p>
  <p *ngIf="notice.emergencyContactName || notice.emergencyPhone">Emergency contact: {{notice.emergencyContactName}} <a *ngIf="notice.emergencyPhone" [href]="'tel:'+notice.emergencyPhone">{{notice.emergencyPhone}}</a></p>
  <p *ngIf="!noticeLoading && !noticeError && !notice.departureNotice && !notice.emergencyContactName && !notice.emergencyPhone">No event notice is available yet.</p>
</div>
<dialog #lotteryDialog class="lottery-dialog" aria-label="Your lottery ticket" (click)="dismissTicket($event)">
  <div class="ticket-view" *ngIf="canViewLotteryTicket">
    <button type="button" class="ticket-close" aria-label="Close lottery ticket" autofocus (click)="lotteryDialog.close()">×</button>
    <div class="ticket-shadow">
      <div class="lottery-ticket">
        <div class="ticket-pattern ticket-pattern-top" aria-hidden="true"></div>
        <div class="ticket-pattern ticket-pattern-bottom" aria-hidden="true"></div>
        <div class="ticket-top">
          <div class="ticket-logo"><img src="assets/sbm.png" alt="SBM" width="110" height="47" /></div>
          <div class="ticket-ornament" aria-hidden="true">—◇◈◇—</div>
          <div class="ticket-ribbon">Lucky Draw Ticket</div>
          <h2 class="ticket-title">SBM Staff End of Year<br />Party 2026</h2>
          <div class="ticket-divider" aria-hidden="true"></div>
          <div class="ticket-number-frame"><span class="ticket-number">{{result?.ticketNumber}}</span></div>
        </div>
        <div class="ticket-bottom"><time datetime="2026-12-05">05/12/2026</time></div>
      </div>
    </div>
  </div>
</dialog>`,
  styles: [`
    .lottery-dialog { border: 0; padding: 0; background: transparent; overflow: auto; width: min(440px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px); color: #fff8df; }
    .lottery-dialog::backdrop { background: rgb(15 7 2 / 84%); backdrop-filter: blur(6px); }
    .ticket-view { position: relative; padding: 56px 8px 20px; }
    .ticket-close { position: absolute; right: 8px; top: 0; width: 44px; height: 44px; padding: 0; border: 1px solid #f5d77c; border-radius: 50%; background: #fff8df; color: #381705; font-size: 28px; line-height: 1; }
    .ticket-shadow { filter: drop-shadow(0 14px 18px #0008); }
    .lottery-ticket { position: relative; isolation: isolate; overflow: hidden; border: 2px solid #ffe399; border-radius: 24px 8px 24px 8px; background: radial-gradient(ellipse at 100% 55%, #92500955, transparent 55%), linear-gradient(135deg, #170900, #421b09 55%, #180b03); text-align: center; }
    .ticket-top { position: relative; z-index: 1; padding: 24px 18px 0; }
    .ticket-logo { display: inline-flex; padding: 6px 12px; background: #fff; border: 1px solid #f8d77e; border-radius: 4px; }
    .ticket-logo img { display: block; width: 86px; height: auto; }
    .ticket-ornament { margin: 12px auto 18px; color: #ffdb44; font: 30px/1 Georgia, serif; letter-spacing: 3px; }
    .ticket-ribbon { margin: 0 -6px 16px; padding: 12px 8px; border: 2px solid #ffd951; border-radius: 22px 8px; background: repeating-linear-gradient(135deg, transparent 0 16px, #fff3ba44 17px 18px, transparent 19px 30px), linear-gradient(110deg, #ffba08, #fff0a0 45%, #ffb509 80%, #ffe675); box-shadow: 0 0 16px #ffb70040, inset 0 0 0 3px #ffe68c; color: #291500; font: italic 900 clamp(25px, 7vw, 36px)/1.1 Georgia, serif; }
    .ticket-title { color: #fffaf0; margin: 0 0 22px; font: italic 700 clamp(23px, 6vw, 31px)/1.15 Georgia, serif; text-shadow: 0 2px 2px #0008; }
    .ticket-divider { position: relative; height: 2px; margin: 20px 12px 30px; background: linear-gradient(90deg, transparent, #ffcb22 20%, #fff9db 50%, #ffcb22 80%, transparent); }
    .ticket-divider::after { content: ''; position: absolute; width: 12px; height: 12px; top: -7px; left: calc(50% - 8px); border: 3px solid #ffdb44; background: #351606; transform: rotate(45deg); }
    .ticket-number-frame { position: relative; margin: 0 14px; padding: 24px 12px; border: 3px solid #fff9e9; border-radius: 24px 10px; background: #301206cc; box-shadow: 0 0 0 2px #a47a2d, inset 0 0 18px #e7ac1620; }
    .ticket-number { display: block; overflow-wrap: anywhere; color: #ffe18a; font: 800 clamp(32px, 10vw, 48px)/1.15 'Courier New', monospace; letter-spacing: .08em; font-variant-numeric: tabular-nums; text-shadow: 0 2px 8px #e9a50040; }
    .ticket-bottom { position: relative; z-index: 1; padding: 24px 24px 84px; color: #fff2c8; }
    .ticket-bottom time { display: inline-block; padding: 10px 24px; border-top: 1px solid #daa83d; border-bottom: 1px solid #daa83d; background: #2c1009b3; font-size: 20px; font-weight: 700; letter-spacing: .1em; }
    .ticket-pattern { position: absolute; z-index: 0; pointer-events: none; background-color: #251006; background-image: repeating-conic-gradient(from 45deg, #e5750b 0% 25%, transparent 0% 50%); background-size: 24px 24px; border-block: 5px double #f5ab22; opacity: .8; }
    .ticket-pattern-top { width: 150%; height: 48px; left: -25%; top: -6px; transform: rotate(-30deg); mask-image: linear-gradient(90deg, #000, transparent 48%, #000); }
    .ticket-pattern-bottom { width: 140%; height: 65px; left: -20%; bottom: -12px; transform: rotate(-14deg); box-shadow: 0 -8px 0 #9f2508, 0 -12px 0 #ffbb24; }
  `],
})
export class PublicPage implements OnInit {
  @ViewChild("ticketSearch") ticketSearch?: ElementRef<HTMLInputElement>;
  @ViewChild("lotteryDialog") lotteryDialog?: ElementRef<HTMLDialogElement>;
  get canViewLotteryTicket() { return !!this.result?.ticketNumber && this.result?.lotteryEligible === true; }
  openLotteryTicket() { if (this.canViewLotteryTicket) this.lotteryDialog?.nativeElement.showModal(); }
  dismissTicket(event: MouseEvent) {
    if (event.target === this.lotteryDialog?.nativeElement) {
      this.lotteryDialog.nativeElement.close();
    }
  }
  notice: EventNotice = {};
  noticeLoading = true;
  noticeError = "";
  ngOnInit() { void this.loadNotice(); }
  async loadNotice() {
    this.noticeLoading = true;
    this.noticeError = "";
    try {
      this.notice = await this.events.getEventNotice();
    } catch {
      this.noticeError = "Unable to load the event notice. Please try again.";
    } finally {
      this.noticeLoading = false;
    }
  }
  id = "";
  loading = false;
  error = "";
  result: LookupResult | null = null;
  constructor(private events: EventService) {}
  async search() {
    if (!this.id.trim()) return;
    this.ticketSearch?.nativeElement.blur();
    this.lotteryDialog?.nativeElement.close();
    this.loading = true;
    this.error = "";
    this.result = null;
    try {
      this.result = await this.events.lookup(this.id);
      if (!this.result.transport?.pickup && !this.result.transport?.dropoff) {
        this.error = "No transport assignment found for this ticket number.";
      }
    } catch (e: any) {
      this.error =
        e?.code === "functions/not-found"
          ? "No transport assignment found for this ticket number."
          : e?.message || "Unable to search. Please try again.";
    } finally {
      this.loading = false;
    }
  }
}
