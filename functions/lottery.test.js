const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createLotteryHandler}=require('./lottery');
class HttpsError extends Error {constructor(code,message){super(message);this.code=code;}}
const attendee=(ticketNumber,status='present',registrationStatus='attending')=>({ticketNumber,registrationStatus,attendance:{status}});
function fixture(attendees=Object.fromEntries(Array.from({length:8},(_,i)=>['E'+i,attendee(String(i).padStart(3,'0'))]))) {
 let event={staff:{admin:{active:true,role:'admin'}},attendees,settings:{eventName:'EOY'}};
 let hook=()=>{};let clock=100000;let advancePerCall=10001;
 const db={ref:()=>({get:async()=>({val:()=>structuredClone(event)}),transaction:async fn=>{
  hook(event);const next=fn(structuredClone(event));
  if(next===undefined)return {committed:false,snapshot:{val:()=>structuredClone(event)}};
  event=next;return {committed:true,snapshot:{val:()=>structuredClone(event)}};
 }})};
 const handler=createLotteryHandler(db,HttpsError,new Set(['eoy2026']),{now:()=>clock});
 let sequence=0;
 return {get event(){return event;},before(fn){hook=fn;},handler,freeze(){advancePerCall=0;},advance(ms){clock+=ms;},
  call(data={}){clock+=advancePerCall;return handler({auth:{uid:'admin'},data:{eventId:'eoy2026',action:'state',...data}});},
  draw(slot,revision=event.lottery?.revision||0,id){return this.call({action:'draw',slot,expectedRevision:revision,requestId:id||`request-${++sequence}`});}
 };
}
test('all attendee records enter regardless of registration or attendance; missing and duplicate tickets stay excluded',async()=>{
 const f=fixture({A:attendee('001'),B:attendee('2','pending'),C:attendee('3','absent'),D:attendee('4','present','not_attending'),E:attendee(''),F:attendee('dup'),G:attendee('dup','absent'),H:{ticketNumber:'005'}});
 const state=await f.call();assert.equal(state.eligibleCount,5);assert.equal(state.remainingCount,5);assert.equal(state.excludedCount,3);
 assert.deepEqual(state.previewTickets,['001','2','3','4','005']);
 let result;for(let i=0;i<5;i++)result=await f.draw(i);
 assert.deepEqual(result.winners.map(w=>w.ticketNumber).sort(),['001','005','2','3','4']);
});
test('eight sequential draws produce distinct winners; ninth and skipped slots fail',async()=>{
 const f=fixture();await assert.rejects(f.draw(1),{code:'failed-precondition'});
 let state;for(let i=0;i<8;i++)state=await f.draw(i);
 assert.equal(new Set(state.winners.map(w=>w.employeeId)).size,8);assert.equal(new Set(state.winners.map(w=>w.ticketNumber)).size,8);
 assert.equal(state.history.length,8);await assert.rejects(f.draw(8),{code:'invalid-argument'});
});
test('redraw replaces only selected prize and permanently excludes the old winner without changing attendance',async()=>{
 const f=fixture();await f.draw(0);const first=await f.draw(1),original=first.winners[0];
 const attendance=structuredClone(f.event.attendees);const next=await f.draw(0);
 assert.notEqual(next.winners[0].employeeId,original.employeeId);assert.deepEqual(next.winners[1],first.winners[1]);assert.deepEqual(f.event.attendees,attendance);
 assert.equal(next.history[2].reason,'did-not-come-forward');assert.deepEqual(next.history[2].replacedWinner,original);
 assert.equal(next.remainingCount,5);assert.ok(!next.previewTickets.includes(original.ticketNumber));
});
test('exhausted redraw fails atomically, keeping the existing winner and history',async()=>{
 const f=fixture({A:attendee('001')});await f.draw(0);const before=structuredClone(f.event);
 await assert.rejects(f.draw(0),{code:'failed-precondition'});assert.deepEqual(f.event,before);
});
test('stale admin command is rejected; retrying the same request never creates another draw',async()=>{
 const f=fixture();const first=await f.draw(0,0,'same-request');
 await assert.rejects(f.draw(0,0,'other-request'),{code:'aborted'});
 const retried=await f.draw(0,0,'same-request');assert.deepEqual(retried.winners,first.winners);assert.equal(retried.revision,first.revision);assert.equal(f.event.lottery.history.length,1);
});
test('anonymous, non-admin, inactive and invalid event requests are rejected',async()=>{
 const f=fixture();await assert.rejects(f.handler({data:{eventId:'eoy2026',action:'state'}}),{code:'unauthenticated'});
 f.event.staff.admin.role='staff';await assert.rejects(f.call(),{code:'permission-denied'});
 f.event.staff.admin.role='admin';f.event.staff.admin.active=false;await assert.rejects(f.call(),{code:'permission-denied'});
 await assert.rejects(f.call({eventId:'wrong'}),{code:'invalid-argument'});
});
test('transaction rechecks ticket validity and admin role, preserving unrelated event fields',async()=>{
 const f=fixture({A:attendee('001'),B:attendee('002')});f.before(event=>{event.attendees.A.ticketNumber='';});
 const state=await f.draw(0);assert.equal(state.winners[0].ticketNumber,'002');assert.equal(f.event.settings.eventName,'EOY');
 f.before(event=>{event.staff.admin.active=false;});await assert.rejects(f.draw(0),{code:'permission-denied'});assert.equal(f.event.lottery.history.length,1);
});
test('pending prizes can be renamed with unique nonblank names; completed prizes are locked',async()=>{
 const f=fixture();const names=['A','B','C','D','E','F','G','H'];await f.call({action:'prizes',prizes:names,expectedRevision:0,requestId:'prize-settings'});
 await f.draw(0);await assert.rejects(f.call({action:'prizes',prizes:['Changed','B','C','D','E','F','G','H'],expectedRevision:2,requestId:'prize-settings-2'}),{code:'failed-precondition'});
 for(const prizes of [['A'],['A','A','C','D','E','F','G','H'],['A',' ','C','D','E','F','G','H']])await assert.rejects(f.call({action:'prizes',prizes,expectedRevision:2,requestId:'prize-settings-3'}),{code:'invalid-argument'});
});
test('invalid command inputs are rejected without mutation',async()=>{
 const f=fixture();for(const data of [{action:'reset'},{action:'draw',slot:-1},{action:'draw',slot:0,expectedRevision:-1,requestId:'valid-id'},{action:'draw',slot:0,expectedRevision:0,requestId:''}])await assert.rejects(f.call(data),{code:'invalid-argument'});
 assert.equal(f.event.lottery,undefined);
});
test('simultaneous admins with the same revision commit exactly one selection after transaction retry',async()=>{
 let event={staff:{admin:{active:true,role:'admin'}},attendees:{A:attendee('001'),B:attendee('002')}};
 let version=0,retries=0;
 const db={ref:()=>({get:async()=>({val:()=>structuredClone(event)}),transaction:async update=>{
  // Exercise the Admin SDK empty-cache callback and optimistic conflict retries.
  assert.equal(update(null),null);
  for(;;){const start=version,next=update(structuredClone(event));if(next===undefined)return {committed:false};
   await new Promise(resolve=>setImmediate(resolve));
   if(start!==version){retries++;continue;}event=next;version++;return {committed:true,snapshot:{val:()=>structuredClone(event)}};
  }
 }})};
 const handler=createLotteryHandler(db,HttpsError,new Set(['eoy2026']));
 const request=id=>({auth:{uid:'admin'},data:{eventId:'eoy2026',action:'draw',slot:0,expectedRevision:0,requestId:id}});
 const results=await Promise.allSettled([handler(request('first-screen')),handler(request('second-screen'))]);
 assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
 assert.equal(results.find(r=>r.status==='rejected').reason.code,'aborted');assert.equal(retries,1);
 assert.equal(event.lottery.history.length,1);assert.equal(event.lottery.winners.length,1);
});
test('changing a previous winner ticket or reassigning their ticket cannot re-enter them',async()=>{
 const f=fixture({A:attendee('001')});await f.draw(0);
 f.event.attendees.A.ticketNumber='002';f.event.attendees.B=attendee('001');
 const state=await f.call();assert.equal(state.remainingCount,0);await assert.rejects(f.draw(1),{code:'failed-precondition'});
});
test('confirmed reset clears results and exclusions, preserves prizes and attendance, and keeps revisions monotonic',async()=>{
 const f=fixture();await f.draw(0);await f.draw(0);const before=structuredClone(f.event);
 const command={action:'reset',confirmed:true,expectedRevision:2,requestId:'reset-results'};
 const state=await f.call(command);
 assert.deepEqual(state.winners,[]);assert.deepEqual(state.history,[]);assert.equal(state.remainingCount,8);
 assert.deepEqual(state.prizes,before.lottery.prizes);assert.deepEqual(f.event.attendees,before.attendees);assert.equal(state.revision,3);
 assert.equal((await f.call(command)).revision,state.revision);
 await assert.rejects(f.draw(0,2),{code:'aborted'});
 const next=await f.draw(0);assert.equal(next.winners.length,1);
 await assert.rejects(f.call(command),{code:'aborted'});assert.equal(f.event.lottery.winners.length,1);
});
test('reset requires explicit confirmation, current revision and active admin at commit',async()=>{
 const f=fixture();await f.draw(0);const before=structuredClone(f.event);
 const command={action:'reset',expectedRevision:1,requestId:'reset-results'};
 for(const confirmed of [undefined,false,'true'])await assert.rejects(f.call({...command,confirmed}),{code:'invalid-argument'});
 await assert.rejects(f.call({...command,confirmed:true,expectedRevision:0}),{code:'aborted'});
 assert.deepEqual(f.event,before);
 f.before(event=>{event.staff.admin.active=false;});
 await assert.rejects(f.call({...command,confirmed:true}),{code:'permission-denied'});assert.equal(f.event.lottery.winners.length,1);
});

