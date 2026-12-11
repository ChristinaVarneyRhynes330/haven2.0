import test from "node:test";
import { createBase44TextProvider, validateJsonShape, readResponseJson, createOpenAITextProvider } from "../src/services/text-ai.server.js";

function createMockChecks() {
 const schema={type:"object",properties:{reply:{type:"string"},actions:{type:"array",items:{type:"object",properties:{title:{type:"string"}},required:["title"]}}},required:["reply","actions"]};
 const request={prompt:"Return JSON",response_json_schema:schema};
 const reply={reply:"Example",actions:[{title:"Review"}]};
 const completed={status:"completed",output:[{type:"message",role:"assistant",content:[{type:"output_text",text:JSON.stringify(reply)}]}]};
 const config={enabled:true,apiKey:"synthetic-test-key",model:"test-model",makeSignal:()=>undefined};
 const check=(condition,message)=>{if(!condition)throw new Error(message);};
 async function rejects(fn){try{await fn();}catch{return;}throw new Error("Expected rejection");}
 return [
 ["Base44 provider passes original request unchanged",async()=>{let received;const p=createBase44TextProvider(()=>({asServiceRole:{integrations:{Core:{InvokeLLM:x=>{received=x;return reply;}}}}}));check(await p.generateJson(request)===reply&&received===request,"Request changed");}],
 ["Independent AI disabled without explicit enablement",()=>rejects(()=>createOpenAITextProvider({...config,enabled:false}))],
 ["Configured request uses fixed endpoint, no storage, and schema",async()=>{let sent;const p=createOpenAITextProvider({...config,fetchImpl:async(...args)=>{sent=args;return {ok:true,json:async()=>completed};}});const result=await p.generateJson(request);const body=JSON.parse(sent[1].body);check(sent[0]==="https://api.openai.com/v1/responses"&&body.store===false&&body.text.format.type==="json_schema"&&sent[1].redirect==="error"&&result.reply===reply.reply,"Unexpected request or result");}],
 ["Incomplete responses rejected",()=>rejects(()=>readResponseJson({...completed,status:"incomplete"},schema))],
 ["Refusal is not interpreted as a task",()=>rejects(()=>readResponseJson({status:"completed",output:[{type:"message",role:"assistant",content:[{type:"refusal",refusal:"no"}]}]},schema))],
 ["Invalid nested schema rejected",()=>rejects(()=>validateJsonShape({reply:"hi",actions:[{title:2}]},schema))],
 ["Missing required response field rejected",()=>rejects(()=>validateJsonShape({reply:"hi"},schema))],
 ["HTTP failure does not expose provider response body",async()=>{const p=createOpenAITextProvider({...config,fetchImpl:async()=>({ok:false,status:429,json:()=>{throw Error("must not read");}})});try{await p.generateJson(request);}catch(e){check(e.status===429&&e.message==="AI provider request failed","Unsafe error");return;}throw Error("Expected error");}]
 ];
}
for (const [name, fn] of createMockChecks()) test(name, fn);
