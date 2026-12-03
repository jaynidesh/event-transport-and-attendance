const {randomInt}=require('node:crypto');
const isLotteryAdmin=staff=>staff?.active===true&&staff.role==='admin';
const canManageLottery=staff=>staff?.active===true&&['admin','lottery_operator','lottery_drawer'].includes(staff.role);
const DEFAULT_PRIZES=['Eighth prize','Seventh prize','Sixth prize','Fifth prize','Fourth prize','Third prize','Second prize','Grand prize'];
const ticketOf=attendee=>typeof attendee?.ticketNumber==='string'?attendee.ticketNumber.trim():'';
const {ticketKey,isBlacklisted}=require('./lottery-eligibility');

function stateOf(event) {
 const saved=event.lottery||{};
 const prizes=saved.prizes?[...saved.prizes]:[...DEFAULT_PRIZES];
 // Keep existing slots and winners in place when expanding an older draw.
 while(prizes.length<DEFAULT_PRIZES.length){
  let name=`Prize ${prizes.length+1}`;
  while(prizes.some(p=>p.toLowerCase()===name.toLowerCase()))name+=' (new)';
  prizes.push(name);
 }
 return {revision:saved.revision||0,prizes,blacklistedTickets:saved.blacklistedTickets||[],
  winners:saved.winners||[],history:saved.history||[],lastRequest:saved.lastRequest||null,presentation:saved.presentation||null};
}
function viewOf(event,uid,serverTime=Date.now()) {
 const state=stateOf(event),counts=new Map();
 const entries=Object.entries(event.attendees||{});
 for(const [,attendee] of entries){const key=ticketKey(ticketOf(attendee));if(key)counts.set(key,(counts.get(key)||0)+1);}
 const eligible=entries.filter(([,a])=>{const ticket=ticketOf(a);return ticket&&counts.get(ticketKey(ticket))===1&&!isBlacklisted(ticket,state.blacklistedTickets);});
 const blacklistedCount=entries.filter(([,a])=>isBlacklisted(ticketOf(a),state.blacklistedTickets)).length;
 const invalidCount=entries.filter(([,a])=>!ticketOf(a)||counts.get(ticketKey(ticketOf(a)))!==1).length;
 const usedIds=new Set(state.history.map(h=>h.winner.employeeId));
 const usedTickets=new Set(state.history.map(h=>ticketKey(h.winner.ticketNumber)));
 const remaining=eligible.filter(([id,a])=>!usedIds.has(id)&&!usedTickets.has(ticketKey(ticketOf(a))));
 return {state,remaining,response:{serverTime,presentation:state.presentation,canManagePrizes:isLotteryAdmin(event.staff?.[uid]),revision:state.revision,prizes:state.prizes,winners:state.winners,history:state.history,
  eligibleCount:eligible.length,remainingCount:remaining.length,excludedCount:invalidCount,blacklistedCount,
  ...(isLotteryAdmin(event.staff?.[uid])?{blacklistedTickets:state.blacklistedTickets}:{}),
  previewTickets:remaining.map(([,a])=>ticketOf(a))}};
}
function createLotteryHandler(db,HttpsError,allowedEvents,{now=Date.now}={}) {
 return async request=>{
  const fail=(code,message)=>{throw new HttpsError(code,message);};
  if(!request.auth)fail('unauthenticated','Sign in with lottery access.');
  const {eventId,action,slot,expectedRevision,requestId}=request.data||{};
  if(!allowedEvents.has(eventId)||!['state','draw','prizes','reset','blacklist'].includes(action))fail('invalid-argument','Invalid event or lottery action.');
  if(action!=='state'&&(!Number.isSafeInteger(expectedRevision)||expectedRevision<0||typeof requestId!=='string'||!/^[-\w]{8,80}$/.test(requestId)))fail('invalid-argument','A valid draw revision and request ID are required.');
  if(action==='draw'&&(!Number.isInteger(slot)||slot<0||slot>=DEFAULT_PRIZES.length))fail('invalid-argument','Select a prize from 1 to 8.');
  if(action==='reset'&&request.data.confirmed!==true)fail('invalid-argument','Confirm that you want to clear all draw results.');
  let blacklistedTickets;
  if(action==='blacklist'){
   const tickets=request.data.blacklistedTickets;
   if(!Array.isArray(tickets)||tickets.length>10000||tickets.some(t=>typeof t!=='string'||!t.trim()||t.length>64))fail('invalid-argument','Enter up to 10,000 ticket numbers, each between 1 and 64 characters.');
   blacklistedTickets=[...new Set(tickets.map(ticketKey))];
  }
  let prizes;
  if(action==='prizes'){
   prizes=request.data.prizes;
   if(!Array.isArray(prizes)||prizes.length!==DEFAULT_PRIZES.length||prizes.some(p=>typeof p!=='string'||!p.trim()||p.trim().length>48))fail('invalid-argument','Enter eight prize names, each between 1 and 48 characters.');
   prizes=prizes.map(p=>p.trim());
   if(new Set(prizes.map(p=>p.toLowerCase())).size!==DEFAULT_PRIZES.length)fail('invalid-argument','Each prize must have a different name.');
  }
  const uid=request.auth.uid,eventRef=db.ref(`events/${eventId}`);
  const initial=(await eventRef.get()).val();
  if(!canManageLottery(initial?.staff?.[uid]))fail('permission-denied','Active lottery access is required.');
  const needsAdmin=action==='prizes'||action==='reset'||action==='blacklist';
  if(needsAdmin&&!isLotteryAdmin(initial?.staff?.[uid]))fail('permission-denied','Only administrators can change prize settings or clear results.');
  if(action==='state')return viewOf(initial,uid,now()).response;
  let problem;
  const transaction=await eventRef.transaction(event=>{
   problem=undefined;
   if(!event)return event; // Admin SDK can first invoke with an empty local cache.
   const reject=(code,message)=>{problem={code,message};return undefined;};
   if(!canManageLottery(event.staff?.[uid]))return reject('permission-denied','Lottery access has been revoked.');
   if(needsAdmin&&!isLotteryAdmin(event.staff?.[uid]))return reject('permission-denied','Administrator access is required to change prize settings or clear results.');
   const {state,remaining}=viewOf(event);
   // A response can be lost after commit. Retrying the same command must not draw again.
   const previous=state.history.find(h=>h.requestId===requestId)||state.lastRequest;
   if(previous?.requestId===requestId){
    if(previous.by!==uid||previous.action!==action||(action==='draw'&&previous.slot!==slot))return reject('invalid-argument','Request ID was already used for a different command.');
    return event;
   }
   if(state.revision!==expectedRevision)return reject('aborted','The draw changed on another screen. Review the latest results before trying again.');
   const at=now();
   if(state.presentation?.revealAt>at)return reject('failed-precondition','A draw is being revealed. Wait for it to finish before continuing.');
   if(action==='blacklist'){
    state.blacklistedTickets=blacklistedTickets;
   }else if(action==='prizes'){
    if(state.winners.some((_,i)=>prizes[i]!==state.prizes[i]))return reject('failed-precondition','Prize names are locked once a winner has been drawn.');
    state.prizes=prizes;
   }else if(action==='reset'){
    state.winners=[];
    state.history=[];
    state.presentation=null;
   }else{
    if(slot>state.winners.length)return reject('failed-precondition','Draw the prizes in order.');
    if(!remaining.length)return reject('failed-precondition','No eligible tickets remain. Check ticket numbers before drawing again.');
    const [employeeId,attendee]=remaining[randomInt(remaining.length)];
    const winner={employeeId,ticketNumber:ticketOf(attendee),at,by:uid};
    const replacedWinner=state.winners[slot]||null;
    state.winners[slot]=winner;
    state.presentation={id:requestId,slot,startedAt:at,revealAt:at+10000};
    state.history.push({action,requestId,slot,prize:state.prizes[slot],winner,replacedWinner,
     reason:replacedWinner?'did-not-come-forward':'initial-draw',at,by:uid});
   }
   state.revision++;
   state.lastRequest={requestId,action,by:uid,at};
   return {...event,lottery:state};
  },undefined,false);
  if(problem)fail(problem.code,problem.message);
  if(!transaction.committed)fail('aborted','The draw could not be saved. Refresh the results before trying again.');
  return viewOf(transaction.snapshot.val(),uid,now()).response;
 };
}
module.exports={createLotteryHandler};
