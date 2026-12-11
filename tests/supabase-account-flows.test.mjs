import test from "node:test";
import { createSupabaseAccountFlows } from "../src/services/supabase-account-flows.js";

function accountChecks() {
 const make=({level="aal2",next="aal2",factors=[{id:"factor-a",status:"verified"}]}={})=>{
   const calls=[];
   const ok=data=>({data,error:null});
   const client={auth:{
     getUser:async()=>ok({user:{id:"fixture-user"}}),
     exchangeCodeForSession:async code=>{calls.push(["exchange",code]);return ok({session:{access_token:"fixture"}});},
     mfa:{
       getAuthenticatorAssuranceLevel:async()=>ok({currentLevel:level,nextLevel:next}),
       enroll:async input=>{calls.push(["enroll",input]);return ok({id:"factor-b"});},
       challengeAndVerify:async input=>{calls.push(["verify",input]);return ok({});},
       listFactors:async()=>ok({all:factors}),
       unenroll:async input=>{calls.push(["remove",input]);return ok({});}
     }
   }};
   return {client,calls,session:{resolve:async()=>({user:{id:"fixture-user"},error:null})}};
 };
 const check=(x)=>{if(!x)throw Error("Unexpected result");};
 async function rejects(fn){try{await fn();}catch{return;}throw Error("Expected rejection");}
 return [
 ["valid callback code exchanges and resolves session",async()=>{const f=make();const p=createSupabaseAccountFlows(f.client,f.session);check((await p.exchangeCode("test-code-123")).user.id==="fixture-user"&&f.calls.length===1);}],
 ["malformed code rejected before exchange",async()=>{const f=make();await rejects(()=>createSupabaseAccountFlows(f.client,f.session).exchangeCode("https://bad.test"));check(f.calls.length===0);}],
 ["concurrent exchange rejected without duplicate provider call",async()=>{const f=make();const p=createSupabaseAccountFlows(f.client,f.session);const first=p.exchangeCode("test-code-123");await rejects(()=>p.exchangeCode("test-code-123"));await first;check(f.calls.length===1);}],
 ["unenrolled permanent user can start TOTP enrollment",async()=>{const f=make({level:"aal1",next:"aal1"});await createSupabaseAccountFlows(f.client,f.session).enrollAuthenticator();check(f.calls[0][1].factorType==="totp");}],
 ["existing factor requires MFA before adding another",async()=>{const f=make({level:"aal1",next:"aal2"});await rejects(()=>createSupabaseAccountFlows(f.client,f.session).enrollAuthenticator());check(f.calls.length===0);}],
 ["malformed authenticator code rejected",async()=>{const f=make();await rejects(()=>createSupabaseAccountFlows(f.client,f.session).confirmAuthenticator("factor-a","x"));check(f.calls.length===0);}],
 ["factor verification returns resolved session",async()=>{const f=make();check((await createSupabaseAccountFlows(f.client,f.session).confirmAuthenticator("factor-a","123456")).user.id==="fixture-user");check(f.calls[0][0]==="verify");}],
 ["factor removal requires explicit confirmation",async()=>{const f=make();await rejects(()=>createSupabaseAccountFlows(f.client,f.session).removeFactor("factor-a"));check(f.calls.length===0);}],
 ["required MFA preserves last verified factor",async()=>{const f=make();await rejects(()=>createSupabaseAccountFlows(f.client,f.session,{requireMfa:true}).removeFactor("factor-a",{confirmed:true}));check(f.calls.length===0);}],
 ["verified user may remove optional factor after confirmation",async()=>{const f=make();await createSupabaseAccountFlows(f.client,f.session).removeFactor("factor-a",{confirmed:true});check(f.calls[0][0]==="remove");}]
 ];
}
for(const [name,fn] of accountChecks())test(name,fn);
