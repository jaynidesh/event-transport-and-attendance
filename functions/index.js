const {isBlacklisted}=require('./lottery-eligibility');
const {findAttendee}=require('./lookup-attendee');
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {getDatabase}=require('firebase-admin/database');
const {initializeApp}=require('firebase-admin/app');
initializeApp();
const allowedEvents=new Set(['eoy2026']);
exports.getEventNotice=onCall({region:'us-central1',maxInstances:10,concurrency:20,invoker:'public'},async request=>{
 const eventId=request.data?.eventId;
 if(!allowedEvents.has(eventId))throw new HttpsError('invalid-argument','Invalid event.');
 const snapshot=await getDatabase().ref(`events/${eventId}/settings`).get();
 const settings=snapshot.val()||{};
 return {
  eventName:settings.eventName||'',
  emergencyContactName:settings.emergencyContactName||'',
  emergencyPhone:settings.emergencyPhone||'',
  departureNotice:settings.departureNotice||''
 };
});
const normalize=(id)=>typeof id==='string'?id.trim().toUpperCase():'';
exports.lookupTransport=onCall({region:'us-central1',maxInstances:10,concurrency:20,invoker:'public'},async request=>{
 const id=normalize(request.data?.employeeId),eventId=request.data?.eventId;
 if(!allowedEvents.has(eventId)||! /^[A-Z0-9_-]{1,40}$/.test(id))throw new HttpsError('invalid-argument','Invalid event, ticket number.');
 // IP-based shared quota, not an identity guarantee; combine with App Check and edge controls for production.
 const ip=(request.rawRequest.headers['x-forwarded-for']||request.rawRequest.ip||'unknown').toString().split(',')[0].trim().replace(/[^a-zA-Z0-9.:_-]/g,'_').slice(0,100);
 const crypto=require('node:crypto');const key=crypto.createHash('sha256').update(ip).digest('hex');
 const db=getDatabase();const bucket=Math.floor(Date.now()/60000);const quotaRef=db.ref(`lookupRateLimits/${key}/${bucket}`);
 const tx=await quotaRef.transaction(v=>v===null?1:(v>=15?undefined:v+1),undefined,false);
 if(!tx.committed)throw new HttpsError('resource-exhausted','Too many lookups. Try again later.');
 // These quota nodes must be periodically removed using a scheduled cleanup job or TTL process.
 const match=await findAttendee(id,
  async candidate=>(await db.ref(`events/${eventId}/attendees/${candidate}`).get()).val(),
  async()=>{
   const ticket=request.data.employeeId.trim();
   const snapshot=await db.ref(`events/${eventId}/attendees`).orderByChild('ticketNumber').equalTo(ticket).limitToFirst(2).get();
   const matches=[];snapshot.forEach(child=>{matches.push({id:child.key,attendee:child.val()});});return matches;
  }).catch(error=>{
   if(error.code==='ambiguous-ticket')throw new HttpsError('failed-precondition',error.message);
   throw error;
  });
 if(!match)throw new HttpsError('not-found','No transport assignment found for this ticket number.');
 const attendee=match.attendee;
 const blacklist=(await db.ref(`events/${eventId}/lottery/blacklistedTickets`).get()).val()||[];
 const lotteryEligible=typeof attendee.ticketNumber==='string'&&!!attendee.ticketNumber.trim()&&!isBlacklisted(attendee.ticketNumber,blacklist);
 return {employeeId:match.id,ticketNumber:attendee.ticketNumber||'',transport:attendee.transport||{},lotteryEligible};
});

const {createImportHandler}=require('./import-handler');
exports.importAttendees=onCall(
 {region:'us-central1',maxInstances:5,concurrency:10,timeoutSeconds:120,invoker:'public'},
 createImportHandler(getDatabase(),HttpsError,allowedEvents)
);

// Admin-only shared prize draw. The handler checks authorization on reads and at commit.
const {createLotteryHandler}=require('./lottery');
exports.lottery=onCall(
 {region:'us-central1',maxInstances:5,concurrency:10,timeoutSeconds:60,invoker:'public'},
 createLotteryHandler(getDatabase(),HttpsError,allowedEvents)
);
