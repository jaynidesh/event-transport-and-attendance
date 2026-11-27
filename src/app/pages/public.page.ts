import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { EventService } from "../services/event.service";
import { LookupResult, EventNotice } from "../services/models";
@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<section class="hero"><div class="eyebrow">SBM EOY TRANSPORT INFORMATION</div><h1>Find your transport details</h1><p>Enter your ticket number to view your pickup and drop-off arrangements.</p></section>
<section class="panel search"><label for="employee">Ticket number</label><div class="inline"><input id="employee" [(ngModel)]="id" (keyup.enter)="search()" placeholder="001 or ticket 5001" maxlength="64"/><button [disabled]="loading || !id.trim()" (click)="search()">{{loading?'Searching…':'Search transport'}}</button></div><p class="error" *ngIf="error">{{error}}</p></section>
<section *ngIf="result" class="results"><div class="panel"><div class="eyebrow">EMPLOYEE {{result.employeeId}}</div><h2>{{notice.eventName || 'Your event transport'}}</h2><p *ngIf="result.ticketNumber">Ticket number: <strong>{{result.ticketNumber}}</strong></p></div>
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
</div>`,
})
export class PublicPage implements OnInit {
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
    this.loading = true;
    this.error = "";
    this.result = null;
    try {
      this.result = await this.events.lookup(this.id);
      console.log("Lookup result:", this.result);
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
