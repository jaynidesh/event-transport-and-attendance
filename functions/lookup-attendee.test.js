const {test}=require('node:test');
const assert=require('node:assert/strict');
const {findAttendee}=require('./lookup-attendee');
function source(records){const reads=[];return {reads,read:async id=>{reads.push(id);return records[id]||null;}};}
test('numeric shorthand resolves EMP ID and preserves leading zeros',async()=>{
 const s=source({EMP001:{employeeId:'EMP001'}});
 assert.deepEqual(await findAttendee('001',s.read),{id:'EMP001',attendee:{employeeId:'EMP001'}});
 assert.deepEqual(s.reads,['001','EMP001']);
});
test('exact numeric IDs take priority over prefixed IDs',async()=>{
 const s=source({'001':{employeeId:'001'},EMP001:{employeeId:'EMP001'}});
 assert.equal((await findAttendee('001',s.read)).id,'001');assert.deepEqual(s.reads,['001']);
});
test('full IDs remain exact and nonexistent shorthand returns null',async()=>{
 const s=source({EMP001:{employeeId:'EMP001'}});
 assert.equal((await findAttendee('EMP001',s.read)).id,'EMP001');
 assert.equal(await findAttendee('002',s.read),null);
 assert.equal(await findAttendee('ABC001',s.read),null);
 assert.ok(!s.reads.includes('EMPABC001'));
});
test('ticket fallback returns the actual ticket number and preserves ticket zeros',async()=>{
 let searched;
 const result=await findAttendee('005001',async()=>null,async ticket=>{searched=ticket;return [{id:'EMP123',attendee:{employeeId:'EMP123',ticketNumber:'005001'}}];});
 assert.equal(searched,'005001');assert.equal(result.id,'EMP123');
});
test('duplicate tickets are rejected rather than selecting an arbitrary employee',async()=>{
 await assert.rejects(findAttendee('5001',async()=>null,async()=>[{id:'A'},{id:'B'}]),{code:'ambiguous-ticket'});
});
test('exact employee matches do not query tickets',async()=>{
 const result=await findAttendee('EMP001',async()=>({employeeId:'EMP001'}),async()=>{throw new Error('Unexpected ticket query');});
 assert.equal(result.id,'EMP001');
});
