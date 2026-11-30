import { Injectable } from '@angular/core';
import { httpsCallable } from 'firebase/functions';
import { get, onValue, ref, runTransaction, serverTimestamp } from 'firebase/database';
import { auth, database, functions } from './firebase';
import { environment } from '../../environments/environment';
import * as i0 from "@angular/core";
export class EventService {
    constructor() {
        this.root = `events/${environment.eventId}`;
    }
    async getEventNotice() {
        const call = httpsCallable(functions, 'getEventNotice');
        return (await call({ eventId: environment.eventId })).data;
    }
    async lookup(id) { const call = httpsCallable(functions, 'lookupTransport'); const result = await call({ employeeId: id.trim(), eventId: environment.eventId }); return result.data; }
    subscribeAttendees(callback, error) { return onValue(ref(database, `${this.root}/attendees`), snapshot => { const raw = snapshot.val() || {}; callback(Object.values(raw)); }, err => error(err.message)); }
    async refreshAttendees() {
        const snapshot = await get(ref(database, `${this.root}/attendees`));
        return Object.values(snapshot.val() || {});
    }
    async changeAttendance(employeeId, status) {
        const uid = auth.currentUser?.uid;
        if (!uid)
            throw new Error('Sign in required');
        const target = ref(database, `${this.root}/attendees/${employeeId}/attendance`);
        const result = await runTransaction(target, current => { if (!current || current.status === status)
            return; return { status, checkedInAt: serverTimestamp(), checkedInBy: uid }; }, { applyLocally: false });
        return result.committed ? 'updated' : 'unchanged';
    }
    static { this.ɵfac = function EventService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventService)(); }; }
    static { this.ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: EventService, factory: EventService.ɵfac, providedIn: 'root' }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=event.service.js.map