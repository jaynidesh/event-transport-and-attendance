import { Component, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import * as i0 from "@angular/core";
import * as i1 from "../services/event.service";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
const _c0 = ["lotteryDialog"];
function PublicPage_p_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 30);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error);
} }
function PublicPage_section_15_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Ticket number: ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.result.ticketNumber);
} }
function PublicPage_section_15_button_7_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 36);
    i0.ɵɵlistener("click", function PublicPage_section_15_button_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); i0.ɵɵnextContext(2); const lotteryDialog_r4 = i0.ɵɵreference(25); return i0.ɵɵresetView(lotteryDialog_r4.showModal()); });
    i0.ɵɵtext(1, "See lottery ticket");
    i0.ɵɵelementEnd();
} }
function PublicPage_section_15_article_9_a_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 38);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const leg_r5 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵproperty("href", "tel:" + leg_r5.driverPhone, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(leg_r5.driverPhone);
} }
function PublicPage_section_15_article_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 32)(1, "div", 2);
    i0.ɵɵtext(2, "PICKUP");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4, "Pickup information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dl")(6, "dt");
    i0.ɵɵtext(7, "Pickup point");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "dd");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "dt");
    i0.ɵɵtext(11, "Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "dd");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "dt");
    i0.ɵɵtext(15, "Route");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "dd");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "dt");
    i0.ɵɵtext(19, "Vehicle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "dd");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "dt");
    i0.ɵɵtext(23, "Driver");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "dd");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "dt");
    i0.ɵɵtext(27, "Driver phone");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "dd");
    i0.ɵɵtemplate(29, PublicPage_section_15_article_9_a_29_Template, 2, 2, "a", 37);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "dt");
    i0.ɵɵtext(31, "Coordinator");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "dd");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const leg_r5 = ctx.ngIf;
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(leg_r5.point || "To be confirmed");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r5.time || "To be confirmed");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r5.route || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r5.vehicle || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r5.driverName || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", leg_r5.driverPhone);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r5.coordinator || "\u2014");
} }
function PublicPage_section_15_article_10_a_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 38);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const leg_r6 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵproperty("href", "tel:" + leg_r6.driverPhone, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(leg_r6.driverPhone);
} }
function PublicPage_section_15_article_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 32)(1, "div", 2);
    i0.ɵɵtext(2, "DROP-OFF");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4, "Drop-off information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dl")(6, "dt");
    i0.ɵɵtext(7, "Address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "dd");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "dt");
    i0.ɵɵtext(11, "Route");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "dd");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "dt");
    i0.ɵɵtext(15, "Vehicle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "dd");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "dt");
    i0.ɵɵtext(19, "Driver");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "dd");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "dt");
    i0.ɵɵtext(23, "Driver phone");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "dd");
    i0.ɵɵtemplate(25, PublicPage_section_15_article_10_a_25_Template, 2, 2, "a", 37);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "dt");
    i0.ɵɵtext(27, "Coordinator");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "dd");
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const leg_r6 = ctx.ngIf;
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(leg_r6.region || "To be confirmed");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r6.route || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r6.vehicle || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r6.driverName || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", leg_r6.driverPhone);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(leg_r6.coordinator || "\u2014");
} }
function PublicPage_section_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 31)(1, "div", 32)(2, "div", 2);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, PublicPage_section_15_p_6_Template, 4, 1, "p", 11)(7, PublicPage_section_15_button_7_Template, 2, 0, "button", 33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 34);
    i0.ɵɵtemplate(9, PublicPage_section_15_article_9_Template, 34, 7, "article", 35)(10, PublicPage_section_15_article_10_Template, 30, 6, "article", 35);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("EMPLOYEE ", ctx_r1.result.employeeId, "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.notice.eventName || "Your event transport");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.result.ticketNumber);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.result.ticketNumber);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.result.transport == null ? null : ctx_r1.result.transport.pickup);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.result.transport == null ? null : ctx_r1.result.transport.dropoff);
} }
function PublicPage_p_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Loading event notice\u2026");
    i0.ɵɵelementEnd();
} }
function PublicPage_p_20_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 30);
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "button", 39);
    i0.ɵɵlistener("click", function PublicPage_p_20_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.loadNotice()); });
    i0.ɵɵtext(3, "Retry");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.noticeError, " ");
} }
function PublicPage_p_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.notice.departureNotice);
} }
function PublicPage_p_22_a_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 38);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", "tel:" + ctx_r1.notice.emergencyPhone, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.notice.emergencyPhone);
} }
function PublicPage_p_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵtemplate(2, PublicPage_p_22_a_2_Template, 2, 2, "a", 37);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Emergency contact: ", ctx_r1.notice.emergencyContactName, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.notice.emergencyPhone);
} }
function PublicPage_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No event notice is available yet.");
    i0.ɵɵelementEnd();
} }
export class PublicPage {
    dismissTicket(event) {
        if (event.target === this.lotteryDialog?.nativeElement) {
            this.lotteryDialog.nativeElement.close();
        }
    }
    ngOnInit() { void this.loadNotice(); }
    async loadNotice() {
        this.noticeLoading = true;
        this.noticeError = "";
        try {
            this.notice = await this.events.getEventNotice();
        }
        catch {
            this.noticeError = "Unable to load the event notice. Please try again.";
        }
        finally {
            this.noticeLoading = false;
        }
    }
    constructor(events) {
        this.events = events;
        this.notice = {};
        this.noticeLoading = true;
        this.noticeError = "";
        this.id = "";
        this.loading = false;
        this.error = "";
        this.result = null;
    }
    async search() {
        if (!this.id.trim())
            return;
        this.lotteryDialog?.nativeElement.close();
        this.loading = true;
        this.error = "";
        this.result = null;
        try {
            this.result = await this.events.lookup(this.id);
            console.log("Lookup result:", this.result);
        }
        catch (e) {
            this.error =
                e?.code === "functions/not-found"
                    ? "No transport assignment found for this ticket number."
                    : e?.message || "Unable to search. Please try again.";
        }
        finally {
            this.loading = false;
        }
    }
    static { this.ɵfac = function PublicPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PublicPage)(i0.ɵɵdirectiveInject(i1.EventService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PublicPage, selectors: [["ng-component"]], viewQuery: function PublicPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.lotteryDialog = _t.first);
        } }, decls: 51, vars: 11, consts: [["lotteryDialog", ""], [1, "hero"], [1, "eyebrow"], [1, "panel", "search"], ["for", "employee"], [1, "inline"], ["id", "employee", "placeholder", "001 or ticket 5001", "maxlength", "64", 3, "ngModelChange", "keyup.enter", "ngModel"], [3, "click", "disabled"], ["class", "error", 4, "ngIf"], ["class", "results", 4, "ngIf"], ["aria-live", "polite", 1, "panel", "notice"], [4, "ngIf"], ["aria-label", "Your lottery ticket", 1, "lottery-dialog", 3, "click"], [1, "ticket-view"], ["type", "button", "aria-label", "Close lottery ticket", "autofocus", "", 1, "ticket-close", 3, "click"], [1, "ticket-shadow"], [1, "lottery-ticket"], ["aria-hidden", "true", 1, "ticket-pattern", "ticket-pattern-top"], ["aria-hidden", "true", 1, "ticket-pattern", "ticket-pattern-bottom"], [1, "ticket-top"], [1, "ticket-logo"], ["src", "assets/sbm.png", "alt", "SBM", "width", "110", "height", "47"], ["aria-hidden", "true", 1, "ticket-ornament"], [1, "ticket-ribbon"], [1, "ticket-title"], ["aria-hidden", "true", 1, "ticket-divider"], [1, "ticket-number-frame"], [1, "ticket-number"], [1, "ticket-bottom"], ["datetime", "2026-12-05"], [1, "error"], [1, "results"], [1, "panel"], ["type", "button", 3, "click", 4, "ngIf"], [1, "cards"], ["class", "panel", 4, "ngIf"], ["type", "button", 3, "click"], [3, "href", 4, "ngIf"], [3, "href"], ["type", "button", 1, "secondary", 3, "click"]], template: function PublicPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "section", 1)(1, "div", 2);
            i0.ɵɵtext(2, "SBM EOY TRANSPORT INFORMATION");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Find your transport details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Enter your ticket number to view your pickup and drop-off arrangements.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 3)(8, "label", 4);
            i0.ɵɵtext(9, "Ticket number");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 5)(11, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function PublicPage_Template_input_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.id, $event) || (ctx.id = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("keyup.enter", function PublicPage_Template_input_keyup_enter_11_listener() { i0.ɵɵrestoreView(_r1); return i0.ɵɵresetView(ctx.search()); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "button", 7);
            i0.ɵɵlistener("click", function PublicPage_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r1); return i0.ɵɵresetView(ctx.search()); });
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(14, PublicPage_p_14_Template, 2, 1, "p", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(15, PublicPage_section_15_Template, 11, 6, "section", 9);
            i0.ɵɵelementStart(16, "div", 10)(17, "h2");
            i0.ɵɵtext(18, "Event notice");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(19, PublicPage_p_19_Template, 2, 0, "p", 11)(20, PublicPage_p_20_Template, 4, 1, "p", 8)(21, PublicPage_p_21_Template, 2, 1, "p", 11)(22, PublicPage_p_22_Template, 3, 2, "p", 11)(23, PublicPage_p_23_Template, 2, 0, "p", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "dialog", 12, 0);
            i0.ɵɵlistener("click", function PublicPage_Template_dialog_click_24_listener($event) { i0.ɵɵrestoreView(_r1); return i0.ɵɵresetView(ctx.dismissTicket($event)); });
            i0.ɵɵelementStart(26, "div", 13)(27, "button", 14);
            i0.ɵɵlistener("click", function PublicPage_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r1); const lotteryDialog_r4 = i0.ɵɵreference(25); return i0.ɵɵresetView(lotteryDialog_r4.close()); });
            i0.ɵɵtext(28, "\u00D7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "div", 15)(30, "div", 16);
            i0.ɵɵelement(31, "div", 17)(32, "div", 18);
            i0.ɵɵelementStart(33, "div", 19)(34, "div", 20);
            i0.ɵɵelement(35, "img", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "div", 22);
            i0.ɵɵtext(37, "\u2014\u25C7\u25C8\u25C7\u2014");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "div", 23);
            i0.ɵɵtext(39, "Lucky Draw Ticket");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "h2", 24);
            i0.ɵɵtext(41, "SBM Staff End of Year");
            i0.ɵɵelement(42, "br");
            i0.ɵɵtext(43, "Party 2026");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(44, "div", 25);
            i0.ɵɵelementStart(45, "div", 26)(46, "span", 27);
            i0.ɵɵtext(47);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(48, "div", 28)(49, "time", 29);
            i0.ɵɵtext(50, "05/12/2026");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵtwoWayProperty("ngModel", ctx.id);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading || !ctx.id.trim());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.loading ? "Searching\u2026" : "Search transport");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.result);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.noticeLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.noticeError);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.notice.departureNotice);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.notice.emergencyContactName || ctx.notice.emergencyPhone);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.noticeLoading && !ctx.noticeError && !ctx.notice.departureNotice && !ctx.notice.emergencyContactName && !ctx.notice.emergencyPhone);
            i0.ɵɵadvance(24);
            i0.ɵɵtextInterpolate(ctx.result == null ? null : ctx.result.ticketNumber);
        } }, dependencies: [CommonModule, i2.NgIf, FormsModule, i3.DefaultValueAccessor, i3.NgControlStatus, i3.MaxLengthValidator, i3.NgModel], styles: [".lottery-dialog[_ngcontent-%COMP%] { border: 0; padding: 0; background: transparent; overflow: auto; width: min(440px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px); color: #fff8df; }\n    .lottery-dialog[_ngcontent-%COMP%]::backdrop { background: rgb(15 7 2 / 84%); backdrop-filter: blur(6px); }\n    .ticket-view[_ngcontent-%COMP%] { position: relative; padding: 56px 8px 20px; }\n    .ticket-close[_ngcontent-%COMP%] { position: absolute; right: 8px; top: 0; width: 44px; height: 44px; padding: 0; border: 1px solid #f5d77c; border-radius: 50%; background: #fff8df; color: #381705; font-size: 28px; line-height: 1; }\n    .ticket-shadow[_ngcontent-%COMP%] { filter: drop-shadow(0 14px 18px #0008); }\n    .lottery-ticket[_ngcontent-%COMP%] { position: relative; isolation: isolate; overflow: hidden; border: 2px solid #ffe399; border-radius: 24px 8px 24px 8px; background: radial-gradient(ellipse at 100% 55%, #92500955, transparent 55%), linear-gradient(135deg, #170900, #421b09 55%, #180b03); text-align: center; }\n    .ticket-top[_ngcontent-%COMP%] { position: relative; z-index: 1; padding: 24px 18px 0; }\n    .ticket-logo[_ngcontent-%COMP%] { display: inline-flex; padding: 6px 12px; background: #fff; border: 1px solid #f8d77e; border-radius: 4px; }\n    .ticket-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { display: block; width: 86px; height: auto; }\n    .ticket-ornament[_ngcontent-%COMP%] { margin: 12px auto 18px; color: #ffdb44; font: 30px/1 Georgia, serif; letter-spacing: 3px; }\n    .ticket-ribbon[_ngcontent-%COMP%] { margin: 0 -6px 16px; padding: 12px 8px; border: 2px solid #ffd951; border-radius: 22px 8px; background: repeating-linear-gradient(135deg, transparent 0 16px, #fff3ba44 17px 18px, transparent 19px 30px), linear-gradient(110deg, #ffba08, #fff0a0 45%, #ffb509 80%, #ffe675); box-shadow: 0 0 16px #ffb70040, inset 0 0 0 3px #ffe68c; color: #291500; font: italic 900 clamp(25px, 7vw, 36px)/1.1 Georgia, serif; }\n    .ticket-title[_ngcontent-%COMP%] { color: #fffaf0; margin: 0 0 22px; font: italic 700 clamp(23px, 6vw, 31px)/1.15 Georgia, serif; text-shadow: 0 2px 2px #0008; }\n    .ticket-divider[_ngcontent-%COMP%] { position: relative; height: 2px; margin: 20px 12px 30px; background: linear-gradient(90deg, transparent, #ffcb22 20%, #fff9db 50%, #ffcb22 80%, transparent); }\n    .ticket-divider[_ngcontent-%COMP%]::after { content: ''; position: absolute; width: 12px; height: 12px; top: -7px; left: calc(50% - 8px); border: 3px solid #ffdb44; background: #351606; transform: rotate(45deg); }\n    .ticket-number-frame[_ngcontent-%COMP%] { position: relative; margin: 0 14px; padding: 24px 12px; border: 3px solid #fff9e9; border-radius: 24px 10px; background: #301206cc; box-shadow: 0 0 0 2px #a47a2d, inset 0 0 18px #e7ac1620; }\n    .ticket-number[_ngcontent-%COMP%] { display: block; overflow-wrap: anywhere; color: #ffe18a; font: 800 clamp(32px, 10vw, 48px)/1.15 'Courier New', monospace; letter-spacing: .08em; font-variant-numeric: tabular-nums; text-shadow: 0 2px 8px #e9a50040; }\n    .ticket-bottom[_ngcontent-%COMP%] { position: relative; z-index: 1; padding: 24px 24px 84px; color: #fff2c8; }\n    .ticket-bottom[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] { display: inline-block; padding: 10px 24px; border-top: 1px solid #daa83d; border-bottom: 1px solid #daa83d; background: #2c1009b3; font-size: 20px; font-weight: 700; letter-spacing: .1em; }\n    .ticket-pattern[_ngcontent-%COMP%] { position: absolute; z-index: 0; pointer-events: none; background-color: #251006; background-image: repeating-conic-gradient(from 45deg, #e5750b 0% 25%, transparent 0% 50%); background-size: 24px 24px; border-block: 5px double #f5ab22; opacity: .8; }\n    .ticket-pattern-top[_ngcontent-%COMP%] { width: 150%; height: 48px; left: -25%; top: -6px; transform: rotate(-30deg); mask-image: linear-gradient(90deg, #000, transparent 48%, #000); }\n    .ticket-pattern-bottom[_ngcontent-%COMP%] { width: 140%; height: 65px; left: -20%; bottom: -12px; transform: rotate(-14deg); box-shadow: 0 -8px 0 #9f2508, 0 -12px 0 #ffbb24; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PublicPage, [{
        type: Component,
        args: [{ standalone: true, imports: [CommonModule, FormsModule], template: `
<section class="hero"><div class="eyebrow">SBM EOY TRANSPORT INFORMATION</div><h1>Find your transport details</h1><p>Enter your ticket number to view your pickup and drop-off arrangements.</p></section>
<section class="panel search"><label for="employee">Ticket number</label><div class="inline"><input id="employee" [(ngModel)]="id" (keyup.enter)="search()" placeholder="001 or ticket 5001" maxlength="64"/><button [disabled]="loading || !id.trim()" (click)="search()">{{loading?'Searching…':'Search transport'}}</button></div><p class="error" *ngIf="error">{{error}}</p></section>
<section *ngIf="result" class="results"><div class="panel"><div class="eyebrow">EMPLOYEE {{result.employeeId}}</div><h2>{{notice.eventName || 'Your event transport'}}</h2><p *ngIf="result.ticketNumber">Ticket number: <strong>{{result.ticketNumber}}</strong></p><button *ngIf="result.ticketNumber" type="button" (click)="lotteryDialog.showModal()">See lottery ticket</button></div>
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
  <div class="ticket-view">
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
</dialog>`, styles: ["\n    .lottery-dialog { border: 0; padding: 0; background: transparent; overflow: auto; width: min(440px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px); color: #fff8df; }\n    .lottery-dialog::backdrop { background: rgb(15 7 2 / 84%); backdrop-filter: blur(6px); }\n    .ticket-view { position: relative; padding: 56px 8px 20px; }\n    .ticket-close { position: absolute; right: 8px; top: 0; width: 44px; height: 44px; padding: 0; border: 1px solid #f5d77c; border-radius: 50%; background: #fff8df; color: #381705; font-size: 28px; line-height: 1; }\n    .ticket-shadow { filter: drop-shadow(0 14px 18px #0008); }\n    .lottery-ticket { position: relative; isolation: isolate; overflow: hidden; border: 2px solid #ffe399; border-radius: 24px 8px 24px 8px; background: radial-gradient(ellipse at 100% 55%, #92500955, transparent 55%), linear-gradient(135deg, #170900, #421b09 55%, #180b03); text-align: center; }\n    .ticket-top { position: relative; z-index: 1; padding: 24px 18px 0; }\n    .ticket-logo { display: inline-flex; padding: 6px 12px; background: #fff; border: 1px solid #f8d77e; border-radius: 4px; }\n    .ticket-logo img { display: block; width: 86px; height: auto; }\n    .ticket-ornament { margin: 12px auto 18px; color: #ffdb44; font: 30px/1 Georgia, serif; letter-spacing: 3px; }\n    .ticket-ribbon { margin: 0 -6px 16px; padding: 12px 8px; border: 2px solid #ffd951; border-radius: 22px 8px; background: repeating-linear-gradient(135deg, transparent 0 16px, #fff3ba44 17px 18px, transparent 19px 30px), linear-gradient(110deg, #ffba08, #fff0a0 45%, #ffb509 80%, #ffe675); box-shadow: 0 0 16px #ffb70040, inset 0 0 0 3px #ffe68c; color: #291500; font: italic 900 clamp(25px, 7vw, 36px)/1.1 Georgia, serif; }\n    .ticket-title { color: #fffaf0; margin: 0 0 22px; font: italic 700 clamp(23px, 6vw, 31px)/1.15 Georgia, serif; text-shadow: 0 2px 2px #0008; }\n    .ticket-divider { position: relative; height: 2px; margin: 20px 12px 30px; background: linear-gradient(90deg, transparent, #ffcb22 20%, #fff9db 50%, #ffcb22 80%, transparent); }\n    .ticket-divider::after { content: ''; position: absolute; width: 12px; height: 12px; top: -7px; left: calc(50% - 8px); border: 3px solid #ffdb44; background: #351606; transform: rotate(45deg); }\n    .ticket-number-frame { position: relative; margin: 0 14px; padding: 24px 12px; border: 3px solid #fff9e9; border-radius: 24px 10px; background: #301206cc; box-shadow: 0 0 0 2px #a47a2d, inset 0 0 18px #e7ac1620; }\n    .ticket-number { display: block; overflow-wrap: anywhere; color: #ffe18a; font: 800 clamp(32px, 10vw, 48px)/1.15 'Courier New', monospace; letter-spacing: .08em; font-variant-numeric: tabular-nums; text-shadow: 0 2px 8px #e9a50040; }\n    .ticket-bottom { position: relative; z-index: 1; padding: 24px 24px 84px; color: #fff2c8; }\n    .ticket-bottom time { display: inline-block; padding: 10px 24px; border-top: 1px solid #daa83d; border-bottom: 1px solid #daa83d; background: #2c1009b3; font-size: 20px; font-weight: 700; letter-spacing: .1em; }\n    .ticket-pattern { position: absolute; z-index: 0; pointer-events: none; background-color: #251006; background-image: repeating-conic-gradient(from 45deg, #e5750b 0% 25%, transparent 0% 50%); background-size: 24px 24px; border-block: 5px double #f5ab22; opacity: .8; }\n    .ticket-pattern-top { width: 150%; height: 48px; left: -25%; top: -6px; transform: rotate(-30deg); mask-image: linear-gradient(90deg, #000, transparent 48%, #000); }\n    .ticket-pattern-bottom { width: 140%; height: 65px; left: -20%; bottom: -12px; transform: rotate(-14deg); box-shadow: 0 -8px 0 #9f2508, 0 -12px 0 #ffbb24; }\n  "] }]
    }], () => [{ type: i1.EventService }], { lotteryDialog: [{
            type: ViewChild,
            args: ["lotteryDialog"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PublicPage, { className: "PublicPage", filePath: "src/app/pages/public.page.ts", lineNumber: 68 }); })();
//# sourceMappingURL=public.page.js.map