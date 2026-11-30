const {randomInt}=require('node:crypto');
const {isAdmin}=require('./import-data');
const DEFAULT_PRIZES=['Fifth prize','Fourth prize','Third prize','Second prize','Grand prize'];
const ticketOf=attendee=>typeof attendee?.ticketNumber==='string'?attendee.ticketNumber.trim():'';
const ticketKey=ticket=>ticket.toUpperCase();

function stateOf(event) {
 const saved=event.lottery||{};
 return {revision:saved.revision||0,prizes:saved.prizes||DEFAULT_PRIZES,
  winners:saved.winners||[],history:saved.history||[],lastRequest:saved.lastRequest||null};
}
function viewOf(event) {
 const state=stateOf(event),counts=new Map();
 const entries=Object.entries(event.attendees||{});
 for(const [,attendee] of entries){const key=ticketKey(ticketOf(attendee));if(key)counts.set(key,(counts.get(key)||0)+1);}
 const present=entries.filter(([,a])=>a?.registrationStatus==='attending'&&a?.attendance?.status==='present');
 const eligible=present.filter(([,a])=>{const ticket=ticketOf(a);return ticket&&counts.get(ticketKey(ticket))===1;});
 const usedIds=new Set(state.history.map(h=>h.winner.employeeId));
 const usedTickets=new Set(state.history.map(h=>ticketKey(h.winner.ticketNumber)));
 const remaining=eligible.filter(([id,a])=>!usedIds.has(id)&&!usedTickets.has(ticketKey(ticketOf(a))));
 return {state,remaining,response:{revision:state.revision,prizes:state.prizes,winners:state.winners,history:state.history,
  eligibleCount:eligible.length,remainingCount:remaining.length,excludedCount:present.length-eligible.length,
  previewTickets:remaining.map(([,a])=>ticketOf(a))}};
}
function createLotteryHandler(db,HttpsError,allowedEvents) {
 return async request=>{
  const fail=(code,message)=>{throw new HttpsError(code,message);};
  if(!request.auth)fail('unauthenticated','Sign in as an event administrator.');
  const {eventId,action,slot,expectedRevision,requestId}=request.data||{};
  if(!allowedEvents.has(eventId)||!['state','draw','prizes','reset'].includes(action))fail('invalid-argument','Invalid event or lottery action.');
  if(action!=='state'&&(!Number.isSafeInteger(expectedRevision)||expectedRevision<0||typeof requestId!=='string'||!/^[-\w]{8,80}$/.test(requestId)))fail('invalid-argument','A valid draw revision and request ID are required.');
  if(action==='draw'&&(!Number.isInteger(slot)||slot<0||slot>=5))fail('invalid-argument','Select a prize from 1 to 5.');
  if(action==='reset'&&request.data.confirmed!==true)fail('invalid-argument','Confirm that you want to clear all draw results.');
  let prizes;
  if(action==='prizes'){
   prizes=request.data.prizes;
   if(!Array.isArray(prizes)||prizes.length!==5||prizes.some(p=>typeof p!=='string'||!p.trim()||p.trim().length>48))fail('invalid-argument','Enter five prize names, each between 1 and 48 characters.');
   prizes=prizes.map(p=>p.trim());
   if(new Set(prizes.map(p=>p.toLowerCase())).size!==5)fail('invalid-argument','Each prize must have a different name.');
  }
  const uid=request.auth.uid,eventRef=db.ref(`events/${eventId}`);
  const initial=(await eventRef.get()).val();
  if(!isAdmin(initial?.staff?.[uid]))fail('permission-denied','Active event administrator access is required.');
  if(action==='state')return viewOf(initial).response;
  let problem;
  const transaction=await eventRef.transaction(event=>{
   problem=undefined;
   if(!event)return event; // Admin SDK can first invoke with an empty local cache.
   const reject=(code,message)=>{problem={code,message};return undefined;};
   if(!isAdmin(event.staff?.[uid]))return reject('permission-denied','Administrator access has been revoked.');
   const {state,remaining}=viewOf(event);
   // A response can be lost after commit. Retrying the same command must not draw again.
   const previous=state.history.find(h=>h.requestId===requestId)||state.lastRequest;
   if(previous?.requestId===requestId){
    if(previous.by!==uid||previous.action!==action||(action==='draw'&&previous.slot!==slot))return reject('invalid-argument','Request ID was already used for a different command.');
    return event;
   }
   if(state.revision!==expectedRevision)return reject('aborted','The draw changed on another screen. Review the latest results before trying again.');
   const at=Date.now();
   if(action==='prizes'){
    if(state.winners.some((_,i)=>prizes[i]!==state.prizes[i]))return reject('failed-precondition','Prize names are locked once a winner has been drawn.');
    state.prizes=prizes;
   }else if(action==='reset'){
    state.winners=[];
    state.history=[];
   }else{
    if(slot>state.winners.length)return reject('failed-precondition','Draw the prizes in order.');
    if(!remaining.length)return reject('failed-precondition','No eligible tickets remain. Check attendance and ticket numbers before drawing again.');
    const [employeeId,attendee]=remaining[randomInt(remaining.length)];
    const winner={employeeId,ticketNumber:ticketOf(attendee),at,by:uid};
    const replacedWinner=state.winners[slot]||null;
    state.winners[slot]=winner;
    state.history.push({action,requestId,slot,prize:state.prizes[slot],winner,replacedWinner,
     reason:replacedWinner?'did-not-come-forward':'initial-draw',at,by:uid});
   }
   state.revision++;
   state.lastRequest={requestId,action,by:uid,at};
   return {...event,lottery:state};
  },undefined,false);
  if(problem)fail(problem.code,problem.message);
  if(!transaction.committed)fail('aborted','The draw could not be saved. Refresh the results before trying again.');
  return viewOf(transaction.snapshot.val()).response;
 };
}
module.exports={createLotteryHandler};
