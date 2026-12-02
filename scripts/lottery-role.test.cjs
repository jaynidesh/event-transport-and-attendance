const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),Module=require('node:module'),path=require('node:path');
function load(file,dependencies={}){
 const filename=path.resolve(file),loaded=new Module(filename,module);
 loaded.require=id=>{if(id in dependencies)return dependencies[id];throw new Error('Unexpected import '+id);};
 loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
 return loaded.exports;
}
const roles=()=>load('src/app/services/staff-access.ts');
test('lottery operators have a separate landing page and lottery access but no attendance or import access',()=>{
 const access=roles(),operator={active:true,role:'lottery_operator'};
 assert.equal(access.canAccessLottery(operator),true);assert.equal(access.canAccessAttendance(operator),false);
 assert.equal(access.staffLanding(operator),'/staff/lottery-home');
 assert.equal(access.loginDestination(operator,'import'),'/staff/lottery-home');
 assert.equal(access.loginDestination(operator,'lottery'),'/staff/lottery');
});
test('existing roles retain their access and inactive users get no protected destination',()=>{
 const access=roles();
 for(const role of ['admin','staff','moderator','checkin']){
  const user={active:true,role};assert.equal(access.canAccessAttendance(user),true);
  assert.equal(access.canAccessLottery(user),role==='admin');
  assert.equal(access.loginDestination(user,'import'),role==='admin'?'/staff/import':'/staff/dashboard');
 }
 assert.equal(access.canAccessLottery({active:false,role:'lottery_operator'}),false);
 assert.equal(access.staffLanding({active:false,role:'admin'}),'/staff/login');
 assert.equal(access.canAccessAttendance({active:true,role:'unknown'}),false);
});
// Evaluate the checked-in rules' expressions against a minimal snapshot interface.
// This covers authorization predicates; it does not substitute for emulator integration.
const rules=JSON.parse(fs.readFileSync('database.rules.json','utf8')).rules.events.$eventId.attendees;
function permitted(role,write=false,active=true){
 const data={events:{eoy2026:{staff:{user:{role,active}},attendees:{E1:{registrationStatus:'attending'}}}}};
 const snapshot=value=>({child:key=>snapshot(value?.[key]),val:()=>value,hasChildren:keys=>keys.every(key=>key in value),isString:()=>typeof value==='string'});
 return new Function('auth','root','newData','now','$eventId','$employeeId',`return (${write?rules.$employeeId.attendance['.write']:rules['.read']});`)(
  {uid:'user'},snapshot(data),snapshot({status:'present',checkedInBy:'user',checkedInAt:123}),123,'eoy2026','E1');
}
test('database rules deny attendee reads and attendance writes to lottery-only users',()=>{
 assert.equal(permitted('lottery_operator'),false);assert.equal(permitted('lottery_operator',true),false);
 for(const role of ['admin','staff','moderator','checkin']){assert.equal(permitted(role),true);assert.equal(permitted(role,true),true);}
 assert.equal(permitted('admin',false,false),false);assert.equal(permitted('admin',true,false),false);
});
function guardFixture(file,staff,user={uid:'user'}){
 const access=roles();
 const auth={currentUser:user,authStateReady:async()=>{}};
 const router={parseUrl:url=>url};
 return load(file,{
  '@angular/core':{inject:()=>router},'@angular/router':{},
  'firebase/database':{ref:(_db,path)=>path,get:async()=>({val:()=>staff})},
  './firebase':{auth,database:{}},'../../environments/environment':{environment:{eventId:'eoy2026'}},
  './staff-access':access,
 });
}
test('route guards redirect lottery operators away from attendance and imports while admitting their lottery pages',async()=>{
 const staff={active:true,role:'lottery_operator'};
 assert.equal(await guardFixture('src/app/services/staff.guard.ts',staff).staffGuard(),'/staff/lottery-home');
 assert.equal(await guardFixture('src/app/services/admin.guard.ts',staff).adminGuard({}, {url:'/staff/import'}),'/staff/lottery-home');
 const guard=guardFixture('src/app/services/lottery.guard.ts',staff).lotteryGuard;
 assert.equal(await guard({}, {url:'/staff/lottery'}),true);assert.equal(await guard({}, {url:'/staff/lottery-home'}),true);
});
test('lottery route guard requires login and denies other staff roles',async()=>{
 const anonymous=guardFixture('src/app/services/lottery.guard.ts',null,null).lotteryGuard;
 assert.equal(await anonymous({}, {url:'/staff/lottery'}),'/staff/login?returnUrl=lottery');
 for(const role of ['staff','moderator','checkin']){
  const guard=guardFixture('src/app/services/lottery.guard.ts',{active:true,role}).lotteryGuard;
  assert.equal(await guard({}, {url:'/staff/lottery'}),'/staff/dashboard');
 }
 const inactive=guardFixture('src/app/services/lottery.guard.ts',{active:false,role:'lottery_operator'}).lotteryGuard;
 assert.equal(await inactive({}, {url:'/staff/lottery'}),'/staff/login');
});
test('drawer login lands on controller, cannot access attendance/import, and display route redirects to controller',async()=>{
 const staff={active:true,role:'lottery_drawer'},access=roles();
 assert.equal(access.staffLanding(staff),'/staff/lottery-control');
 assert.equal(access.loginDestination(staff,'lottery'),'/staff/lottery-control');
 assert.equal(access.loginDestination(staff,'import'),'/staff/lottery-control');
 assert.equal(access.canAccessAttendance(staff),false);assert.equal(permitted('lottery_drawer'),false);assert.equal(permitted('lottery_drawer',true),false);
 assert.equal(await guardFixture('src/app/services/lottery.guard.ts',staff).lotteryGuard({}, {url:'/staff/lottery'}),'/staff/lottery-control');
 const guard=guardFixture('src/app/services/lottery.guard.ts',staff).lotteryControllerGuard;
 assert.equal(await guard({}, {url:'/staff/lottery-control'}),true);
 assert.equal(await guardFixture('src/app/services/lottery.guard.ts',{active:true,role:'lottery_operator'}).lotteryControllerGuard({}, {url:'/staff/lottery-control'}),'/staff/lottery-home');
});
