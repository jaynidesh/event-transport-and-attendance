const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module'),path=require('node:path');
const helperFile=path.resolve('src/app/services/lottery-presentation.ts'),helper=new Module(helperFile,module);
helper._compile(ts.transpileModule(fs.readFileSync(helperFile,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,helperFile);
const file=path.resolve('src/app/pages/lottery/lottery-control.page.ts'),loaded=new Module(file,module);
loaded.require=id=>id==='@angular/core'?{Component:()=>target=>target}:id==='../../services/lottery-presentation'?helper.exports:{};
loaded._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,experimentalDecorators:true}}).outputText,file);
const {LotteryControlPage}=loaded.exports;
const base=()=>({revision:0,canManagePrizes:false,prizes:['A','B','C','D','E','F','G','H'],winners:[],history:[],eligibleCount:2,remainingCount:2,excludedCount:0,previewTickets:['001','002'],presentation:null,serverTime:1000});
const active=()=>({...base(),revision:1,winners:[{ticketNumber:'001'}],remainingCount:1,receivedAt:Date.now(),presentation:{id:'remote',slot:0,startedAt:1000,revealAt:11000}});
function page(request){const p=new LotteryControlPage({request},{});p.state=base();return p;}
test('remote controller starts only the next prize and blocks rapid clicks and the reveal period',async()=>{
 let resolve;const calls=[],p=page(command=>{calls.push(command);return new Promise(done=>{resolve=done;});});
 const draw=p.draw();await p.draw();assert.equal(calls.length,1);assert.equal(calls[0].slot,0);assert.equal(calls[0].expectedRevision,0);
 resolve(active());await draw;assert.equal(p.revealing,true);assert.equal(p.canDraw,false);await p.draw();assert.equal(calls.length,1);
});
test('controller reconciles a lost draw response without drawing twice',async()=>{
 const calls=[],p=page(async command=>{calls.push(command.action);if(command.action==='draw')throw new Error('Lost response');return active();});
 await p.draw();assert.deepEqual(calls,['draw','state']);assert.equal(p.state.winners.length,1);assert.equal(p.canDraw,false);assert.match(p.error,/Lost response/);
});
test('controller blocks exhausted and completed draws',async()=>{
 const p=page(()=>{throw new Error('Must not submit');});p.state.remainingCount=0;await p.draw();
 p.state.remainingCount=2;p.state.winners=Array.from({length:8},()=>({ticketNumber:'001'}));await p.draw();assert.equal(p.canDraw,false);
});
test('late responses after navigation cannot change controller state',async()=>{
 let resolve;const p=page(()=>new Promise(done=>{resolve=done;}));const read=p.refresh();p.ngOnDestroy();resolve(active());await read;assert.equal(p.state.revision,0);
});
test('drawer redraw confirms the selected winner and preserves the requested slot and revision',async()=>{
 const calls=[],p=page(async command=>{calls.push(command);return active();});
 p.state={...base(),revision:8,winners:Array.from({length:8},(_,i)=>({ticketNumber:String(i)}))};
 let message='';global.confirm=text=>{message=text;return true;};
 await p.redraw(3);assert.equal(calls.length,1);assert.equal(calls[0].slot,3);assert.equal(calls[0].expectedRevision,8);assert.match(message,/ticket 3/i);assert.match(message,/D/);
});
test('cancelled redraw and redraw during reveal or an exhausted pool never submit',async()=>{
 const p=page(()=>{throw new Error('Must not submit');});p.state={...base(),winners:[{ticketNumber:'001'}]};
 global.confirm=()=>false;await p.redraw(0);
 global.confirm=()=>{throw new Error('Must not prompt');};p.state=active();await p.redraw(0);
 p.state={...base(),remainingCount:0,winners:[{ticketNumber:'001'}]};await p.redraw(0);
});
test('controller winner list hides a pending replacement until the shared reveal',()=>{
 const p=page(async()=>base()),oldWinner={ticketNumber:'099'},newWinner={ticketNumber:'001'};
 p.state={...active(),history:[{requestId:'remote',slot:0,winner:newWinner,replacedWinner:oldWinner}]};
 assert.equal(p.visibleWinners[0].ticketNumber,'099');
 p.state.serverTime=11000;assert.equal(p.visibleWinners[0].ticketNumber,'001');
});
