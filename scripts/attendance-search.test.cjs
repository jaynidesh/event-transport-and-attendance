const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module');
const filename=require('node:path').resolve('src/app/pages/dashboard.page.ts');
const loaded=new Module(filename,module);
// Load the real dashboard getter without connecting to Firebase or rendering Angular.
loaded.require=id=>id==='@angular/core'?{Component:()=>target=>target}:id==='./dashboard/pull-refresh'?{PullRefresh:class{}}:{};
loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,experimentalDecorators:true}}).outputText,filename);
const {DashboardPage}=loaded.exports;
const row=(employeeId,ticketNumber,status='pending',registrationStatus='attending')=>({employeeId,ticketNumber,registrationStatus,attendance:{status}});
function search(rows,query,status='pending'){
 const page=new DashboardPage({}, {}, {});page.attendees=rows;page.query=query;page.activeAttendanceStatus=status;
 return page.attendanceGroups[0].attendees;
}
test('attendance search handles numeric employee IDs and numeric ticket numbers including zero',()=>{
 const a=row(1234,5678),b=row('OTHER',0);
 assert.deepEqual(search([a,b],'1234'),[a]);assert.deepEqual(search([a,b],'5678'),[a]);assert.deepEqual(search([a,b],'0'),[b]);
});
test('attendance search handles missing IDs and preserves case-insensitive strings and leading zeros',()=>{
 const missing=row(null,undefined),a=row('AbC','0012');
 assert.deepEqual(search([missing,a],' ABC '),[a]);assert.deepEqual(search([missing,a],'0012'),[a]);assert.deepEqual(search([missing,a],'null'),[]);
 assert.equal(a.ticketNumber,'0012');assert.equal(a.employeeId,'AbC');
});
test('search retains registration filtering and the selected attendance group',()=>{
 const present=row(1234,1234,'present'),pending=row('1235','1235'),excluded=row('1236','1236','present','not_attending');
 assert.deepEqual(search([present,pending,excluded],'123','present'),[present]);assert.deepEqual(search([present,pending,excluded],''),[pending]);
});
