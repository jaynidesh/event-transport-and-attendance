import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../../services/firebase';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
const _c0 = () => ["pickup", "dropoff"];
function ImportPage_p_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.committing ? "Importing employees\u2026 Keep this page open." : "Validating CSV and checking existing records\u2026");
} }
function ImportPage_p_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error);
} }
function ImportPage_p_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 16);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message);
} }
function ImportPage_section_40_div_5_li_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const issue_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(issue_r2);
} }
function ImportPage_section_40_div_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 20)(1, "p", 21)(2, "strong");
    i0.ɵɵtext(3, "Import blocked.");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, " Correct these issues and upload the file again. No records were changed.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "ul", 22);
    i0.ɵɵtemplate(6, ImportPage_section_40_div_5_li_6_Template, 2, 1, "li", 23);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngForOf", ctx_r0.result.errors);
} }
function ImportPage_section_40_ng_container_6_article_12_details_19_div_3_ng_container_1_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const field_r4 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(field_r4.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(field_r4.value);
} }
function ImportPage_section_40_ng_container_6_article_12_details_19_div_3_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dl");
    i0.ɵɵtemplate(4, ImportPage_section_40_ng_container_6_article_12_details_19_div_3_ng_container_1_ng_container_4_Template, 5, 2, "ng-container", 23);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const details_r5 = ctx.ngIf;
    const leg_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(leg_r6 === "pickup" ? "Pickup" : "Drop-off");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.transportFields(details_r5));
} }
function ImportPage_section_40_ng_container_6_article_12_details_19_div_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtemplate(1, ImportPage_section_40_ng_container_6_article_12_details_19_div_3_ng_container_1_Template, 5, 2, "ng-container", 19);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const leg_r6 = ctx.$implicit;
    const row_r7 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", leg_r6 === "pickup" ? row_r7.transport.pickup : row_r7.transport.dropoff);
} }
function ImportPage_section_40_ng_container_6_article_12_details_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "details")(1, "summary");
    i0.ɵɵtext(2, "Review transport details");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ImportPage_section_40_ng_container_6_article_12_details_19_div_3_Template, 2, 1, "div", 23);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpureFunction0(1, _c0));
} }
function ImportPage_section_40_ng_container_6_article_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 28)(1, "div", 29)(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 30);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "dl")(7, "dt");
    i0.ɵɵtext(8, "Ticket");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dd");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "dt");
    i0.ɵɵtext(12, "Registration");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "dd");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "dt");
    i0.ɵɵtext(16, "Attendance");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "dd");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(19, ImportPage_section_40_ng_container_6_article_12_details_19_Template, 4, 2, "details", 19);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r7 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(row_r7.employeeId);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(row_r7.action);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(row_r7.ticketNumber || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r7.registrationStatus === "attending" ? "Attending" : "Not attending");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r7.attendance.status);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", row_r7.transport);
} }
function ImportPage_section_40_ng_container_6_div_13_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 31)(1, "button", 32);
    i0.ɵɵlistener("click", function ImportPage_section_40_ng_container_6_div_13_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.page = ctx_r0.page - 1); });
    i0.ɵɵtext(2, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 32);
    i0.ɵɵlistener("click", function ImportPage_section_40_ng_container_6_div_13_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.page = ctx_r0.page + 1); });
    i0.ɵɵtext(6, "Next");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page === 0 || ctx_r0.busy);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("Page ", ctx_r0.page + 1, " of ", ctx_r0.pageCount, "");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page + 1 >= ctx_r0.pageCount || ctx_r0.busy);
} }
function ImportPage_section_40_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "p")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, " to create \u00B7 ");
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(7, " to update \u00B7 ");
    i0.ɵɵelementStart(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(10, " to skip. Review the resulting values below. Records are checked again when you import.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 24);
    i0.ɵɵtemplate(12, ImportPage_section_40_ng_container_6_article_12_Template, 20, 6, "article", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, ImportPage_section_40_ng_container_6_div_13_Template, 7, 4, "div", 26);
    i0.ɵɵelementStart(14, "button", 27);
    i0.ɵɵlistener("click", function ImportPage_section_40_ng_container_6_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.importRows()); });
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.result.created);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.result.updated);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.result.skipped);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r0.visibleRows);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.pageCount > 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy || ctx_r0.result.created + ctx_r0.result.updated === 0);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.committing ? "Importing\u2026" : "Import " + (ctx_r0.result.created + ctx_r0.result.updated) + " employees into Firebase");
} }
function ImportPage_section_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 17)(1, "h2");
    i0.ɵɵtext(2, "3. Review and import");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(5, ImportPage_section_40_div_5_Template, 7, 1, "div", 18)(6, ImportPage_section_40_ng_container_6_Template, 16, 7, "ng-container", 19);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-busy", ctx_r0.busy);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.fileName);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.result.errors.length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.result.errors.length && ctx_r0.result.rows.length);
} }
export class ImportPage {
    constructor() {
        this.overwriteExisting = true;
        this.fileName = '';
        this.csv = '';
        this.busy = false;
        this.committing = false;
        this.result = null;
        this.error = '';
        this.message = '';
        this.page = 0;
        this.pageSize = 25;
        this.call = httpsCallable(functions, 'importAttendees', { timeout: 120000 });
    }
    get visibleRows() { return this.result?.rows.slice(this.page * this.pageSize, (this.page + 1) * this.pageSize) || []; }
    get pageCount() { return Math.ceil((this.result?.rows.length || 0) / this.pageSize); }
    transportFields(leg) {
        const labels = {
            route: 'Route', point: 'Pickup point', time: 'Time', region: 'Region',
            vehicle: 'Vehicle', driverName: 'Driver', driverPhone: 'Driver phone', coordinator: 'Coordinator'
        };
        return Object.keys(labels)
            .filter(key => !!leg[key]).map(key => ({ label: labels[key], value: leg[key] }));
    }
    async selectFile(event) {
        const file = event.target.files?.[0];
        this.result = null;
        this.csv = '';
        this.error = '';
        this.message = '';
        this.page = 0;
        this.fileName = file?.name || '';
        if (!file)
            return;
        if (!/\.csv$/i.test(file.name) || file.size > 1024 * 1024) {
            this.error = 'Choose a CSV file no larger than 1 MB.';
            return;
        }
        this.busy = true;
        try {
            this.csv = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
            this.result = (await this.call({ eventId: environment.eventId, csv: this.csv, preview: true, overwriteExisting: this.overwriteExisting })).data;
        }
        catch (error) {
            this.error = this.errorMessage(error);
        }
        finally {
            this.busy = false;
        }
    }
    async changeOverwrite(event) {
        this.overwriteExisting = event.target.checked;
        this.result = null;
        this.error = '';
        this.message = '';
        this.page = 0;
        if (!this.csv)
            return;
        this.busy = true;
        try {
            this.result = (await this.call({ eventId: environment.eventId, csv: this.csv, preview: true, overwriteExisting: this.overwriteExisting })).data;
        }
        catch (error) {
            this.error = this.errorMessage(error);
        }
        finally {
            this.busy = false;
        }
    }
    async importRows() {
        if (this.busy || !this.result?.rows.length || this.result.errors.length || this.result.imported || this.result.created + this.result.updated === 0)
            return;
        this.busy = true;
        this.committing = true;
        this.error = '';
        this.message = '';
        try {
            const result = (await this.call({ eventId: environment.eventId, csv: this.csv, preview: false, overwriteExisting: this.overwriteExisting })).data;
            if (result.imported) {
                this.message = `Import complete: ${result.created} employees created and ${result.updated} updated, ${result.skipped} skipped. Existing attendance was preserved.`;
                this.result = result;
                this.csv = '';
            }
            else {
                this.result = result;
            }
        }
        catch (error) {
            this.error = `${this.errorMessage(error)} If the connection was interrupted, validate the file again to check the current records before retrying.`;
            this.result = null;
        }
        finally {
            this.busy = false;
            this.committing = false;
        }
    }
    errorMessage(error) {
        return error instanceof Error ? error.message : 'Unable to process the CSV. Please try again.';
    }
    static { this.ɵfac = function ImportPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ImportPage)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ImportPage, selectors: [["ng-component"]], decls: 41, vars: 7, consts: [[1, "dashboard-heading"], [1, "eyebrow"], ["routerLink", "/staff/dashboard"], [1, "panel"], ["href", "/templates/event-attendees-template.csv", "download", "", 1, "download"], [1, "overwrite-option"], ["type", "checkbox", 3, "change", "checked", "disabled"], ["for", "attendee-csv"], ["id", "attendee-csv", "type", "file", "accept", ".csv,text/csv", "aria-describedby", "import-policy", 3, "change", "disabled"], ["id", "import-policy"], ["role", "status", 4, "ngIf"], ["class", "error", "role", "alert", 4, "ngIf"], ["class", "success", "role", "status", 4, "ngIf"], ["class", "panel preview", 4, "ngIf"], ["role", "status"], ["role", "alert", 1, "error"], ["role", "status", 1, "success"], [1, "panel", "preview"], ["role", "alert", 4, "ngIf"], [4, "ngIf"], ["role", "alert"], [1, "error"], [1, "errors"], [4, "ngFor", "ngForOf"], [1, "preview-list"], ["class", "employee", 4, "ngFor", "ngForOf"], ["class", "pagination", 4, "ngIf"], [1, "import-button", 3, "click", "disabled"], [1, "employee"], [1, "employee-heading"], [1, "pill"], [1, "pagination"], [1, "secondary", 3, "click", "disabled"]], template: function ImportPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div")(2, "div", 1);
            i0.ɵɵtext(3, "ADMIN BACKOFFICE");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1");
            i0.ɵɵtext(5, "Import employees");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Upload employee registrations and transport assignments for this event.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "a", 2);
            i0.ɵɵtext(9, "Back to dashboard");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "section", 3)(11, "h2");
            i0.ɵɵtext(12, "1. Prepare your CSV");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "p")(14, "a", 4);
            i0.ɵɵtext(15, "Download CSV template");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "p");
            i0.ɵɵtext(17, "Open the template in Excel, replace the example row, and save as ");
            i0.ɵɵelementStart(18, "strong");
            i0.ɵɵtext(19, "CSV UTF-8 (comma delimited)");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(20, ". Format Ticket Number, ticket and phone columns as Text to preserve leading zeros.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "p")(22, "strong");
            i0.ɵɵtext(23, "Required:");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(24, " ticket number and registrationStatus (attending or not_attending). Ticket and transport details are optional. Up to 500 employees and 1 MB per file.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "h2");
            i0.ɵɵtext(26, "2. Upload and validate");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "label", 5)(28, "input", 6);
            i0.ɵɵlistener("change", function ImportPage_Template_input_change_28_listener($event) { return ctx.changeOverwrite($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵtext(29, " Overwrite existing employees");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "p");
            i0.ɵɵtext(31, "When checked, nonblank CSV values update matching employees. When unchecked, matching employees are skipped entirely and only new employees are created. Attendance is always preserved.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "label", 7);
            i0.ɵɵtext(33, "Employee CSV file");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "input", 8);
            i0.ɵɵlistener("change", function ImportPage_Template_input_change_34_listener($event) { return ctx.selectFile($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "p", 9);
            i0.ɵɵtext(36, "Matching Ticket Numbers are updated or skipped according to the option above. Blank optional fields keep existing values. Existing attendance and employees outside this file are preserved. New employees start as pending.");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(37, ImportPage_p_37_Template, 2, 1, "p", 10)(38, ImportPage_p_38_Template, 2, 1, "p", 11)(39, ImportPage_p_39_Template, 2, 1, "p", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(40, ImportPage_section_40_Template, 7, 4, "section", 13);
        } if (rf & 2) {
            i0.ɵɵadvance(28);
            i0.ɵɵproperty("checked", ctx.overwriteExisting)("disabled", ctx.busy);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("disabled", ctx.busy);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.busy);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.message);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.result && !ctx.result.imported);
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, RouterLink], styles: ["[_nghost-%COMP%] { display: block; min-width: 0; }\n.preview[_ngcontent-%COMP%] { margin-top: 20px; }\n.dashboard-heading[_ngcontent-%COMP%] { flex-wrap: wrap; }\n.dashboard-heading[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { flex-shrink: 0; }\n.download[_ngcontent-%COMP%] { display: inline-block; padding: 12px 16px; background: var(--sand); border-radius: 9px; font-weight: 700; }\ninput[_ngcontent-%COMP%] { font-size: 16px; }\ninput[type=file][_ngcontent-%COMP%] { white-space: normal; }\n.preview-list[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }\n.employee[_ngcontent-%COMP%] { border: 1px solid var(--border); border-radius: 12px; padding: 16px; min-width: 0; }\n.employee-heading[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\nh3[_ngcontent-%COMP%] { overflow-wrap: anywhere; }\nh4[_ngcontent-%COMP%] { margin-bottom: 10px; }\nsummary[_ngcontent-%COMP%] { cursor: pointer; padding: 12px 0; color: var(--accent); }\ndl[_ngcontent-%COMP%] { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); }\ndt[_ngcontent-%COMP%], dd[_ngcontent-%COMP%], p[_ngcontent-%COMP%], li[_ngcontent-%COMP%] { overflow-wrap: anywhere; }\n.errors[_ngcontent-%COMP%] { max-height: 320px; overflow: auto; color: #bd2439; padding-left: 24px; }\n.pagination[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 16px; }\nbutton[_ngcontent-%COMP%] { min-height: 44px; white-space: normal; }\n.import-button[_ngcontent-%COMP%] { margin-top: 20px; }\nbutton[_ngcontent-%COMP%]:focus-visible, summary[_ngcontent-%COMP%]:focus-visible, a[_ngcontent-%COMP%]:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }\n@media (max-width: 750px) {\n  .preview-list[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .import-button[_ngcontent-%COMP%] { width: 100%; }\n}\n\n.overwrite-option[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 12px; min-height: 44px; }\n.overwrite-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width: 20px; height: 20px; flex-shrink: 0; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ImportPage, [{
        type: Component,
        args: [{ standalone: true, imports: [CommonModule, RouterLink], template: "<section class=\"dashboard-heading\">\n  <div><div class=\"eyebrow\">ADMIN BACKOFFICE</div><h1>Import employees</h1><p>Upload employee registrations and transport assignments for this event.</p></div>\n  <a routerLink=\"/staff/dashboard\">Back to dashboard</a>\n</section>\n<section class=\"panel\">\n  <h2>1. Prepare your CSV</h2>\n  <p><a class=\"download\" href=\"/templates/event-attendees-template.csv\" download>Download CSV template</a></p>\n  <p>Open the template in Excel, replace the example row, and save as <strong>CSV UTF-8 (comma delimited)</strong>. Format Ticket Number, ticket and phone columns as Text to preserve leading zeros.</p>\n  <p><strong>Required:</strong> ticket number and registrationStatus (attending or not_attending). Ticket and transport details are optional. Up to 500 employees and 1 MB per file.</p>\n  <h2>2. Upload and validate</h2>\n  <label class=\"overwrite-option\"><input type=\"checkbox\" [checked]=\"overwriteExisting\" [disabled]=\"busy\" (change)=\"changeOverwrite($event)\" /> Overwrite existing employees</label>\n  <p>When checked, nonblank CSV values update matching employees. When unchecked, matching employees are skipped entirely and only new employees are created. Attendance is always preserved.</p>\n  <label for=\"attendee-csv\">Employee CSV file</label>\n  <input id=\"attendee-csv\" type=\"file\" accept=\".csv,text/csv\" [disabled]=\"busy\" (change)=\"selectFile($event)\" aria-describedby=\"import-policy\" />\n  <p id=\"import-policy\">Matching Ticket Numbers are updated or skipped according to the option above. Blank optional fields keep existing values. Existing attendance and employees outside this file are preserved. New employees start as pending.</p>\n  <p *ngIf=\"busy\" role=\"status\">{{committing ? 'Importing employees\u2026 Keep this page open.' : 'Validating CSV and checking existing records\u2026'}}</p>\n  <p class=\"error\" *ngIf=\"error\" role=\"alert\">{{error}}</p>\n  <p class=\"success\" *ngIf=\"message\" role=\"status\">{{message}}</p>\n</section>\n<section class=\"panel preview\" *ngIf=\"result && !result.imported\" [attr.aria-busy]=\"busy\">\n  <h2>3. Review and import</h2>\n  <p>{{fileName}}</p>\n  <div *ngIf=\"result.errors.length\" role=\"alert\">\n    <p class=\"error\"><strong>Import blocked.</strong> Correct these issues and upload the file again. No records were changed.</p>\n    <ul class=\"errors\"><li *ngFor=\"let issue of result.errors\">{{issue}}</li></ul>\n  </div>\n  <ng-container *ngIf=\"!result.errors.length && result.rows.length\">\n    <p><strong>{{result.created}}</strong> to create \u00B7 <strong>{{result.updated}}</strong> to update \u00B7 <strong>{{result.skipped}}</strong> to skip. Review the resulting values below. Records are checked again when you import.</p>\n    <div class=\"preview-list\">\n      <article class=\"employee\" *ngFor=\"let row of visibleRows\">\n        <div class=\"employee-heading\"><h3>{{row.employeeId}}</h3><span class=\"pill\">{{row.action}}</span></div>\n        <dl>\n          <dt>Ticket</dt><dd>{{row.ticketNumber || '\u2014'}}</dd>\n          <dt>Registration</dt><dd>{{row.registrationStatus === 'attending' ? 'Attending' : 'Not attending'}}</dd>\n          <dt>Attendance</dt><dd>{{row.attendance.status}}</dd>\n        </dl>\n        <details *ngIf=\"row.transport\"><summary>Review transport details</summary>\n          <div *ngFor=\"let leg of ['pickup', 'dropoff']\">\n            <ng-container *ngIf=\"(leg === 'pickup' ? row.transport.pickup : row.transport.dropoff) as details\">\n              <h4>{{leg === 'pickup' ? 'Pickup' : 'Drop-off'}}</h4>\n              <dl><ng-container *ngFor=\"let field of transportFields(details)\"><dt>{{field.label}}</dt><dd>{{field.value}}</dd></ng-container></dl>\n            </ng-container>\n          </div>\n        </details>\n      </article>\n    </div>\n    <div class=\"pagination\" *ngIf=\"pageCount > 1\">\n      <button class=\"secondary\" [disabled]=\"page === 0 || busy\" (click)=\"page = page - 1\">Previous</button>\n      <span>Page {{page + 1}} of {{pageCount}}</span>\n      <button class=\"secondary\" [disabled]=\"page + 1 >= pageCount || busy\" (click)=\"page = page + 1\">Next</button>\n    </div>\n    <button class=\"import-button\" [disabled]=\"busy || result.created + result.updated === 0\" (click)=\"importRows()\">{{committing ? 'Importing\u2026' : 'Import ' + (result.created + result.updated) + ' employees into Firebase'}}</button>\n  </ng-container>\n</section>\n", styles: [":host { display: block; min-width: 0; }\n.preview { margin-top: 20px; }\n.dashboard-heading { flex-wrap: wrap; }\n.dashboard-heading a { flex-shrink: 0; }\n.download { display: inline-block; padding: 12px 16px; background: var(--sand); border-radius: 9px; font-weight: 700; }\ninput { font-size: 16px; }\ninput[type=file] { white-space: normal; }\n.preview-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }\n.employee { border: 1px solid var(--border); border-radius: 12px; padding: 16px; min-width: 0; }\n.employee-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\nh3 { overflow-wrap: anywhere; }\nh4 { margin-bottom: 10px; }\nsummary { cursor: pointer; padding: 12px 0; color: var(--accent); }\ndl { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); }\ndt, dd, p, li { overflow-wrap: anywhere; }\n.errors { max-height: 320px; overflow: auto; color: #bd2439; padding-left: 24px; }\n.pagination { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 16px; }\nbutton { min-height: 44px; white-space: normal; }\n.import-button { margin-top: 20px; }\nbutton:focus-visible, summary:focus-visible, a:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }\n@media (max-width: 750px) {\n  .preview-list { grid-template-columns: 1fr; }\n  .import-button { width: 100%; }\n}\n\n.overwrite-option { display: flex; align-items: center; gap: 12px; min-height: 44px; }\n.overwrite-option input { width: 20px; height: 20px; flex-shrink: 0; }\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ImportPage, { className: "ImportPage", filePath: "src/app/pages/import/import.page.ts", lineNumber: 24 }); })();
//# sourceMappingURL=import.page.js.map