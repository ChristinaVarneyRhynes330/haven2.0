import test from "node:test";
import { createBase44ExportReader, createIndependentExportReader, exportPersonalRecords } from "../src/services/personal-export.js";

function exportChecks(){
 const check=(x,m="Unexpected result")=>{if(!x)throw Error(m);};
 const owner="fixture-owner";
 const verifyOwner=async()=>owner;
 const make=(id,created_by_id=owner)=>({id,created_by_id});
 const now=()=>"2026-01-01T00:00:00.000Z";
 async function rejects(fn,fragment){try{await fn();}catch(e){check(e.message.includes(fragment),e.message);return;}throw Error("Expected rejection");}
 return [
 ["all 15 entities and multiple pages including short nonfinal page",async()=>{const items=[make("a"),make("b"),make("c")];const out=await exportPersonalRecords({owner,verifyOwner,now,pageSize:2,readPage:async(name,_,limit,skip)=>name==="Task"?items.slice(skip,skip+1):name==="Profile"&&skip===0?[make("profile")]:[]});check(Object.keys(out.records).length===15&&out.counts.Task===3&&out.counts.Profile===1&&out.counts.LessonProgress===0);}],
 ["wrong-owner record fails entire export",()=>rejects(()=>exportPersonalRecords({owner,verifyOwner,readPage:async()=>[make("x","other")]}),"Unverified record ownership")],
 ["duplicate page does not silently loop or truncate",()=>rejects(()=>exportPersonalRecords({owner,verifyOwner,pageSize:1,readPage:async()=>[make("x")]}),"pagination repeated")],
 ["account change aborts before returning records",async()=>{let n=0;await rejects(()=>exportPersonalRecords({owner,verifyOwner:async()=>++n===1?owner:"other",readPage:async()=>[]}),"Account changed");}],
 ["invalid page and cap fail closed",async()=>{await rejects(()=>exportPersonalRecords({owner,verifyOwner,readPage:async()=>null}),"Invalid export page");await rejects(()=>exportPersonalRecords({owner,verifyOwner,maxRecords:1,readPage:async()=>[make("x"),make("y")]}),"exceeds browser limit");}],
 ["Base44 pagination uses positional SDK options and owner filter",async()=>{let args;const reader=createBase44ExportReader({entities:{Task:{filter:(...a)=>{args=a;return [];}}}});await reader("Task",owner,200,400);check(JSON.stringify(args)===JSON.stringify([{created_by_id:owner},"id",200,400]));}],
 ["Supabase reader uses scoped common service",async()=>{let args;const reader=createIndependentExportReader({filter:(...a)=>{args=a;return [];}});await reader("Task",owner,200,400);check(JSON.stringify(args)===JSON.stringify(["Task",{created_by_id:owner},{sort:"id",limit:200,skip:400}]));}]
 ];
}
for(const [name,fn] of exportChecks())test(name,fn);
