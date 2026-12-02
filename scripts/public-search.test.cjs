const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module');
const filename=require('node:path').resolve('src/app/pages/public.page.ts');
const loaded=new Module(filename,module);
loaded.require=id=>id==='@angular/core'?{Component:()=>target=>target,ViewChild:()=>()=>{}}:{};
loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,experimentalDecorators:true}}).outputText,filename);
const {PublicPage}=loaded.exports;
test('public search blurs its input before awaiting the result',async()=>{
 let blurred=false,resolve;
 const page=new PublicPage({lookup:()=>{assert.equal(blurred,true);return new Promise(done=>{resolve=done;});}});
 page.id='001';page.ticketSearch={nativeElement:{blur(){blurred=true;}}};
 const pending=page.search();assert.equal(blurred,true);assert.equal(page.loading,true);
 resolve({employeeId:'001',ticketNumber:'001'});await pending;
 assert.equal(page.result.ticketNumber,'001');assert.equal(page.loading,false);
});
test('public search dismisses keyboard even when lookup fails',async()=>{
 let blurred=false;const page=new PublicPage({lookup:async()=>{throw {code:'functions/not-found'};}});
 page.id='001';page.ticketSearch={nativeElement:{blur(){blurred=true;}}};
 await page.search();assert.equal(blurred,true);assert.match(page.error,/No transport assignment/);assert.equal(page.loading,false);
});
test('public search keeps the lottery ticket when no transport is assigned',async()=>{
 const page=new PublicPage({lookup:async()=>({employeeId:'4444',ticketNumber:'004444',transport:{}})});
 page.id='4444';
 await page.search();
 assert.equal(page.result.ticketNumber,'004444');
 assert.match(page.error,/No transport assignment/);
 assert.equal(page.loading,false);
});
