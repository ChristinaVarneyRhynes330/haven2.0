export const VOICE_BUCKET = "haven-voice";
export const MAX_VOICE_BYTES = 5242880;

export function voicePath(owner,recordingId){
  const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if(typeof owner!=="string"||typeof recordingId!=="string"||!uuid.test(owner)||!uuid.test(recordingId))throw new Error("Invalid recording identity");
  return owner.toLowerCase()+"/"+recordingId.toLowerCase()+".webm";
}

export function validateVoiceBlob(blob){
  if(!blob||!Number.isInteger(blob.size)||blob.size<1||blob.size>MAX_VOICE_BYTES||typeof blob.type!=="string"||blob.type.toLowerCase().split(";")[0].trim()!=="audio/webm"||typeof blob.arrayBuffer!=="function")throw new Error("Recording must be nonempty WebM audio, no larger than 5 MiB");
}

export function createPrivateVoiceStorage(client,sessionService,randomId){
  if(!client?.storage||typeof sessionService?.resolve!=="function"||typeof randomId!=="function")throw new TypeError("Voice storage dependencies required");
  return Object.freeze({
    async prepareRecording(file,{consented=false}={}){
      if(consented!==true)throw new Error("Recording upload requires explicit consent");
      validateVoiceBlob(file);
      const identity=await sessionService.resolve();
      if(!identity?.user?.id||identity.error)throw new Error("Verified session required");
      const recordingId=randomId();
      const path=voicePath(identity.user.id,recordingId);
      const result=await client.storage.from(VOICE_BUCKET).upload(path,file,{contentType:"audio/webm",upsert:false,cacheControl:"0"});
      if(result?.error||result?.data?.path!==path)throw new Error("Private recording upload failed");
      return {recordingId:recordingId.toLowerCase()};
    }
  });
}
