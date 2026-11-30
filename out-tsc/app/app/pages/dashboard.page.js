import { PullRefresh } from './dashboard/pull-refresh';
import { attendeeCsv } from '../services/attendee-csv';
import { get, ref } from 'firebase/database';
import { database } from '../services/firebase';
import { environment } from '../../environments/environment';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import * as i0 from "@angular/core";
import * as i1 from "../services/event.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/common";
import * as i4 from "@angular/forms";
function DashboardPage_span_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 23);
    i0.ɵɵtext(1, "\u2193");
    i0.ɵɵelementEnd();
} }
function DashboardPage_span_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "span", 24);
} }
function DashboardPage_h1_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h1");
    i0.ɵɵtext(1, "Event dashboard");
    i0.ɵɵelementEnd();
} }
function DashboardPage_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Attendance updates appear automatically across staff devices.");
    i0.ɵɵelementEnd();
} }
function DashboardPage_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 25);
    i0.ɵɵlistener("click", function DashboardPage_button_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.settingsOpen = !ctx_r1.settingsOpen); });
    i0.ɵɵtext(1, "Settings");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-expanded", ctx_r1.settingsOpen);
} }
function DashboardPage_section_16_button_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 30);
    i0.ɵɵtext(1, "Import employees");
    i0.ɵɵelementEnd();
} }
function DashboardPage_section_16_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 26);
    i0.ɵɵlistener("keydown.escape", function DashboardPage_section_16_Template_section_keydown_escape_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.settingsOpen = false); });
    i0.ɵɵelementStart(1, "h2");
    i0.ɵɵtext(2, "Settings");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Manage attendance data and refresh the dashboard.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 27)(6, "button", 28);
    i0.ɵɵlistener("click", function DashboardPage_section_16_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.refresh()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 28);
    i0.ɵɵlistener("click", function DashboardPage_section_16_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.exportCsv()); });
    i0.ɵɵtext(9, "Export CSV");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, DashboardPage_section_16_button_10_Template, 2, 0, "button", 29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Export includes all eligible attendees. Import is available to administrators.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", ctx_r1.loading || ctx_r1.refreshing);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.refreshing ? "Refreshing\u2026" : "Refresh attendees");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.loading || ctx_r1.refreshing || !ctx_r1.eligible.length);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.isAdmin);
} }
function DashboardPage_span_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Refreshing attendees\u2026");
    i0.ɵɵelementEnd();
} }
function DashboardPage_span_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Release to refresh");
    i0.ɵɵelementEnd();
} }
function DashboardPage_span_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 31)(1, "span", 32);
    i0.ɵɵtext(2, "\u2713");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.refreshMessage);
} }
function DashboardPage_div_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 33)(1, "div", 34)(2, "span");
    i0.ɵɵtext(3, "Eligible attendees");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 34)(7, "span");
    i0.ɵɵtext(8, "Present");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 34)(12, "span");
    i0.ɵɵtext(13, "Absent");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 34)(17, "span");
    i0.ɵɵtext(18, "Pending");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "strong");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.eligible.length);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.count("present"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.count("absent"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.count("pending"));
} }
function DashboardPage_p_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 35);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error);
} }
function DashboardPage_p_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 36);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message);
} }
function DashboardPage_p_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Loading attendees\u2026");
    i0.ɵɵelementEnd();
} }
function DashboardPage_button_36_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 37);
    i0.ɵɵlistener("click", function DashboardPage_button_36_Template_button_click_0_listener() { const status_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.activeAttendanceStatus = status_r5); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const status_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("selected", ctx_r1.activeAttendanceStatus === status_r5);
    i0.ɵɵattribute("aria-pressed", ctx_r1.activeAttendanceStatus === status_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(status_r5);
} }
function DashboardPage_section_37_tr_18_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr", 43)(1, "td", 44)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td", 45);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td", 46)(7, "span", 47);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "td", 48);
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td", 49)(13, "div", 50)(14, "button", 51);
    i0.ɵɵlistener("click", function DashboardPage_section_37_tr_18_Template_button_click_14_listener() { const person_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.update(person_r7, "present")); });
    i0.ɵɵtext(15, "Present");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 52);
    i0.ɵɵlistener("click", function DashboardPage_section_37_tr_18_Template_button_click_16_listener() { const person_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.update(person_r7, "absent")); });
    i0.ɵɵtext(17, "Absent");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "button", 53);
    i0.ɵɵlistener("click", function DashboardPage_section_37_tr_18_Template_button_click_18_listener() { const person_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.update(person_r7, "pending")); });
    i0.ɵɵtext(19, "Reset");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const person_r7 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(person_r7.employeeId);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(person_r7.ticketNumber || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngClass", person_r7.attendance == null ? null : person_r7.attendance.status);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate((person_r7.attendance == null ? null : person_r7.attendance.status) || "pending");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((person_r7.attendance == null ? null : person_r7.attendance.checkedInAt) ? i0.ɵɵpipeBind2(11, 9, person_r7.attendance.checkedInAt, "medium") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵattribute("aria-label", "Attendance actions for " + person_r7.employeeId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busyId === person_r7.employeeId || (person_r7.attendance == null ? null : person_r7.attendance.status) === "present");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busyId === person_r7.employeeId || (person_r7.attendance == null ? null : person_r7.attendance.status) === "absent");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busyId === person_r7.employeeId || (person_r7.attendance == null ? null : person_r7.attendance.status) === "pending");
} }
function DashboardPage_section_37_tr_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 54);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const group_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("No matching ", group_r8.status, " attendees.");
} }
function DashboardPage_section_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 38)(1, "h3", 39);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 40)(4, "table", 41)(5, "thead")(6, "tr")(7, "th");
    i0.ɵɵtext(8, "Ticket Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th");
    i0.ɵɵtext(10, "Ticket");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "th");
    i0.ɵɵtext(12, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th");
    i0.ɵɵtext(14, "Last updated");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "th");
    i0.ɵɵtext(16, "Actions");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(17, "tbody");
    i0.ɵɵtemplate(18, DashboardPage_section_37_tr_18_Template, 20, 12, "tr", 42)(19, DashboardPage_section_37_tr_19_Template, 3, 1, "tr", 6);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const group_r8 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-labelledby", "attendance-" + group_r8.status);
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", "attendance-" + group_r8.status);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(group_r8.label);
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", group_r8.label + " attendees");
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("ngForOf", group_r8.attendees)("ngForTrackBy", ctx_r1.trackAttendee);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !group_r8.attendees.length && !ctx_r1.loading);
} }
export class DashboardPage {
    constructor(events, router, host) {
        this.events = events;
        this.router = router;
        this.host = host;
        this.activeAttendanceStatus = 'pending';
        this.attendanceStatuses = ['pending', 'present', 'absent'];
        this.settingsOpen = false;
        this.refreshing = false;
        this.refreshMessage = '';
        this.pull = new PullRefresh();
        this.destroyed = false;
        this.revision = 0;
        this.previousOverscroll = '';
        this.canSeeHeading = false;
        this.canSeeStats = false;
        this.canSeeSettings = false;
        this.isAdmin = false;
        this.attendees = [];
        this.query = '';
        this.error = '';
        this.message = '';
        this.loading = true;
        this.busyId = '';
        this.touchStart = (event) => {
            const touch = event.touches[0];
            const interactive = event.target instanceof Element && !!event.target.closest('button,a,input,select,textarea,summary,.table-scroll');
            if (!touch)
                return;
            this.pull.start(touch.clientX, touch.clientY, event.touches.length === 1 && window.scrollY <= 0 && !interactive && !this.loading && !this.refreshing && !this.busyId);
        };
        this.touchMove = (event) => {
            if (event.touches.length !== 1 || window.scrollY > 0) {
                this.pull.cancel();
                return;
            }
            const touch = event.touches[0];
            if (this.pull.move(touch.clientX, touch.clientY) && event.cancelable)
                event.preventDefault();
        };
        this.touchEnd = () => { if (this.pull.release())
            void this.refresh(); };
        this.touchCancel = () => { this.pull.cancel(); };
    }
    ngOnInit() { this.setupPullRefresh(); const uid = auth.currentUser?.uid; if (uid) {
        void get(ref(database, `events/${environment.eventId}/staff/${uid}`)).then(snapshot => { const staff = snapshot.val(); this.canSeeHeading = staff?.active === true && staff?.role !== 'checkin'; this.canSeeStats = staff?.active === true && ['admin', 'staff', 'moderator'].includes(staff?.role); this.isAdmin = staff?.active === true && staff?.role === 'admin'; this.canSeeSettings = staff?.active === true && (staff?.role === 'admin' || staff?.role === 'staff'); }).catch(() => { this.canSeeHeading = false; this.isAdmin = false; this.canSeeSettings = false; this.canSeeStats = false; });
    } this.unsubscribe = this.events.subscribeAttendees(rows => { this.revision++; this.attendees = rows; this.loading = false; }, error => { this.error = error; this.loading = false; }); }
    ngOnDestroy() {
        this.destroyed = true;
        if (this.refreshMessageTimer)
            clearTimeout(this.refreshMessageTimer);
        this.unsubscribe?.();
        const el = this.host.nativeElement;
        el.removeEventListener('touchstart', this.touchStart);
        el.removeEventListener('touchmove', this.touchMove);
        el.removeEventListener('touchend', this.touchEnd);
        el.removeEventListener('touchcancel', this.touchCancel);
        document.documentElement.style.overscrollBehaviorY = this.previousOverscroll;
    }
    setupPullRefresh() {
        const el = this.host.nativeElement;
        this.previousOverscroll = document.documentElement.style.overscrollBehaviorY;
        document.documentElement.style.overscrollBehaviorY = 'none';
        el.addEventListener('touchstart', this.touchStart, { passive: true });
        el.addEventListener('touchmove', this.touchMove, { passive: false });
        el.addEventListener('touchend', this.touchEnd, { passive: true });
        el.addEventListener('touchcancel', this.touchCancel, { passive: true });
    }
    async refresh() {
        if (this.loading || this.refreshing)
            return;
        if (this.refreshMessageTimer)
            clearTimeout(this.refreshMessageTimer);
        this.refreshing = true;
        this.refreshMessage = '';
        this.error = '';
        const revision = this.revision;
        let timer;
        try {
            const rows = await Promise.race([
                this.events.refreshAttendees(),
                new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Refresh timed out. Check your connection and try again.')), 15000); })
            ]);
            if (this.destroyed)
                return;
            if (this.revision === revision)
                this.attendees = rows;
            this.refreshMessage = 'Attendance list refreshed.';
            this.refreshMessageTimer = setTimeout(() => { this.refreshMessage = ''; this.refreshMessageTimer = undefined; }, 5000);
        }
        catch (error) {
            if (!this.destroyed)
                this.error = error instanceof Error ? error.message : 'Unable to refresh attendees.';
        }
        finally {
            if (timer)
                clearTimeout(timer);
            if (!this.destroyed)
                this.refreshing = false;
        }
    }
    get eligible() { return this.attendees.filter(a => a.registrationStatus === 'attending'); }
    count(status) { return this.eligible.filter(a => (a.attendance?.status || 'pending') === status).length; }
    get attendanceGroups() {
        const q = this.query.trim().toLowerCase();
        const matches = this.eligible.filter(a => !q || a.employeeId.toLowerCase().includes(q) || (a.ticketNumber || '').toLowerCase().includes(q));
        return [this.activeAttendanceStatus].map(status => ({
            status, label: status.charAt(0).toUpperCase() + status.slice(1),
            attendees: matches.filter(a => (a.attendance?.status || 'pending') === status)
        }));
    }
    trackAttendanceGroup(_index, group) { return group.status; }
    trackAttendee(_index, attendee) { return attendee.employeeId; }
    async update(a, status) { if (a.attendance?.status === status)
        return; if (a.attendance?.status === 'present' && status !== 'present' && !confirm(`Change ${a.employeeId} from present to ${status}?`))
        return; this.busyId = a.employeeId; this.error = ''; this.message = ''; try {
        const result = await this.events.changeAttendance(a.employeeId, status);
        this.message = result === 'updated' ? `${a.employeeId} marked ${status}.` : `${a.employeeId} already has that status.`;
    }
    catch (e) {
        this.error = e?.message || 'Update failed';
    }
    finally {
        this.busyId = '';
    } }
    exportCsv() {
        if (!this.canSeeSettings || this.loading || !this.eligible.length)
            return;
        this.error = '';
        try {
            const blob = new Blob([attendeeCsv(this.attendees)], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${environment.eventId}-attendees-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(link);
            try {
                link.click();
            }
            finally {
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 60000);
            }
        }
        catch {
            this.error = 'Unable to export attendees. Please try again.';
        }
    }
    async logout() { await signOut(auth); await this.router.navigateByUrl('/staff/login'); }
    static { this.ɵfac = function DashboardPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DashboardPage)(i0.ɵɵdirectiveInject(i1.EventService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i0.ElementRef)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DashboardPage, selectors: [["ng-component"]], decls: 38, vars: 27, consts: [[1, "pull-refresher"], [1, "pull-refresher-content"], ["class", "pull-arrow", "aria-hidden", "true", 4, "ngIf"], ["class", "refresh-spinner", "aria-hidden", "true", 4, "ngIf"], [1, "dashboard-heading"], [1, "eyebrow"], [4, "ngIf"], [1, "dashboard-tools"], ["type", "button", "class", "secondary", "aria-controls", "dashboard-settings", 3, "click", 4, "ngIf"], [1, "secondary", 3, "click"], ["id", "dashboard-settings", "class", "panel settings-panel", "aria-label", "Dashboard settings", 3, "keydown.escape", 4, "ngIf"], ["role", "status", "aria-live", "polite", "aria-atomic", "true", 1, "refresh-status"], ["class", "refresh-success", 4, "ngIf"], ["class", "stats", 4, "ngIf"], [1, "panel", "attendance-panel"], [1, "inline", "heading"], [1, "live"], ["placeholder", "Search ticket number", "aria-label", "Search attendees", 3, "ngModelChange", "ngModel"], ["class", "error", 4, "ngIf"], ["class", "success", 4, "ngIf"], ["role", "group", "aria-label", "Attendance lists", 1, "attendance-tabs"], ["type", "button", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "attendance-group", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["aria-hidden", "true", 1, "pull-arrow"], ["aria-hidden", "true", 1, "refresh-spinner"], ["type", "button", "aria-controls", "dashboard-settings", 1, "secondary", 3, "click"], ["id", "dashboard-settings", "aria-label", "Dashboard settings", 1, "panel", "settings-panel", 3, "keydown.escape"], [1, "settings-actions"], ["type", "button", 1, "secondary", 3, "click", "disabled"], ["type", "button", "class", "secondary", "routerLink", "/staff/import", 4, "ngIf"], ["type", "button", "routerLink", "/staff/import", 1, "secondary"], [1, "refresh-success"], ["aria-hidden", "true", 1, "refresh-success-icon"], [1, "stats"], [1, "panel"], [1, "error"], [1, "success"], ["type", "button", 3, "click"], [1, "attendance-group"], [3, "id"], [1, "table-scroll"], ["role", "table"], ["class", "attendee-row", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "attendee-row"], ["data-label", "Ticket Number"], ["data-label", "Ticket"], ["data-label", "Status"], [1, "pill", 3, "ngClass"], ["data-label", "Last updated"], [1, "action-cell"], ["role", "group", 1, "actions"], [3, "click", "disabled"], [1, "secondary", 3, "click", "disabled"], [1, "text-button", 3, "click", "disabled"], ["colspan", "5"]], template: function DashboardPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1);
            i0.ɵɵtemplate(2, DashboardPage_span_2_Template, 2, 0, "span", 2)(3, DashboardPage_span_3_Template, 1, 0, "span", 3);
            i0.ɵɵelementStart(4, "span");
            i0.ɵɵtext(5);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(6, "section", 4)(7, "div")(8, "div", 5);
            i0.ɵɵtext(9, "LIVE ATTENDANCE");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(10, DashboardPage_h1_10_Template, 2, 0, "h1", 6)(11, DashboardPage_p_11_Template, 2, 0, "p", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 7);
            i0.ɵɵtemplate(13, DashboardPage_button_13_Template, 2, 1, "button", 8);
            i0.ɵɵelementStart(14, "button", 9);
            i0.ɵɵlistener("click", function DashboardPage_Template_button_click_14_listener() { return ctx.logout(); });
            i0.ɵɵtext(15, "Sign out");
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(16, DashboardPage_section_16_Template, 13, 4, "section", 10);
            i0.ɵɵelementStart(17, "div", 11);
            i0.ɵɵtemplate(18, DashboardPage_span_18_Template, 2, 0, "span", 6)(19, DashboardPage_span_19_Template, 2, 0, "span", 6)(20, DashboardPage_span_20_Template, 5, 1, "span", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(21, DashboardPage_div_21_Template, 21, 4, "div", 13);
            i0.ɵɵelementStart(22, "div", 14)(23, "div", 15)(24, "div")(25, "h2");
            i0.ɵɵtext(26, "Attendance check-in");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "p");
            i0.ɵɵtext(28, "Search by ticket number");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "span", 16);
            i0.ɵɵtext(30, "\u25CF Live");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "input", 17);
            i0.ɵɵtwoWayListener("ngModelChange", function DashboardPage_Template_input_ngModelChange_31_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.query, $event) || (ctx.query = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(32, DashboardPage_p_32_Template, 2, 1, "p", 18)(33, DashboardPage_p_33_Template, 2, 1, "p", 19)(34, DashboardPage_p_34_Template, 2, 0, "p", 6);
            i0.ɵɵelementStart(35, "div", 20);
            i0.ɵɵtemplate(36, DashboardPage_button_36_Template, 2, 4, "button", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(37, DashboardPage_section_37_Template, 20, 7, "section", 22);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵstyleProp("height", ctx.refreshing ? 64 : ctx.pull.offset, "px");
            i0.ɵɵclassProp("dragging", ctx.pull.distance > 0 && !ctx.refreshing)("ready", ctx.pull.ready);
            i0.ɵɵattribute("aria-hidden", !ctx.refreshing && !ctx.pull.distance);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.refreshing);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.refreshing);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.refreshing ? "Refreshing\u2026" : ctx.pull.ready ? "Release to refresh" : "Pull to refresh");
            i0.ɵɵadvance();
            i0.ɵɵclassProp("compact-heading", !ctx.canSeeHeading);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.canSeeHeading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.canSeeHeading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.canSeeSettings);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.canSeeSettings && ctx.settingsOpen);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.refreshing);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.refreshing && ctx.pull.ready);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.refreshing && !ctx.pull.distance && ctx.refreshMessage);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.canSeeStats);
            i0.ɵɵadvance(10);
            i0.ɵɵtwoWayProperty("ngModel", ctx.query);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.message);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.attendanceStatuses);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.attendanceGroups)("ngForTrackBy", ctx.trackAttendanceGroup);
        } }, dependencies: [CommonModule, i3.NgClass, i3.NgForOf, i3.NgIf, i3.DatePipe, FormsModule, i4.DefaultValueAccessor, i4.NgControlStatus, i4.NgModel, RouterLink], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n\nbutton[_ngcontent-%COMP%] {\n  min-height: 44px;\n}\n\nbutton[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--accent);\n  outline-offset: 3px;\n}\n\n.stats[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.stats[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%], \n.dashboard-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n@media (max-width: 750px) {\n  .dashboard-heading[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 12px;\n  }\n\n  .dashboard-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    flex: 1 1 240px;\n  }\n\n  .stats[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n\n  .stats[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n\n  .heading[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: flex-start;\n  }\n\n  .live[_ngcontent-%COMP%] {\n    white-space: nowrap;\n  }\n\n  input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n\n  .table-scroll[_ngcontent-%COMP%] {\n    overflow: visible;\n  }\n\n  table[_ngcontent-%COMP%], \n   tbody[_ngcontent-%COMP%] {\n    display: block;\n  }\n\n  thead[_ngcontent-%COMP%] {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    overflow: hidden;\n    clip-path: inset(50%);\n    white-space: nowrap;\n  }\n\n  tr[_ngcontent-%COMP%] {\n    display: block;\n  }\n\n  .attendee-row[_ngcontent-%COMP%] {\n    border: 1px solid var(--border);\n    border-radius: 12px;\n    padding: 12px;\n    margin-bottom: 12px;\n  }\n\n  td[_ngcontent-%COMP%] {\n    display: block;\n    padding: 8px 0;\n    border: 0;\n    overflow-wrap: anywhere;\n  }\n\n  td[data-label][_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);\n    align-items: start;\n    gap: 12px;\n  }\n\n  td[data-label][_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    color: var(--muted);\n    font-size: 13px;\n    font-weight: 600;\n  }\n\n  .pill[_ngcontent-%COMP%] {\n    justify-self: start;\n  }\n\n  .action-cell[_ngcontent-%COMP%] {\n    border-top: 1px solid var(--border);\n    margin-top: 8px;\n    padding-top: 12px;\n    padding-bottom: 0;\n  }\n\n  .actions[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 8px;\n  }\n\n  .actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    font-size: 14px;\n    padding: 10px 8px;\n  }\n\n  .actions[_ngcontent-%COMP%]   .text-button[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n  }\n}\n\n.dashboard-tools[_ngcontent-%COMP%] { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n\n.settings-panel[_ngcontent-%COMP%] { margin-bottom: 18px; border-top: 3px solid var(--gold); }\n.settings-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 12px; }\n.refresh-status[_ngcontent-%COMP%] { color: var(--forest); font-size: 14px; margin-bottom: 8px; }\n.pull-refresher[_ngcontent-%COMP%] { overflow: hidden; transition: height 220ms ease-out; color: var(--forest); }\n.pull-refresher.dragging[_ngcontent-%COMP%] { transition: none; }\n.pull-refresher-content[_ngcontent-%COMP%] { height: 64px; display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 14px; }\n.pull-arrow[_ngcontent-%COMP%] { display: inline-block; font-size: 28px; line-height: 1; transition: transform 180ms ease; }\n.pull-refresher.ready[_ngcontent-%COMP%]   .pull-arrow[_ngcontent-%COMP%] { transform: rotate(180deg); }\n.refresh-spinner[_ngcontent-%COMP%] { width: 22px; height: 22px; border: 3px solid var(--border); border-top-color: var(--forest); border-radius: 50%; animation: _ngcontent-%COMP%_refresh-spin 750ms linear infinite; }\n@keyframes _ngcontent-%COMP%_refresh-spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) {\n  .pull-refresher[_ngcontent-%COMP%], .pull-arrow[_ngcontent-%COMP%] { transition: none; }\n  .refresh-spinner[_ngcontent-%COMP%] { animation: none; }\n}\n@media(max-width:750px) { .settings-actions[_ngcontent-%COMP%] { flex-direction: column; } .settings-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; } }\n\n.refresh-success[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 100%;\n  padding: 8px 12px;\n  border: 1px solid #cce0d2;\n  border-radius: 12px;\n  background: #edf6ef;\n  color: var(--forest);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n.refresh-success-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: var(--forest);\n  color: #fff;\n  font-size: 12px;\n}\n\n.dashboard-heading.compact-heading[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dashboard-heading.compact-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n\n.attendance-group[_ngcontent-%COMP%] { margin-top: 24px; }\n.attendance-group[_ngcontent-%COMP%]    + .attendance-group[_ngcontent-%COMP%] { padding-top: 20px; border-top: 1px solid var(--border); }\n.attendance-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin: 0; color: var(--forest); font-size: 17px; }\n.attendance-group[_ngcontent-%COMP%]   .table-scroll[_ngcontent-%COMP%] { margin-top: 10px; }\n\n.attendance-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 3px;\n  padding: 3px;\n  margin-top: 18px;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  background: var(--sand);\n}\n.attendance-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-width: 0;\n  min-height: 26px;\n  padding: 3px 6px;\n  font-size: 12px;\n  line-height: 18px;\n  background: transparent;\n  color: var(--forest);\n  text-transform: capitalize;\n}\n.attendance-tabs[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%] {\n  background: var(--forest);\n  color: #fff;\n  box-shadow: 0 2px 5px rgba(23, 62, 50, .15);\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DashboardPage, [{
        type: Component,
        args: [{ standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: "<div class=\"pull-refresher\" [class.dragging]=\"pull.distance > 0 && !refreshing\" [class.ready]=\"pull.ready\" [style.height.px]=\"refreshing ? 64 : pull.offset\" [attr.aria-hidden]=\"!refreshing && !pull.distance\">\n  <div class=\"pull-refresher-content\">\n    <span *ngIf=\"!refreshing\" class=\"pull-arrow\" aria-hidden=\"true\">\u2193</span>\n    <span *ngIf=\"refreshing\" class=\"refresh-spinner\" aria-hidden=\"true\"></span>\n    <span>{{refreshing ? 'Refreshing\u2026' : pull.ready ? 'Release to refresh' : 'Pull to refresh'}}</span>\n  </div>\n</div>\n<section class=\"dashboard-heading\" [class.compact-heading]=\"!canSeeHeading\"><div><div class=\"eyebrow\">LIVE ATTENDANCE</div><h1 *ngIf=\"canSeeHeading\">Event dashboard</h1><p *ngIf=\"canSeeHeading\">Attendance updates appear automatically across staff devices.</p></div><div class=\"dashboard-tools\">\n<button type=\"button\" class=\"secondary\" *ngIf=\"canSeeSettings\" [attr.aria-expanded]=\"settingsOpen\" aria-controls=\"dashboard-settings\" (click)=\"settingsOpen = !settingsOpen\">Settings</button>\n<button class=\"secondary\" (click)=\"logout()\">Sign out</button>\n</div></section>\n<section id=\"dashboard-settings\" class=\"panel settings-panel\" *ngIf=\"canSeeSettings && settingsOpen\" aria-label=\"Dashboard settings\" (keydown.escape)=\"settingsOpen = false\">\n  <h2>Settings</h2><p>Manage attendance data and refresh the dashboard.</p>\n  <div class=\"settings-actions\">\n    <button type=\"button\" class=\"secondary\" [disabled]=\"loading || refreshing\" (click)=\"refresh()\">{{refreshing ? 'Refreshing\u2026' : 'Refresh attendees'}}</button>\n    <button type=\"button\" class=\"secondary\" [disabled]=\"loading || refreshing || !eligible.length\" (click)=\"exportCsv()\">Export CSV</button>\n    <button type=\"button\" class=\"secondary\" *ngIf=\"isAdmin\" routerLink=\"/staff/import\">Import employees</button>\n  </div>\n  <p>Export includes all eligible attendees. Import is available to administrators.</p>\n</section>\n<div class=\"refresh-status\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\">\n  <span *ngIf=\"refreshing\">Refreshing attendees\u2026</span>\n  <span *ngIf=\"!refreshing && pull.ready\">Release to refresh</span>\n  <span class=\"refresh-success\" *ngIf=\"!refreshing && !pull.distance && refreshMessage\"><span class=\"refresh-success-icon\" aria-hidden=\"true\">\u2713</span><span>{{refreshMessage}}</span></span>\n</div>\n<div class=\"stats\" *ngIf=\"canSeeStats\"><div class=\"panel\"><span>Eligible attendees</span><strong>{{eligible.length}}</strong></div><div class=\"panel\"><span>Present</span><strong>{{count('present')}}</strong></div><div class=\"panel\"><span>Absent</span><strong>{{count('absent')}}</strong></div><div class=\"panel\"><span>Pending</span><strong>{{count('pending')}}</strong></div></div>\n<div class=\"panel attendance-panel\"><div class=\"inline heading\"><div><h2>Attendance check-in</h2><p>Search by ticket number</p></div><span class=\"live\">\u25CF Live</span></div><input [(ngModel)]=\"query\" placeholder=\"Search ticket number\" aria-label=\"Search attendees\"/><p class=\"error\" *ngIf=\"error\">{{error}}</p><p class=\"success\" *ngIf=\"message\">{{message}}</p><p *ngIf=\"loading\">Loading attendees\u2026</p>\n<div class=\"attendance-tabs\" role=\"group\" aria-label=\"Attendance lists\">\n  <button type=\"button\" *ngFor=\"let status of attendanceStatuses\" [class.selected]=\"activeAttendanceStatus===status\" [attr.aria-pressed]=\"activeAttendanceStatus===status\" (click)=\"activeAttendanceStatus=status\">{{status}}</button>\n</div>\n<section class=\"attendance-group\" *ngFor=\"let group of attendanceGroups; trackBy: trackAttendanceGroup\" [attr.aria-labelledby]=\"'attendance-'+group.status\">\n<h3 [id]=\"'attendance-'+group.status\">{{group.label}}</h3>\n<div class=\"table-scroll\"><table role=\"table\" [attr.aria-label]=\"group.label+' attendees'\"><thead><tr><th>Ticket Number</th><th>Ticket</th><th>Status</th><th>Last updated</th><th>Actions</th></tr></thead><tbody><tr class=\"attendee-row\" *ngFor=\"let person of group.attendees; trackBy: trackAttendee\"><td data-label=\"Ticket Number\"><strong>{{person.employeeId}}</strong></td><td data-label=\"Ticket\">{{person.ticketNumber || '\u2014'}}</td><td data-label=\"Status\"><span class=\"pill\" [ngClass]=\"person.attendance?.status\">{{person.attendance?.status || 'pending'}}</span></td><td data-label=\"Last updated\">{{person.attendance?.checkedInAt ? (person.attendance.checkedInAt | date:'medium') : '\u2014'}}</td><td class=\"action-cell\"><div class=\"actions\" role=\"group\" [attr.aria-label]=\"'Attendance actions for ' + person.employeeId\"><button [disabled]=\"busyId===person.employeeId || person.attendance?.status==='present'\" (click)=\"update(person,'present')\">Present</button><button class=\"secondary\" [disabled]=\"busyId===person.employeeId || person.attendance?.status==='absent'\" (click)=\"update(person,'absent')\">Absent</button><button class=\"text-button\" [disabled]=\"busyId===person.employeeId || person.attendance?.status==='pending'\" (click)=\"update(person,'pending')\">Reset</button></div></td></tr><tr *ngIf=\"!group.attendees.length && !loading\"><td colspan=\"5\">No matching {{group.status}} attendees.</td></tr></tbody></table></div></section></div>\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\n\nbutton {\n  min-height: 44px;\n}\n\nbutton:focus-visible {\n  outline: 3px solid var(--accent);\n  outline-offset: 3px;\n}\n\n.stats {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.stats .panel,\n.dashboard-heading > div {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n@media (max-width: 750px) {\n  .dashboard-heading {\n    flex-wrap: wrap;\n    gap: 12px;\n  }\n\n  .dashboard-heading > div {\n    flex: 1 1 240px;\n  }\n\n  .stats {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n\n  .stats .panel {\n    padding: 14px;\n  }\n\n  .heading {\n    flex-direction: row;\n    align-items: flex-start;\n  }\n\n  .live {\n    white-space: nowrap;\n  }\n\n  input {\n    font-size: 16px;\n  }\n\n  .table-scroll {\n    overflow: visible;\n  }\n\n  table,\n  tbody {\n    display: block;\n  }\n\n  thead {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    overflow: hidden;\n    clip-path: inset(50%);\n    white-space: nowrap;\n  }\n\n  tr {\n    display: block;\n  }\n\n  .attendee-row {\n    border: 1px solid var(--border);\n    border-radius: 12px;\n    padding: 12px;\n    margin-bottom: 12px;\n  }\n\n  td {\n    display: block;\n    padding: 8px 0;\n    border: 0;\n    overflow-wrap: anywhere;\n  }\n\n  td[data-label] {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);\n    align-items: start;\n    gap: 12px;\n  }\n\n  td[data-label]::before {\n    content: attr(data-label);\n    color: var(--muted);\n    font-size: 13px;\n    font-weight: 600;\n  }\n\n  .pill {\n    justify-self: start;\n  }\n\n  .action-cell {\n    border-top: 1px solid var(--border);\n    margin-top: 8px;\n    padding-top: 12px;\n    padding-bottom: 0;\n  }\n\n  .actions {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 8px;\n  }\n\n  .actions button {\n    font-size: 14px;\n    padding: 10px 8px;\n  }\n\n  .actions .text-button {\n    grid-column: 1 / -1;\n  }\n}\n\n.dashboard-tools { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }\n\n.settings-panel { margin-bottom: 18px; border-top: 3px solid var(--gold); }\n.settings-actions { display: flex; flex-wrap: wrap; gap: 12px; }\n.refresh-status { color: var(--forest); font-size: 14px; margin-bottom: 8px; }\n.pull-refresher { overflow: hidden; transition: height 220ms ease-out; color: var(--forest); }\n.pull-refresher.dragging { transition: none; }\n.pull-refresher-content { height: 64px; display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 14px; }\n.pull-arrow { display: inline-block; font-size: 28px; line-height: 1; transition: transform 180ms ease; }\n.pull-refresher.ready .pull-arrow { transform: rotate(180deg); }\n.refresh-spinner { width: 22px; height: 22px; border: 3px solid var(--border); border-top-color: var(--forest); border-radius: 50%; animation: refresh-spin 750ms linear infinite; }\n@keyframes refresh-spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) {\n  .pull-refresher, .pull-arrow { transition: none; }\n  .refresh-spinner { animation: none; }\n}\n@media(max-width:750px) { .settings-actions { flex-direction: column; } .settings-actions button { width: 100%; } }\n\n.refresh-success {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 100%;\n  padding: 8px 12px;\n  border: 1px solid #cce0d2;\n  border-radius: 12px;\n  background: #edf6ef;\n  color: var(--forest);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n.refresh-success-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: var(--forest);\n  color: #fff;\n  font-size: 12px;\n}\n\n.dashboard-heading.compact-heading {\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dashboard-heading.compact-heading > div {\n  flex: 0 0 auto;\n}\n\n.attendance-group { margin-top: 24px; }\n.attendance-group + .attendance-group { padding-top: 20px; border-top: 1px solid var(--border); }\n.attendance-group h3 { margin: 0; color: var(--forest); font-size: 17px; }\n.attendance-group .table-scroll { margin-top: 10px; }\n\n.attendance-tabs {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 3px;\n  padding: 3px;\n  margin-top: 18px;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  background: var(--sand);\n}\n.attendance-tabs button {\n  min-width: 0;\n  min-height: 26px;\n  padding: 3px 6px;\n  font-size: 12px;\n  line-height: 18px;\n  background: transparent;\n  color: var(--forest);\n  text-transform: capitalize;\n}\n.attendance-tabs button.selected {\n  background: var(--forest);\n  color: #fff;\n  box-shadow: 0 2px 5px rgba(23, 62, 50, .15);\n}\n"] }]
    }], () => [{ type: i1.EventService }, { type: i2.Router }, { type: i0.ElementRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DashboardPage, { className: "DashboardPage", filePath: "src/app/pages/dashboard.page.ts", lineNumber: 6 }); })();
//# sourceMappingURL=dashboard.page.js.map