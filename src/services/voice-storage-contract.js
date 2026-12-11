// Existing provider compatibility: no new network or storage resources.
export function createBase44VoiceStorage(core) {
  if(!core)throw new TypeError("Voice storage provider required");
  return Object.freeze({
    async prepareRecording(file) {
      const {file_uri}=await core.UploadPrivateFile({file});
      const {signed_url}=await core.CreateFileSignedUrl({file_uri});
      return {file_url:signed_url};
    }
  });
}
