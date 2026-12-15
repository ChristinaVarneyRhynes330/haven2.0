import test from "node:test";
import assert from "node:assert/strict";
import {buildFirstDay,saveFirstDay,FIRST_DAY_TAG} from "../src/components/haven/first-day.js";
const sample={title:"Name one immediate need",estimate_min:2,energy:"very_low",tags:["stability"]};
function fixture({failProfile=false}={}){
 const db={Profile:[],LifeArea:[],Task:[]};let seq=0,fail=failProfile;const writes=[];
 const service={
  async filter(entity,q,{limit=100,skip=0}={}){return db[entity].filter(row=>Object.entries(q).every(([k,v])=>row[k]===v)).slice(skip,skip+limit);},
  async create(entity,row){writes.push(entity);if(entity==="Profile"&&fail){fail=false;throw Error("interrupted");}const record={...row,id:String(++seq)};db[entity].push(record);return record;},
  async update(entity,id,patch){writes.push(entity);const row=db[entity].find(r=>r.id===id);Object.assign(row,patch);return row;}
 };
 return {db,writes,service};
}
test("first-day plan is optional and only permits known areas and rituals",()=>{
 const p=buildFirstDay({name:"  ",areaNames:["Home","Home","unknown"],ritualId:"unknown",task:{title:"x",estimate_min:200,energy:"very_low"}});
 assert.deepEqual(p.areas.map(a=>a.name),["Home"]);assert.equal(p.task,null);assert.equal(p.ritual,null);assert.equal(p.name,"");
});
test("confirmed setup persists area and action before completion, not an AI memory",async()=>{
 const f=fixture(),p=buildFirstDay({name:" A ",areaNames:["Home"],ritualId:"morning",task:sample});
 const r=await saveFirstDay(f.service,p);assert.deepEqual(f.writes,["LifeArea","Task","Profile"]);assert.equal(r.task.title,sample.title);assert.ok(r.task.tags.includes(FIRST_DAY_TAG));assert.equal(f.db.Profile[0].morning_flow_enabled,true);assert.equal(f.db.Profile[0].preferred_name,"A");assert.equal(f.db.Profile[0].onboarding_complete,true);assert.equal(r.task.due_date,undefined);
});
test("retry reuses saved records after an interrupted final profile write",async()=>{
 const f=fixture({failProfile:true}),p=buildFirstDay({areaNames:["Home"],task:sample});
 await assert.rejects(saveFirstDay(f.service,p),/interrupted/);
 await saveFirstDay(f.service,p);
 assert.equal(f.db.LifeArea.length,1);assert.equal(f.db.Task.length,1);assert.equal(f.db.Profile.length,1);
 const before=f.writes.length;assert.equal((await saveFirstDay(f.service,p)).alreadyComplete,true);assert.equal(f.writes.length,before);
});
test("archived area is not duplicated or reactivated; skipped choices stay skipped",async()=>{
 const f=fixture();f.db.LifeArea.push({id:"old",name:"HOME",archived:true,order:1});
 const r=await saveFirstDay(f.service,buildFirstDay({areaNames:["Home"]}));
 assert.equal(r.areas[0].state,"archived");assert.equal(f.db.LifeArea.length,1);assert.equal(f.db.Task.length,0);assert.equal(f.db.Profile[0].morning_flow_enabled,undefined);
});
test("ambiguous profile refuses to write",async()=>{
 const f=fixture();f.db.Profile.push({id:"a"},{id:"b"});
 await assert.rejects(saveFirstDay(f.service,buildFirstDay({task:sample})),/profile needs review/);assert.equal(f.writes.length,0);
});
