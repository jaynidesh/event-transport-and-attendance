import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import * as i0 from "@angular/core";
export class AppComponent {
    static { this.ɵfac = function AppComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppComponent, selectors: [["app-root"]], decls: 16, vars: 0, consts: [[1, "container", "header"], ["routerLink", "/", 1, "brand"], [1, "brand-logo"], ["src", "assets/sbm.png", "alt", "SBM", "width", "110", "height", "47"], [1, "brand-copy"], ["aria-label", "Main navigation"], ["routerLink", "/"], ["routerLink", "/staff/dashboard"], [1, "container"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header")(1, "div", 0)(2, "a", 1)(3, "span", 2);
            i0.ɵɵelement(4, "img", 3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span", 4);
            i0.ɵɵtext(6, "SBM EOY Transport");
            i0.ɵɵelementStart(7, "small");
            i0.ɵɵtext(8, "Africa: Gold & Chic");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "nav", 5)(10, "a", 6);
            i0.ɵɵtext(11, "Transport lookup");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "a", 7);
            i0.ɵɵtext(13, "HR dashboard");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(14, "main", 8);
            i0.ɵɵelement(15, "router-outlet");
            i0.ɵɵelementEnd();
        } }, dependencies: [RouterLink, RouterOutlet], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppComponent, [{
        type: Component,
        args: [{ selector: 'app-root', standalone: true, imports: [RouterLink, RouterOutlet], template: `<header><div class="container header"><a routerLink="/" class="brand"><span class="brand-logo"><img src="assets/sbm.png" alt="SBM" width="110" height="47" /></span><span class="brand-copy">SBM EOY Transport<small>Africa: Gold &amp; Chic</small></span></a><nav aria-label="Main navigation"><a routerLink="/">Transport lookup</a><a routerLink="/staff/dashboard">HR dashboard</a></nav></div></header><main class="container"><router-outlet/></main>` }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 2 }); })();
//# sourceMappingURL=app.component.js.map