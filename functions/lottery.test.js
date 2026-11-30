const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createLotteryHandler}=require('./lottery');
class HttpsError extends Error {constructor(code,message){super(message);this.code=code;}}
const attendee=(ticketNumber,status='present',registrationStatus='attending')=>({ticketNumber,registrationStatus,attendance:{status}});
function fixture(attendees=Object.fromEntries(Array.from({length:8},(_,i)=>['E'+i,attendee(String(i).padStart(3,'0'))]))) {
 let event={staff:{admin:{active:true,role:'admin'}},attendees,settings:{eventName:'EOY'}};
 let hook=()=>{};
 const db={ref:()=>({get:async()=>({val:()=>structuredClone(event)}),transaction:async fn=>{
  hook(event);const next=fn(structuredClone(event));
  if(next===undefined)return {committed:false,snapshot:{val:()=>structuredClone(event)}};
  event=next;return {committed:true,snapshot:{val:()=>structuredClone(event)}};
 }})};
 const handler=createLotteryHandler(db,HttpsError,new Set(['eoy2026']));
 let sequence=0;
 return {get event(){return event;},before(fn){hook=fn;},handler,
  call(data={}){return handler({auth:{uid:'admin'},data:{eventId:'eoy2026',action:'state',...data}});},
  draw(slot,revision=event.lottery?.revision||0,id){return this.call({action:'draw',slot,expectedRevision:revision,requestId:id||`request-${++sequence}`});}
 };
}
test('only present registered attendees with nonblank globally unique tickets enter; leading zeros survive',async()=>{
 const f=fixture({A:attendee('001'),B:attendee('2','pending'),C:attendee('3','absent'),D:attendee('4','present','not_attending'),E:attendee(''),F:attendee('dup'),G:attendee('dup','absent')});
 const state=await f.call();assert.equal(state.eligibleCount,1);assert.equal(state.remainingCount,1);assert.equal(state.excludedCount,2);
 assert.deepEqual(state.previewTickets,['001']);const result=await f.draw(0);assert.equal(result.winners[0].ticketNumber,'001');assert.equal(result.winners[0].employeeId,'A');
});
test('five sequential draws produce distinct winners; sixth and skipped slots fail',async()=>{
 const f=fixture();await assert.rejects(f.draw(1),{code:'failed-precondition'});
 let state;for(let i=0;i<5;i++)state=await f.draw(i);
 assert.equal(new Set(state.winners.map(w=>w.employeeId)).size,5);assert.equal(new Set(state.winners.map(w=>w.ticketNumber)).size,5);
 assert.equal(state.history.length,5);await assert.rejects(f.draw(5),{code:'invalid-argument'});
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
 const retried=await f.draw(0,0,'same-request');assert.deepEqual(retried,first);assert.equal(f.event.lottery.history.length,1);
});
test('anonymous, non-admin, inactive and invalid event requests are rejected',async()=>{
 const f=fixture();await assert.rejects(f.handler({data:{eventId:'eoy2026',action:'state'}}),{code:'unauthenticated'});
 f.event.staff.admin.role='staff';await assert.rejects(f.call(),{code:'permission-denied'});
 f.event.staff.admin.role='admin';f.event.staff.admin.active=false;await assert.rejects(f.call(),{code:'permission-denied'});
 await assert.rejects(f.call({eventId:'wrong'}),{code:'invalid-argument'});
});
test('transaction rechecks attendance and admin role, preserving unrelated event fields',async()=>{
 const f=fixture({A:attendee('001'),B:attendee('002')});f.before(event=>{event.attendees.A.attendance.status='absent';});
 const state=await f.draw(0);assert.equal(state.winners[0].ticketNumber,'002');assert.equal(f.event.settings.eventName,'EOY');
 f.before(event=>{event.staff.admin.active=false;});await assert.rejects(f.draw(0),{code:'permission-denied'});assert.equal(f.event.lottery.history.length,1);
});
test('pending prizes can be renamed with unique nonblank names; completed prizes are locked',async()=>{
 const f=fixture();const names=['A','B','C','D','E'];await f.call({action:'prizes',prizes:names,expectedRevision:0,requestId:'prize-settings'});
 await f.draw(0);await assert.rejects(f.call({action:'prizes',prizes:['Changed','B','C','D','E'],expectedRevision:2,requestId:'prize-settings-2'}),{code:'failed-precondition'});
 for(const prizes of [['A'],['A','A','C','D','E'],['A',' ','C','D','E']])await assert.rejects(f.call({action:'prizes',prizes,expectedRevision:2,requestId:'prize-settings-3'}),{code:'invalid-argument'});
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
 assert.deepEqual(await f.call(command),state);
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
