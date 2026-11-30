import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideZoneChangeDetection } from '@angular/core';
import { AppComponent } from './app/app.component';
import { PublicPage } from './app/pages/public.page';
import { LoginPage } from './app/pages/login.page';
import { DashboardPage } from './app/pages/dashboard.page';
import { ImportPage } from './app/pages/import/import.page';
import { adminGuard } from './app/services/admin.guard';
import { staffGuard } from './app/services/staff.guard';
const routes = [{ path: '', component: PublicPage }, { path: 'staff/login', component: LoginPage }, { path: 'staff/dashboard', component: DashboardPage, canActivate: [staffGuard] }, { path: 'staff/import', component: ImportPage, canActivate: [adminGuard] }, { path: '**', redirectTo: '' }];
bootstrapApplication(AppComponent, { providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)] }).catch(console.error);
//# sourceMappingURL=main.js.map