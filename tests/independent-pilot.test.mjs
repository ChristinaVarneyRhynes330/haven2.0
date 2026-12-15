import test from "node:test";
import assert from "node:assert/strict";
import { assertPilotEnvironment, createLazyBindings } from "../src/independent/pilot-guard.js";
test("pilot requires explicit confirmation and loopback hostname",()=>{
 assert.doesNotThrow(()=>assertPilotEnvironment({hostname:"127.0.0.1",confirmed:"true"}));
 for(const hostname of ["example.test","localhost.example.test","127.0.0.1.example.test",undefined])assert.throws(()=>assertPilotEnvironment({hostname,confirmed:"true"}));
 assert.throws(()=>assertPilotEnvironment({hostname:"localhost",confirmed:"false"}));
});
test("SSR never initializes browser client or accesses records",async()=>{
 const b=createLazyBindings(()=>{throw Error("Must not initialize");},()=>false);
 assert.deepEqual(await b.sessionService.resolve(),{user:null,error:null});
 await assert.rejects(b.entityService.filter("Task"),/SSR/);
});
test("verified session gates existing entity operation arguments",async()=>{
 let called=[];
 const b=createLazyBindings(()=>({sessionService:{resolve:async()=>({user:{id:"test"},error:null})},entityService:{create:(...a)=>{called=a;return {id:"new"};}}}),()=>true);
 assert.deepEqual(await b.entityService.create("Task",{title:"test"}),{id:"new"});
 assert.deepEqual(called,["Task",{title:"test"}]);
});
test("anonymous or incomplete MFA session cannot read or write",async()=>{
 for(const state of [{user:null,error:null},{user:{id:"test"},error:{type:"mfa_required"}}]){
  const b=createLazyBindings(()=>({sessionService:{resolve:async()=>state},entityService:{create:()=>assert.fail("Must not write")}}),()=>true);
  await assert.rejects(b.entityService.create("Task",{}),/Verified session required/);
 }
});
test("pilot passes operations through the pinned scope, not the mutable provider",async()=>{
 let calls=[];
 const rt={sessionService:{resolve:async()=>({user:{id:"a"},error:null})},entityService:{create:()=>assert.fail("Mutable client used")}};
 const b=createLazyBindings(()=>rt,()=>true,async(actual,owner)=>{
   assert.equal(actual,rt);assert.equal(owner,"a");
   return {entityService:{create:(...a)=>{calls=a;return {id:"new"};}}};
 });
 assert.deepEqual(await b.entityService.create("Task",{title:"test"}),{id:"new"});
 assert.deepEqual(calls,["Task",{title:"test"}]);
});

test("multi-operation setup runs on one verified, token-pinned account",async()=>{
 const provider={create:()=>assert.fail("Mutable provider used")};const pinned={create:()=>({id:"saved"})};let scopes=0;
 const rt={sessionService:{resolve:async()=>({user:{id:"owner"},error:null})},entityService:provider};
 const b=createLazyBindings(()=>rt,()=>true,async(actual,id)=>{scopes++;assert.equal(actual,rt);assert.equal(id,"owner");return {entityService:pinned};});
 await assert.rejects(b.withUserScope("another",()=>assert.fail("Account mismatch")),/Account changed/);
 assert.deepEqual(await b.withUserScope("owner",async service=>{assert.equal(service,pinned);return service.create("Task",{});}),{id:"saved"});
 assert.equal(scopes,1);
});
