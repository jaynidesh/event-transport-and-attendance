const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const Module=require('node:module');
const path=require('node:path');
const filename=path.resolve('src/app/services/attendee-csv.ts');
const loaded=new Module(filename,module);
loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,filename);
const {attendeeCsv}=loaded.exports;
test('exports all eligible attendees beyond dashboard limit, with UTC timestamps',()=>{
 const rows=Array.from({length:151},(_,i)=>({employeeId:String(i),registrationStatus:'attending',attendance:{status:'present',checkedInAt:1700000000000}}));
 rows.push({employeeId:'EXCLUDED',registrationStatus:'not_attending'});
 const csv=attendeeCsv(rows);
 assert.ok(csv.startsWith('\uFEFF'));assert.equal(csv.split('\r\n').length,153);
 assert.ok(csv.includes('2023-11-14T22:13:20.000Z'));assert.ok(!csv.includes('EXCLUDED'));
});
test('escapes CSV fields, neutralizes formulas and defaults missing attendance',()=>{
 const csv=attendeeCsv([{employeeId:'=1+1',ticketNumber:'a,"b"\nc',registrationStatus:'attending'}]);
 assert.ok(csv.includes('"\'=1+1"'));assert.ok(csv.includes('"a,""b""\nc"'));assert.ok(csv.includes('"pending"'));
});
test('exports numeric and missing identifiers without throwing and preserves zero and leading zeros',()=>{
 const csv=attendeeCsv([
  {employeeId:1234,ticketNumber:5678,registrationStatus:'attending'},
  {employeeId:0,ticketNumber:0,registrationStatus:'attending'},
  {employeeId:null,ticketNumber:null,registrationStatus:'attending'},
  {registrationStatus:'attending'},
  {employeeId:'001',ticketNumber:'0002',registrationStatus:'attending'},
 ]);
 assert.ok(csv.includes('"1234","5678","attending","pending",""'));
 assert.ok(csv.includes('"0","0","attending","pending",""'));
 assert.equal(csv.split('\r\n').filter(line=>line==='"","","attending","pending",""').length,2);
 assert.ok(csv.includes('"001","0002","attending","pending",""'));
});
