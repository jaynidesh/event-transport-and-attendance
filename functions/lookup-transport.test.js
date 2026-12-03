const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),Module=require('node:module');
const filename=require('node:path').resolve(__dirname,'index.js');
function lookupFor(attendee,blacklist=[]){
 const loaded=new Module(filename,module);
 const db={ref(path){
  if(path.endsWith('/lottery/blacklistedTickets'))return {get:async()=>({val:()=>blacklist})};
  if(path.startsWith('lookupRateLimits/'))return {transaction:async()=>({committed:true})};
  if(path.endsWith('/attendees/4444'))return {get:async()=>({val:()=>attendee})};
  if(path.endsWith('/attendees/EMP4444'))return {get:async()=>({val:()=>null})};
  if(path.endsWith('/attendees'))return {orderByChild(){return this;},equalTo(){return this;},limitToFirst(){return this;},get:async()=>({forEach(){}})};
  throw new Error(`Unexpected database path: ${path}`);
 }};
 loaded.require=id=>{
  if(id==='firebase-functions/v2/https')return {onCall:(_options,handler)=>handler,HttpsError:class extends Error{constructor(code,message){super(message);this.code=code;}}};
  if(id==='firebase-admin/database')return {getDatabase:()=>db};
  if(id==='firebase-admin/app')return {initializeApp(){}};
  return Module.createRequire(filename)(id);
 };
 loaded._compile(fs.readFileSync(filename,'utf8'),filename);
 return ()=>loaded.exports.lookupTransport({data:{employeeId:'4444',eventId:'eoy2026'},rawRequest:{headers:{},ip:'127.0.0.1'}});
}
test('matched attendee without transport can retrieve their lottery ticket',async()=>{
 const result=await lookupFor({ticketNumber:'004444'})();
 assert.deepEqual(result,{employeeId:'4444',ticketNumber:'004444',transport:{},lotteryEligible:true});
});
test('unknown ticket remains not found',async()=>{
 await assert.rejects(lookupFor(null)(),{code:'not-found'});
});
test('matched attendee retains assigned transport',async()=>{
 const transport={pickup:{point:'Test pickup'}};
 assert.deepEqual((await lookupFor({ticketNumber:'4444',transport})()).transport,transport);
});

test('blacklisted stored ticket keeps transport when searched by employee ID',async()=>{
 const transport={pickup:{point:'Pickup'}};
 const result=await lookupFor({ticketNumber:'004444',transport},['004444'])();
 assert.equal(result.lotteryEligible,false);assert.deepEqual(result.transport,transport);assert.equal(result.blacklistedTickets,undefined);
 assert.equal((await lookupFor({ticketNumber:'004444'},['4444'])()).lotteryEligible,true);
 assert.equal((await lookupFor({})()).lotteryEligible,false);
});
