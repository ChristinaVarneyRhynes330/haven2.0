import test from "node:test";
import { createBase44VoiceStorage } from "../src/services/voice-storage-contract.js";
import { createBase44VoiceTranscriber } from "../src/services/voice-transcription.server.js";

function voiceChecks() {
 const check=x=>{if(!x)throw Error("Unexpected voice operation");};
 const calls=[];
 const file={name:"test.webm"};
 const storage=createBase44VoiceStorage({
   UploadPrivateFile:async x=>{calls.push(["upload",x]);return {file_uri:"fixture-private"};},
   CreateFileSignedUrl:async x=>{calls.push(["sign",x]);return {signed_url:"https://example.test/synthetic"};}
 });
 const transcriber=createBase44VoiceTranscriber(()=>({asServiceRole:{integrations:{Core:{TranscribeAudio:async x=>{calls.push(["transcribe",x]);return "Example";}}}}}));
 return [
 ["private upload precedes signing and transcription",async()=>{const input=await storage.prepareRecording(file);check(await transcriber.transcribe(input)==="Example");check(JSON.stringify(calls)===JSON.stringify([["upload",{file}],["sign",{file_uri:"fixture-private"}],["transcribe",{audio_url:"https://example.test/synthetic"}]]));}],
 ["upload failure prevents signing",async()=>{const bad=createBase44VoiceStorage({UploadPrivateFile:async()=>{throw Error("Upload failed");},CreateFileSignedUrl:async()=>{throw Error("Should not sign");}});try{await bad.prepareRecording(file);}catch(e){check(e.message==="Upload failed");return;}throw Error("Expected upload failure");}]
 ];
}
for(const [name,fn] of voiceChecks())test(name,fn);