test('existing five-prize draws expand without changing saved prizes or winners',async()=>{
 const f=fixture();await f.draw(0);f.event.lottery.prizes=['One','Two','Three','Four','Five'];
 const before=structuredClone(f.event.lottery);const state=await f.call();
 assert.equal(state.prizes.length,8);assert.deepEqual(state.prizes.slice(0,5),before.prizes);
 assert.equal(new Set(state.prizes).size,8);assert.deepEqual(state.winners,before.winners);
 await f.draw(1);assert.equal(f.event.lottery.prizes.length,8);
});
test('lottery operators can view, draw and redraw but cannot manage prizes or clear results',async()=>{
 const f=fixture();f.event.staff.admin.role='lottery_operator';
 const state=await f.call();assert.equal(state.prizes.length,8);assert.equal(state.canManagePrizes,false);
 const initial=await f.draw(0);const replacement=await f.draw(0);
 assert.notEqual(initial.winners[0].ticketNumber,replacement.winners[0].ticketNumber);
 const before=structuredClone(f.event);
 await assert.rejects(f.call({action:'prizes',prizes:state.prizes,expectedRevision:2,requestId:'operator-prizes'}),{code:'permission-denied'});
 await assert.rejects(f.call({action:'reset',confirmed:true,expectedRevision:2,requestId:'operator-reset'}),{code:'permission-denied'});
 assert.deepEqual(f.event,before);
});
test('admin settings capability is rechecked when an admin becomes a lottery operator before commit',async()=>{
 for(const action of ['prizes','reset']){
  const f=fixture();const state=await f.call();assert.equal(state.canManagePrizes,true);
  f.before(event=>{event.staff.admin.role='lottery_operator';});
  await assert.rejects(f.call({action,prizes:state.prizes,confirmed:true,expectedRevision:0,requestId:'downgraded-admin'}),{code:'permission-denied'});
  assert.equal(f.event.lottery,undefined);
 }
});
test('inactive or revoked lottery operators cannot read or mutate lottery state',async()=>{
 const f=fixture();f.event.staff.admin={active:false,role:'lottery_operator'};
 await assert.rejects(f.call(),{code:'permission-denied'});
 f.event.staff.admin.active=true;f.before(event=>{event.staff.admin.role='staff';});
 await assert.rejects(f.draw(0),{code:'permission-denied'});assert.equal(f.event.lottery,undefined);
});
test('drawer can draw and redraw but cannot edit prizes or reset',async()=>{
 const f=fixture();f.event.staff.admin.role='lottery_drawer';
 const initial=await f.call();assert.equal(initial.canManagePrizes,false);
 const result=await f.draw(0);assert.equal(result.winners.length,1);assert.equal(result.presentation.slot,0);
 const replacement=await f.draw(0);
 assert.notEqual(replacement.winners[0].ticketNumber,result.winners[0].ticketNumber);
 assert.equal(replacement.history[1].replacedWinner.ticketNumber,result.winners[0].ticketNumber);
 assert.ok(!replacement.previewTickets.includes(result.winners[0].ticketNumber));
 await assert.rejects(f.call({action:'prizes',prizes:initial.prizes,expectedRevision:1,requestId:'drawer-settings'}),{code:'permission-denied'});
 await assert.rejects(f.call({action:'reset',confirmed:true,expectedRevision:1,requestId:'drawer-reset'}),{code:'permission-denied'});
 assert.equal((await f.draw(1)).winners.length,2);
});
test('shared presentation locks all further mutations until reveal and same-request retry stays idempotent',async()=>{
 const f=fixture();f.freeze();const first=await f.draw(0,0,'remote-trigger');
 assert.equal(first.presentation.id,'remote-trigger');assert.equal(first.presentation.revealAt-first.serverTime,10000);
 const retry=await f.draw(0,0,'remote-trigger');assert.equal(retry.revision,1);
 await assert.rejects(f.draw(1,1),{code:'failed-precondition'});
 await assert.rejects(f.call({action:'reset',confirmed:true,expectedRevision:1,requestId:'early-reset'}),{code:'failed-precondition'});
 f.advance(9999);await assert.rejects(f.draw(1,1),{code:'failed-precondition'});
 f.advance(1);assert.equal((await f.draw(1,1)).winners.length,2);
});
test('all screens receive the same presentation and a legacy lottery has none',async()=>{
 const f=fixture();f.freeze();assert.equal((await f.call()).presentation,null);
 const first=await f.draw(0);f.advance(3000);const screen=await f.call();
 assert.deepEqual(screen.presentation,first.presentation);assert.equal(screen.presentation.revealAt-screen.serverTime,7000);
 assert.deepEqual(screen.winners,first.winners);
});
test('revoked drawer permission is checked again at transaction commit',async()=>{
 const f=fixture();f.event.staff.admin.role='lottery_drawer';await f.draw(0);f.before(event=>{event.staff.admin.active=false;});
 await assert.rejects(f.draw(0),{code:'permission-denied'});
});

