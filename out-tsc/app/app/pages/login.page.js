import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { get, ref } from 'firebase/database';
import { auth, database } from '../services/firebase';
import { environment } from '../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function LoginPage_p_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error);
} }
export class LoginPage {
    constructor(router, route) {
        this.router = router;
        this.route = route;
        this.email = '';
        this.password = '';
        this.busy = false;
        this.error = '';
    }
    async login() { this.busy = true; this.error = ''; try {
        const cred = await signInWithEmailAndPassword(auth, this.email, this.password);
        const snap = await get(ref(database, `events/${environment.eventId}/staff/${cred.user.uid}`));
        if (snap.val()?.active !== true) {
            await signOut(auth);
            throw new Error('This account is not authorized for this event.');
        }
        if (this.route.snapshot.queryParamMap.get('returnUrl') === 'import' && snap.val()?.role !== 'admin') {
            throw new Error('Administrator access is required to import employees.');
        }
        await this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') === 'import' ? '/staff/import' : '/staff/dashboard');
    }
    catch (e) {
        this.error = e?.message || 'Login failed';
    }
    finally {
        this.busy = false;
    } }
    static { this.ɵfac = function LoginPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LoginPage)(i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i1.ActivatedRoute)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LoginPage, selectors: [["ng-component"]], decls: 17, vars: 5, consts: [[1, "auth", "panel"], [1, "eyebrow"], [3, "ngSubmit"], ["type", "email", "name", "email", "required", "", "autocomplete", "username", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "required", "", "autocomplete", "current-password", 3, "ngModelChange", "ngModel"], [3, "disabled"], ["class", "error", 4, "ngIf"], [1, "error"]], template: function LoginPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1);
            i0.ɵɵtext(2, "AUTHORIZED STAFF ONLY");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Staff sign in");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Use your assigned Firebase account to manage event attendance.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "form", 2);
            i0.ɵɵlistener("ngSubmit", function LoginPage_Template_form_ngSubmit_7_listener() { return ctx.login(); });
            i0.ɵɵelementStart(8, "label");
            i0.ɵɵtext(9, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "input", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function LoginPage_Template_input_ngModelChange_10_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.email, $event) || (ctx.email = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "label");
            i0.ɵɵtext(12, "Password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "input", 4);
            i0.ɵɵtwoWayListener("ngModelChange", function LoginPage_Template_input_ngModelChange_13_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.password, $event) || (ctx.password = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "button", 5);
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(16, LoginPage_p_16_Template, 2, 1, "p", 6);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵtwoWayProperty("ngModel", ctx.email);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.password);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.busy ? "Signing in\u2026" : "Sign in");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
        } }, dependencies: [CommonModule, i2.NgIf, FormsModule, i3.ɵNgNoValidate, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgControlStatusGroup, i3.RequiredValidator, i3.NgModel, i3.NgForm], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LoginPage, [{
        type: Component,
        args: [{ standalone: true, imports: [CommonModule, FormsModule], template: `<section class="auth panel"><div class="eyebrow">AUTHORIZED STAFF ONLY</div><h1>Staff sign in</h1><p>Use your assigned Firebase account to manage event attendance.</p><form (ngSubmit)="login()"><label>Email</label><input type="email" name="email" [(ngModel)]="email" required autocomplete="username"/><label>Password</label><input type="password" name="password" [(ngModel)]="password" required autocomplete="current-password"/><button [disabled]="busy">{{busy?'Signing in…':'Sign in'}}</button><p class="error" *ngIf="error">{{error}}</p></form></section>` }]
    }], () => [{ type: i1.Router }, { type: i1.ActivatedRoute }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/pages/login.page.ts", lineNumber: 3 }); })();
//# sourceMappingURL=login.page.js.map