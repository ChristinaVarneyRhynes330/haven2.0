// Server-only compatibility provider. Replace before independent activation.
export function createBase44VoiceTranscriber(getBase44) {
  if(typeof getBase44!=="function")throw new TypeError("Transcription provider required");
  return Object.freeze({
    transcribe({file_url}) {
      return getBase44().asServiceRole.integrations.Core.TranscribeAudio({audio_url:file_url});
    }
  });
}
