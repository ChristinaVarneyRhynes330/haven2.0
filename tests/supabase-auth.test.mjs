import test from "node:test";
import { parseBearer, verifyRequestIdentity, createSupabaseSessionService } from "../src/services/supabase-auth.js";

function check(condition,message) {if(!condition)throw new Error(message);}

async function rejectsCode(action,code) {try{await action();}catch(e){check(e.code===code,"Expected "+code+", got "+e.code);return;}throw new Error("Expected rejection");}

function fixture({user={id:"user-a",email:"a@example.test",user_metadata:{role:"admin"},app_metadata:{}},error=null,currentLevel="aal1",nextLevel="aal1"}={}) {
  const calls=[];
  const auth={
    async getUser(...args){calls.push(["getUser",...args]);return {data:{user},error};},
    mfa:{async getAuthenticatorAssuranceLevel(...args){calls.push(["aal",...args]);return {data:{currentLevel,nextLevel},error:null};}},
    async signInWithPassword(input){calls.push(["signIn",input]);return {data:{session:{access_token:"opaque"}},error:null};},
    async signUp(input){calls.push(["signUp",input]);return {data:{session:null},error:null};},
    async signOut(input){calls.push(["signOut",input]);return {error:null,data:null};},
  };
  return {client:{auth},calls};
}

async function runCases() {
  const results=[];
  async function run(name,fn){await fn();results.push(name);}
  await run("reject missing or malformed bearer",async()=>{const {client,calls}=fixture();for(const h of [null,"Bearer nope","Bearer a.b.c extra","Basic a.b.c"])await rejectsCode(()=>verifyRequestIdentity(client,h),"UNAUTHORIZED");check(calls.length===0,"Unverified request reached provider");});
  await run("validate server token with provider, ignore user-editable role",async()=>{const {client,calls}=fixture();const user=await verifyRequestIdentity(client,"Bearer a.b.c");check(user.id==="user-a"&&user.role==="user","Invalid identity");check(calls[0][1]==="a.b.c"&&calls[1][1]==="a.b.c","Token not verified");});
  await run("reject MFA bypass on server",async()=>{const {client}=fixture({nextLevel:"aal2"});await rejectsCode(()=>verifyRequestIdentity(client,"Bearer a.b.c"),"MFA_REQUIRED");});
  await run("reject anonymous provider user",async()=>{const {client}=fixture({user:{id:"anon",is_anonymous:true}});await rejectsCode(()=>verifyRequestIdentity(client,"Bearer a.b.c"),"UNAUTHORIZED");});
  await run("distinguish missing session and outage",async()=>{const {client}=fixture({error:{status:401}});check((await createSupabaseSessionService(client).resolve()).user===null,"Expected anonymous");const outage=fixture({error:{code:"UNAVAILABLE",status:503}});await rejectsCode(()=>createSupabaseSessionService(outage.client).resolve(),"UNAVAILABLE");});
  await run("block protected browser state until MFA",async()=>{const {client}=fixture({nextLevel:"aal2"});const state=await createSupabaseSessionService(client).signIn("a@example.test","example");check(state.user===null&&state.error.type==="mfa_required","MFA bypass");});
  await run("accept verified MFA session",async()=>{const {client}=fixture({currentLevel:"aal2",nextLevel:"aal2"});const state=await createSupabaseSessionService(client,{requireMfa:true}).resolve();check(state.user.id==="user-a","MFA session rejected");});
  await run("registration reports confirmation required",async()=>{const {client}=fixture();check((await createSupabaseSessionService(client).register("a@example.test","example")).confirmationRequired,"Unexpected auto login");});
  await run("signout scopes session and redirects after success",async()=>{const {client,calls}=fixture();let dest;await createSupabaseSessionService(client,{redirectAfterLogout:d=>dest=d}).logout("/login");check(calls[0][1].scope==="local"&&dest==="/login","Signout behavior mismatch");});
  return results;
}

test("independent auth provider scenarios", async () => { await runCases(); });
