// Server-only request composition. No paid provider is activated by importing this module.
import { createSupabaseRequestClient } from "./supabase-clients.js";
import { verifyRequestIdentity } from "./supabase-auth.js";
import { createPrivateVoiceReader, transcribePrivateRecording } from "./private-voice.server.js";

export async function transcribeIndependentVoiceRequest(createClient, config, authorization, input, services) {
  const client = createSupabaseRequestClient(createClient, config, authorization);
  const user = await verifyRequestIdentity(client, authorization);
  return transcribePrivateRecording({
    owner: user.id,
    recordingId: input?.recordingId,
    consented: input?.consented,
    reader: createPrivateVoiceReader(client, user.id),
    transcriber: services?.transcriber,
    reserveUsage: services?.reserveUsage,
  });
}
