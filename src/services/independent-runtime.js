// Independent composition, not yet selected by the live application.
// The caller supplies the installed, pinned Supabase SDK createClient export.
import { createEntityService } from "./entity-contract.js";
import { createSupabaseEntities } from "./supabase-entities.js";
import { createSupabaseSessionService, verifyRequestIdentity } from "./supabase-auth.js";
import { createSupabaseBrowserClient, createSupabaseRequestClient } from "./supabase-clients.js";
import { createSupabaseAccountFlows } from "./supabase-account-flows.js";
import { createIndependentExportReader, exportPersonalRecords } from "./personal-export.js";
import { createPrivateVoiceStorage } from "./private-voice-storage.js";

export function createIndependentBrowserRuntime(createClient, config, navigation = {}) {
  if (typeof window === "undefined") throw new Error("Browser runtime cannot be instantiated on the server");
  const client = createSupabaseBrowserClient(createClient, config);
  const sessionService = createSupabaseSessionService(client, navigation);
  return Object.freeze({
    sessionService,
    accountFlows: createSupabaseAccountFlows(client, sessionService, navigation),
    voiceStorage: createPrivateVoiceStorage(client, sessionService, () => globalThis.crypto.randomUUID()),
    entityService: createEntityService(createSupabaseEntities(client)),
    // Expose only the current session token for same-origin RPC transport.
    // Server endpoints must independently verify it before accessing records.
    async getAccessToken() {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      return data?.session?.access_token ?? null;
    },
  });
}

export async function createIndependentRequestRuntime(createClient, config, authorization, options = {}) {
  const client = createSupabaseRequestClient(createClient, config, authorization);
  const user = await verifyRequestIdentity(client, authorization, options);
  const entityService = createEntityService(createSupabaseEntities(client));
  return Object.freeze({
    user, entityService,
    exportPersonalRecords: () => exportPersonalRecords({
      owner: user.id,
      readPage: createIndependentExportReader(entityService),
      verifyOwner: async () => (await verifyRequestIdentity(client, authorization, options)).id,
    }),
  });
}
