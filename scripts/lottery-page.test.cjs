const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module');
const filename=require('node:path').resolve('src/app/pages/lottery/lottery.page.ts');
const helperFile=require('node:path').resolve('src/app/services/lottery-presentation.ts');
const helper=new Module(helperFile,module);
helper._compile(ts.transpileModule(fs.readFileSync(helperFile,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,helperFile);
const loaded=new Module(filename,module);
// Only Angular decorators and browser APIs are substituted; exercise the real page methods.
loaded.require=id=>id==='@angular/core'?{Component:()=>target=>target,ViewChild:()=>()=>{},Input:()=>()=>{}}:id==='../../services/lottery-presentation'?helper.exports:{};
loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,experimentalDecorators:true}}).outputText,filename);
const {LotteryPage}=loaded.exports;
const base=()=>({canManagePrizes:true,revision:0,prizes:['A','B','C','D','E','F','G','H'],winners:[],history:[],eligibleCount:2,remainingCount:2,excludedCount:0,previewTickets:['001','002']});
const winner={employeeId:'E1',ticketNumber:'001',at:1,by:'admin'};
const drawn=()=>({...base(),revision:1,winners:[winner],history:[{slot:0}],remainingCount:1,previewTickets:['002']});
global.window={matchMedia:()=>({matches:true})};
global.document={hidden:false,fullscreenElement:null};
global.confirm=()=>true;
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};};
function page(request){const p=new LotteryPage({request});p.state=base();p.loading=false;p.drawStage={nativeElement:{}};return p;}
test('rapid draw clicks issue one command and reveal the saved zero-prefixed winner',async()=>{
 const pending=deferred(),calls=[];const p=page(command=>{calls.push(command);return pending.promise;});
 const first=p.draw(0);await p.draw(0);assert.equal(calls.length,1);assert.equal(p.busy,true);
 pending.resolve(drawn());await first;assert.equal(p.displayTicket,'001');assert.equal(p.busy,false);assert.equal(p.state.revision,1);
});
test('lost draw response refreshes saved results without issuing another draw',async()=>{
 const calls=[];const p=page(async command=>{calls.push(command.action);if(command.action==='draw')throw new Error('Network interrupted');return drawn();});
 await p.draw(0);assert.deepEqual(calls,['draw','state']);assert.equal(p.displayTicket,'001');assert.match(p.actionError,/Network interrupted/);assert.equal(p.busy,false);
});
test('failed refresh disables draw controls until a successful refresh',async()=>{
 let fail=true;const p=page(async()=>{if(fail)throw new Error('Offline');return base();});
 await p.refresh();assert.equal(p.canDraw,false);fail=false;await p.refresh();assert.equal(p.canDraw,true);
});
test('old polling response cannot overwrite a newly committed draw',async()=>{
 const pending=deferred();const p=page(command=>command.action==='state'?pending.promise:Promise.resolve(drawn()));
 const refresh=p.refresh();await p.draw(0);pending.resolve(base());await refresh;assert.equal(p.state.revision,1);assert.equal(p.displayTicket,'001');
});
test('navigation away cancels timers and ignores a late draw response',async()=>{
 const pending=deferred();const p=page(()=>pending.promise);const operation=p.draw(0);p.ngOnDestroy();pending.resolve(drawn());await operation;assert.equal(p.state.revision,0);assert.equal(p.resolveReveal,undefined);
});
test('redraw confirmation can be cancelled without changing the prize',async()=>{
 const p=page(()=>{throw new Error('Must not call backend');});p.state=drawn();global.confirm=()=>false;
 try{await p.draw(0);assert.equal(p.state.winners[0].ticketNumber,'001');assert.equal(p.busy,false);}finally{global.confirm=()=>true;}
});
test('clear results cancellation does not call the backend',async()=>{
 const p=page(()=>{throw new Error('Must not call backend');});p.state=drawn();global.confirm=()=>false;
 try{await p.clearResults();assert.equal(p.state.winners.length,1);assert.equal(p.busy,false);}finally{global.confirm=()=>true;}
});
test('confirmed clear uses the settings revision and refreshes the prize board',async()=>{
 const calls=[];const p=page(async command=>{calls.push(command);return {...base(),revision:2};});
 p.state=drawn();p.settingsRevision=1;p.editing=true;p.displayTicket='001';
 await p.clearResults();assert.equal(calls.length,1);assert.equal(calls[0].action,'reset');assert.equal(calls[0].confirmed,true);assert.equal(calls[0].expectedRevision,1);
 assert.equal(p.state.winners.length,0);assert.equal(p.displayTicket,'––––');assert.equal(p.editing,false);assert.equal(p.busy,false);
});
test('failed clear refreshes saved results and never retries a destructive command',async()=>{
 const calls=[];const p=page(async command=>{calls.push(command.action);if(command.action==='reset')throw new Error('Connection interrupted');return {...base(),revision:2};});
 p.state=drawn();p.settingsRevision=1;p.editing=true;
 await p.clearResults();assert.deepEqual(calls,['reset','state']);assert.equal(p.state.winners.length,0);assert.match(p.actionError,/Connection interrupted/);
});
test('eighth prize can be drawn and ninth prize is blocked',async()=>{
 const calls=[];const state={...base(),revision:7,winners:Array.from({length:7},(_,i)=>({...winner,ticketNumber:String(i)}))};
 const p=page(async command=>{calls.push(command);return {...state,revision:8,winners:[...state.winners,winner],history:[{slot:7}]};});
 p.state=state;await p.draw(7);assert.equal(calls.length,1);assert.equal(calls[0].slot,7);assert.equal(p.nextSlot,8);assert.match(p.stageLabel,/8 of 8/);
 await p.draw(8);assert.equal(calls.length,1);
});

