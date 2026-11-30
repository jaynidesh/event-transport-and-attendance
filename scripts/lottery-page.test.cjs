const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module');
const filename=require('node:path').resolve('src/app/pages/lottery/lottery.page.ts');
const loaded=new Module(filename,module);
// Only Angular decorators and browser APIs are substituted; exercise the real page methods.
loaded.require=id=>id==='@angular/core'?{Component:()=>target=>target,ViewChild:()=>()=>{}}:{};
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
