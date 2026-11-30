import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../../services/firebase';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `<section class="panel lottery-home" aria-label="Lucky draw access">
    <button type="button" class="launch" routerLink="/staff/lottery">Lucky Draw</button>
    <button type="button" class="secondary" [disabled]="busy" (click)="logout()">{{busy ? 'Signing out…' : 'Sign out'}}</button>
    <p *ngIf="error" class="error" role="alert">{{error}}</p>
  </section>`,
  styles: [`.lottery-home{max-width:460px;margin:40px auto;display:flex;flex-direction:column;gap:16px}.launch{font-size:24px;min-height:80px}`],
})
export class LotteryHomePage {
  busy = false;
  error = '';
  constructor(private router: Router) {}
  async logout() {
    this.busy = true;
    this.error = '';
    try { await signOut(auth); await this.router.navigateByUrl('/staff/login'); }
    catch { this.error = 'Unable to sign out. Please try again.'; }
    finally { this.busy = false; }
  }
}
