import test from "node:test";
import { VOICE_BUCKET, MAX_VOICE_BYTES, createPrivateVoiceStorage } from "../src/services/private-voice-storage.js";
import { createPrivateVoiceReader, createOpenAIVoiceTranscriber, transcribePrivateRecording } from "../src/services/private-voice.server.js";

function voiceChecks(){
 const owner="11111111-1111-4111-8111-111111111111",recordingId="22222222-2222-4222-8222-222222222222";
 const blob={size:4,type:"audio/webm",arrayBuffer:async()=>new Uint8Array([0x1a,0x45,0xdf,0xa3]).buffer};
 const path=owner+"/"+recordingId+".webm";
 const check=x=>{if(!x)throw Error("Unexpected voice result");};
 const calls=[];
 const client={storage:{from:bucket=>{check(bucket===VOICE_BUCKET);return {upload:async(...a)=>{calls.push(["upload",...a]);return {data:{path},error:null};},download:async p=>{calls.push(["download",p]);return {data:blob,error:null};},remove:async p=>{calls.push(["remove",p]);return {data:[{name:recordingId+".webm"}],error:null};}};}}};
 const session={resolve:async()=>({user:{id:owner},error:null})};
 const reader=createPrivateVoiceReader(client,owner);
 async function rejects(fn){try{await fn();}catch{return;}throw Error("Expected rejection");}
 return [
 ["owner-scoped upload requires explicit consent and never upserts",async()=>{const s=createPrivateVoiceStorage(client,session,()=>recordingId);await rejects(()=>s.prepareRecording(blob));const out=await s.prepareRecording(blob,{consented:true});check(out.recordingId===recordingId&&calls.at(-1)[1]===path&&calls.at(-1)[3].upsert===false);}],
 ["invalid path and oversized recording rejected",async()=>{await rejects(()=>reader.read("https://external.test/audio"));await rejects(()=>createPrivateVoiceStorage(client,session,()=>recordingId).prepareRecording({...blob,size:MAX_VOICE_BYTES+1},{consented:true}));}],
 ["paid transcription disabled unless configured",()=>rejects(()=>createOpenAIVoiceTranscriber({}))],
 ["usage denial prevents recording retrieval and provider calls",async()=>{const n=calls.length;await rejects(()=>transcribePrivateRecording({reader,owner,recordingId,consented:true,reserveUsage:async()=>({allowed:false}),transcriber:{transcribe:()=>{throw Error("Must not invoke");}}}));check(calls.length===n);}],
 ["verified recording retrieved and deleted after processing",async()=>{const out=await transcribePrivateRecording({reader,owner,recordingId,consented:true,reserveUsage:async()=>({allowed:true}),transcriber:{transcribe:async b=>{check(b===blob);return "Example";}}});check(out.text==="Example"&&!out.cleanupPending&&calls.at(-2)[0]==="download"&&calls.at(-1)[0]==="remove");}],
 ["provider failure still attempts cleanup",async()=>{await rejects(()=>transcribePrivateRecording({reader,owner,recordingId,consented:true,reserveUsage:async()=>({allowed:true}),transcriber:{transcribe:async()=>{throw Error("Provider failure");}}}));check(calls.at(-1)[0]==="remove");}],
 ["cleanup failure is surfaced without retranscribing",async()=>{const out=await transcribePrivateRecording({reader:{read:async()=>blob,remove:async()=>{throw Error("Storage unavailable");}},owner,recordingId,consented:true,reserveUsage:async()=>({allowed:true}),transcriber:{transcribe:async()=>"Example"}});check(out.cleanupPending===true);}],
 ["independent provider posts bounded WebM to fixed endpoint",async()=>{const fields=[];let captured;const p=createOpenAIVoiceTranscriber({enabled:true,apiKey:"fixture",model:"fixture-model",makeSignal:()=>undefined,makeFormData:()=>({append:(...a)=>fields.push(a)}),fetchImpl:async(...a)=>{captured=a;return {ok:true,json:async()=>({text:" Example "})};}});check(await p.transcribe(blob)==="Example"&&captured[0]==="https://api.openai.com/v1/audio/transcriptions"&&captured[1].redirect==="error"&&fields[0][2]==="capture.webm");}]
 ];
}
for(const [name,fn] of voiceChecks())test(name,fn);