test('lottery operators cannot open settings or submit settings and reset commands',async()=>{
 const p=page(()=>{throw new Error('Must not call backend');});p.state={...drawn(),canManagePrizes:false};
 p.prizeDialog={nativeElement:{showModal(){throw new Error('Must not open settings');}}};
 p.openPrizes();await p.savePrizes();await p.clearResults();assert.equal(p.editing,false);assert.equal(p.busy,false);
});

const pending=()=>({...drawn(),serverTime:1000,receivedAt:Date.now(),presentation:{id:'remote-1',slot:0,startedAt:1000,revealAt:11000},history:[{requestId:'remote-1',slot:0,winner,replacedWinner:null}]});
test('remote draw refresh animates before revealing the saved winner and never replays the same draw',async()=>{
 const state=pending(),p=page(async()=>state);
 try {
  const refresh=p.refresh();await Promise.resolve();
  assert.equal(p.busy,true);assert.equal(p.state.winners.length,0);assert.equal(p.state.history.length,0);assert.equal(p.displayTicket,'––––');
  p.resolveReveal();await refresh;assert.equal(p.displayTicket,'001');assert.equal(p.busy,false);assert.match(p.announcement,/winning ticket 001/);
  await p.refresh();assert.equal(p.busy,false);assert.equal(p.displayTicket,'001');
 } finally {p.ngOnDestroy();}
});
test('reconnecting during a draw hides its pending result; completed historical draws do not animate',async()=>{
 const state=pending(),p=page(async()=>state);p.state=null;
 try {
  const refresh=p.refresh();await Promise.resolve();assert.equal(p.state.winners.length,0);assert.equal(p.busy,true);
  p.resolveReveal();await refresh;
  const historical=page(async()=>({...state,serverTime:12000}));await historical.refresh();assert.equal(historical.busy,false);assert.equal(historical.displayTicket,'001');historical.ngOnDestroy();
 } finally {p.ngOnDestroy();}
});
test('replacement presentation keeps old winner on board until replacement reveal',async()=>{
 const old={...winner,ticketNumber:'099'};
 const state={...pending(),history:[{requestId:'initial',slot:0,winner:old,replacedWinner:null},{requestId:'remote-1',slot:0,winner,replacedWinner:old}]};
 const p=page(async()=>state);
 try{const refresh=p.refresh();await Promise.resolve();assert.equal(p.state.winners[0].ticketNumber,'099');assert.equal(p.state.history.length,1);p.resolveReveal();await refresh;assert.equal(p.state.winners[0].ticketNumber,'001');}finally{p.ngOnDestroy();}
});
test('server-relative reveal timing ignores device clock skew and accounts for locally elapsed time',()=>{
 const state={...pending(),receivedAt:100000};
 assert.equal(helper.exports.remainingRevealMs(state,103000),7000);
 assert.equal(helper.exports.remainingRevealMs(state,111000),0);
});
async function withPresentationTimers(run){
 const original={setTimeout,clearTimeout,setInterval,clearInterval};const jobs=new Map();let id=0;
 global.setTimeout=(fn,delay)=>{jobs.set(++id,{fn,delay,type:'timeout'});return id;};
 global.setInterval=(fn,delay)=>{jobs.set(++id,{fn,delay,type:'interval'});return id;};
 global.clearTimeout=global.clearInterval=key=>jobs.delete(key);
 try{await run(jobs);}finally{Object.assign(global,original);global.window.matchMedia=()=>({matches:true});}
}
test('normal-motion remote animation spins eligible tickets and reveals via the scheduled remaining-time callback',async()=>{
 await withPresentationTimers(async jobs=>{
  global.window.matchMedia=()=>({matches:false});
  const state={...pending(),serverTime:4000},p=page(async()=>state);
  try{
   const read=p.refresh();await Promise.resolve();
   const spin=[...jobs.values()].find(job=>job.type==='interval');assert.equal(spin.delay,85);spin.fn();assert.ok(['001','002'].includes(p.displayTicket));
   const reveal=[...jobs.values()].find(job=>job.type==='timeout');assert.ok(reveal.delay>6900&&reveal.delay<=7000);
   reveal.fn();await read;assert.equal(p.displayTicket,'001');assert.match(p.announcement,/winning ticket 001/);assert.equal(jobs.size,0);
  }finally{p.ngOnDestroy();}
 });
});
test('navigating away during an active remote animation clears timers without revealing',async()=>{
 await withPresentationTimers(async jobs=>{
  global.window.matchMedia=()=>({matches:false});const p=page(async()=>pending());
  const read=p.refresh();await Promise.resolve();assert.equal(p.busy,true);assert.equal(jobs.size,2);
  p.ngOnDestroy();await read;assert.equal(jobs.size,0);assert.equal(p.state.winners.length,0);assert.equal(p.displayTicket,'––––');
 });
});
test('blacklist editor preserves zeros, captures revision and prevents duplicate saves',async()=>{
 const pending=deferred(),calls=[];const p=page(command=>{calls.push(command);return pending.promise;});
 p.state.blacklistedTickets=['001'];p.openBlacklist();assert.equal(p.draftBlacklist,'001');p.draftBlacklist='001, abc\n002';
 const first=p.saveBlacklist();await p.saveBlacklist();assert.equal(calls.length,1);assert.deepEqual(calls[0].blacklistedTickets,['001','abc','002']);assert.equal(calls[0].expectedRevision,0);
 pending.resolve({...base(),revision:1,blacklistedTickets:['001','ABC','002']});await first;assert.equal(p.editing,false);
});
test('blacklist editor denies operators and retains draft on ordinary errors',async()=>{
 const p=page(async()=>{throw new Error('Offline');});p.state.canManagePrizes=false;p.openBlacklist();assert.equal(p.editing,false);
 p.state.canManagePrizes=true;p.openBlacklist();p.draftBlacklist='001';await p.saveBlacklist();assert.equal(p.draftBlacklist,'001');assert.equal(p.editing,true);assert.match(p.actionError,/Offline/);
});
test('stale blacklist save refreshes state and requires reopening settings',async()=>{
 const calls=[];const p=page(async command=>{calls.push(command.action);if(command.action==='blacklist')throw {code:'functions/aborted',message:'Changed'};return {...base(),revision:2,blacklistedTickets:['002']};});
 p.openBlacklist();p.draftBlacklist='001';await p.saveBlacklist();assert.deepEqual(calls,['blacklist','state']);assert.equal(p.editing,false);assert.equal(p.state.revision,2);p.openBlacklist();assert.equal(p.draftBlacklist,'002');assert.equal(p.blacklistRevision,2);
});

test('dashboard settings load without playing the draw presentation',async()=>{
 const state={...drawn(),presentation:{id:'active',slot:0,startedAt:Date.now(),revealAt:Date.now()+10000},serverTime:Date.now()};
 const p=page(async()=>state);p.settingsOnly=true;
 let presented=false;p.present=async()=>{presented=true;};
 await p.refresh();assert.equal(presented,false);assert.equal(p.state.revision,1);assert.equal(p.busy,false);
 p.drawStage=undefined;p.ngOnDestroy();
});