let blacklistSequence=0;
const saveBlacklist=(f,tickets,revision=f.event.lottery?.revision||0)=>f.call({action:'blacklist',blacklistedTickets:tickets,expectedRevision:revision,requestId:`blacklist-${++blacklistSequence}`});
test('blacklist normalizes tickets, filters draws and previews, and survives reset',async()=>{
 const f=fixture({A:attendee('001'),B:attendee('abc'),C:attendee('1')});
 let s=await saveBlacklist(f,[' 001 ','ABC','abc']);assert.deepEqual(s.blacklistedTickets,['001','ABC']);assert.equal(s.blacklistedCount,2);assert.deepEqual(s.previewTickets,['1']);
 s=await f.draw(0);assert.equal(s.winners[0].ticketNumber,'1');await assert.rejects(f.draw(0),{code:'failed-precondition'});
 s=await f.call({action:'reset',confirmed:true,expectedRevision:s.revision,requestId:'reset-blacklist'});assert.deepEqual(s.blacklistedTickets,['001','ABC']);assert.deepEqual(s.previewTickets,['1']);
 s=await saveBlacklist(f,[]);assert.equal(s.remainingCount,3);
});
test('blacklist is admin-only including commit-time revocation and stale saves',async()=>{
 for(const role of ['lottery_operator','lottery_drawer']){const f=fixture();await saveBlacklist(f,['000']);f.event.staff.admin.role=role;assert.equal((await f.call()).blacklistedTickets,undefined);await assert.rejects(saveBlacklist(f,[]),{code:'permission-denied'});}
 const f=fixture();await saveBlacklist(f,['000']);await assert.rejects(saveBlacklist(f,['001'],0),{code:'aborted'});
 f.before(e=>{e.staff.admin.role='lottery_operator';});await assert.rejects(saveBlacklist(f,[]),{code:'permission-denied'});
});
test('blacklist validates input and protects reveal and winner history',async()=>{
 const f=fixture();for(const tickets of [null,'001',[1],[''],['x'.repeat(65)],Array(10001).fill('1')])await assert.rejects(saveBlacklist(f,tickets),{code:'invalid-argument'});
 f.freeze();let s=await f.draw(0);await assert.rejects(saveBlacklist(f,['001']),{code:'failed-precondition'});f.advance(10001);
 const winner=s.winners[0];s=await saveBlacklist(f,[winner.ticketNumber]);assert.deepEqual(s.winners[0],winner);
 s=await saveBlacklist(f,[]);assert.ok(!s.previewTickets.includes(winner.ticketNumber));
});
