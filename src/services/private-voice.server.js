import { VOICE_BUCKET, MAX_VOICE_BYTES, voicePath, validateVoiceBlob } from "./private-voice-storage.js";

export function createPrivateVoiceReader(client,owner){
  if(!client?.storage)throw new TypeError("User-scoped storage client required");
  return Object.freeze({
    async read(recordingId){
      const path=voicePath(owner,recordingId);
      const result=await client.storage.from(VOICE_BUCKET).download(path);
      if(result?.error)throw new Error("Private recording unavailable");
      validateVoiceBlob(result?.data);
      return result.data;
    },
    async remove(recordingId){
      const path=voicePath(owner,recordingId);
      const result=await client.storage.from(VOICE_BUCKET).remove([path]);
      if(result?.error||!Array.isArray(result?.data)||result.data.length!==1)throw new Error("Recording cleanup could not be confirmed");
    }
  });
}

export function createOpenAIVoiceTranscriber({enabled=false,apiKey,model,fetchImpl,makeSignal,makeFormData}={}){
  if(enabled!==true)throw new Error("Independent transcription is disabled");
  if(typeof apiKey!=="string"||!apiKey.trim()||typeof model!=="string"||!model.trim()||typeof fetchImpl!=="function"||typeof makeSignal!=="function"||typeof makeFormData!=="function")throw new Error("Transcription provider configuration missing");
  return Object.freeze({
    async transcribe(blob){
      validateVoiceBlob(blob);
      const bytes=new Uint8Array(await blob.arrayBuffer());
      if(bytes.length!==blob.size||bytes.length<4||bytes[0]!==0x1a||bytes[1]!==0x45||bytes[2]!==0xdf||bytes[3]!==0xa3)throw new Error("Invalid WebM recording");
      const form=makeFormData();
      form.append("file",blob,"capture.webm");
      form.append("model",model);
      form.append("response_format","json");
      const response=await fetchImpl("https://api.openai.com/v1/audio/transcriptions",{method:"POST",redirect:"error",headers:{Authorization:"Bearer "+apiKey},body:form,signal:makeSignal()});
      if(!response.ok)throw Object.assign(new Error("Transcription provider request failed"),{status:response.status});
      const payload=await response.json();
      if(typeof payload?.text!=="string"||payload.text.length>40000)throw new Error("Invalid transcription response");
      return payload.text.trim();
    }
  });
}

export async function transcribePrivateRecording({reader,transcriber,reserveUsage,owner,recordingId,consented=false}={}){
  voicePath(owner,recordingId);
  if(consented!==true)throw new Error("Transcription requires explicit consent");
  if(typeof reserveUsage!=="function")throw new Error("Durable transcription usage gate required");
  if(typeof reader?.read!=="function"||typeof reader?.remove!=="function"||typeof transcriber?.transcribe!=="function")throw new TypeError("Transcription services required");
  const reservation=await reserveUsage({owner,recordingId,operation:"voice_transcription",maxBytes:MAX_VOICE_BYTES});
  if(reservation?.allowed!==true)throw new Error("Transcription is unavailable within the configured usage limit");
  const blob=await reader.read(recordingId);
  let text;
  let failed=false;
  try{text=await transcriber.transcribe(blob);}
  catch{failed=true;}
  let cleanupPending=false;
  try{await reader.remove(recordingId);}catch{cleanupPending=true;}
  if(failed)throw Object.assign(new Error("Transcription failed"),{cleanupPending});
  return {text,cleanupPending};
}
