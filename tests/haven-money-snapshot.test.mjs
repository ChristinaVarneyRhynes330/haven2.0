import test from "node:test";
import assert from "node:assert/strict";
import {parseMoney,buildSnapshot,decodeSnapshot,saveSnapshot,saveSnapshotAction} from "../src/components/haven/money-snapshot.js";
function fixture(){
  const db={Note:[],Task:[]};let seq=0;
  const service={
    async get(entity,id){return db[entity].find(r=>r.id===id)||null;},
    async filter(entity,query,{skip=0,limit=100}={}){return db[entity].filter(r=>Object.entries(query).every(([k,v])=>r[k]===v)).slice(skip,skip+limit);},
    async create(entity,row){const saved={...row,id:"id"+(++seq)};db[entity].push(saved);return saved;}
  };
  return {db,service};
}
function input(patch={}){return {asOf:"2026-12-15",through:"2026-12-22",available:"0",expected:"",expenses:[],complete:false,resources:"",...patch};}
test("exact cents and zero distinct from unknown",()=>{assert.equal(parseMoney("0"),0);assert.equal(parseMoney(""),null);assert.equal(parseMoney("10.09"),1009);assert.equal(parseMoney("0.01"),1);for(const v of ["-1","1.001","1e3","$5","1,000","Infinity"])assert.throws(()=>parseMoney(v));});
test("known gap excludes expected funds",()=>{const s=buildSnapshot(input({available:"20",expected:"500",expenses:[{name:"Food",amount:"30.01"}],complete:true}));assert.equal(s.knownGap,1001);assert.equal(s.remaining,-1001);assert.equal(s.exact,true);});
test("unknown expense and unconfirmed list never imply a final surplus",()=>{const s=buildSnapshot(input({available:"100",expenses:[{name:"Rent",amount:""}],complete:true}));assert.equal(s.exact,false);assert.equal(s.remaining,null);assert.equal(s.unknownCount,1);assert.equal(buildSnapshot(input({available:"100"})).remaining,null);assert.equal(buildSnapshot(input({available:"",complete:true})).knownGap,null);});
test("explicit empty expense list and zero are valid",()=>{const s=buildSnapshot(input({complete:true}));assert.equal(s.exact,true);assert.equal(s.remaining,0);});
test("date and expense validation",()=>{assert.throws(()=>buildSnapshot(input({asOf:"2026-02-30"})));assert.throws(()=>buildSnapshot(input({through:"2026-12-14"})));assert.throws(()=>buildSnapshot(input({expenses:[{name:"",amount:"2"}]})));assert.throws(()=>buildSnapshot(input({expenses:Array(31).fill({name:"Food",amount:"1"})})));});
test("saved snapshot round trips and does not create a task",async()=>{const f=fixture(),s=buildSnapshot(input({available:"0",expenses:[{name:"Food",amount:""}],resources:"Check pantry"}));const note=await saveSnapshot(f.service,s,"test-1");assert.deepEqual(decodeSnapshot(note),s);assert.equal(f.db.Task.length,0);assert.equal((await saveSnapshot(f.service,s,"test-1")).id,note.id);assert.equal(f.db.Note.length,1);await assert.rejects(()=>saveSnapshot(f.service,buildSnapshot(input({available:"5"})),"test-1"));});
test("explicit linked action is reusable and has no deadline",async()=>{const f=fixture(),note=await saveSnapshot(f.service,buildSnapshot(input()),"test-2");const a=await saveSnapshotAction(f.service,note.id,"Check one resource");assert.equal(a.record.due_date,undefined);assert.equal(a.record.status,"open");assert.equal(a.record.tags.includes("haven-pathway"),true);const b=await saveSnapshotAction(f.service,note.id,"Different request");assert.equal(b.reused,true);assert.equal(b.record.id,a.record.id);assert.equal(f.db.Task.length,1);});
test("action refuses missing or unrelated records",async()=>{const f=fixture();await assert.rejects(()=>saveSnapshotAction(f.service,"missing","Test"));const n=await f.service.create("Note",{title:"Unrelated",body:"{}"});await assert.rejects(()=>saveSnapshotAction(f.service,n.id,"Test"));assert.equal(f.db.Task.length,0);});
