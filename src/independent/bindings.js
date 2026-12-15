import { createClient } from "@supabase/supabase-js";
import { createIndependentBrowserRuntime, createIndependentRequestRuntime } from "../services/independent-runtime.js";
import { openUserScope } from "./user-scope.js";
import { createInFlightVerifier, withReadDeadline } from "../lib/read-reliability.js";
import { createIndependentExportReader, exportPersonalRecords } from "../services/personal-export.js";
import { assertPilotEnvironment, createLazyBindings } from "./pilot-guard.js";
import { sanitizeReturnTo } from "../lib/authReturnTo.js";

const authPaths = new Set(["/login","/register","/mfa","/forgot-password","/reset-password"]);
const config = () => ({
  url: import.meta.env.VITE_SUPABASE_URL,
  publishableKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
});
let runtime;
export function getPilotRuntime() {
  if (typeof window === "undefined") throw new Error("Browser runtime cannot run on server");
  assertPilotEnvironment({hostname:window.location.hostname,confirmed:import.meta.env.VITE_HAVEN_DEV_PROJECT_CONFIRMED});
  if (runtime) return runtime;
  let client;
  runtime = createIndependentBrowserRuntime((...args) => (client = createClient(...args)), config(), {
    redirectToLogin: destination => window.location.replace("/login?returnTo=" + encodeURIComponent(sanitizeReturnTo(destination))),
    redirectAfterLogout: () => window.location.replace("/login"),
  });
  // Never call provider methods from the auth event callback. A full reload drops
  // all in-memory application records on account changes, including non-query hooks.
  let observed = false;
  let owner = null;
  client.auth.onAuthStateChange((event, session) => {
    const nextOwner = session?.user?.id ?? null;
    const changed = observed && nextOwner !== owner;
    observed = true;
    owner = nextOwner;
    if (event === "SIGNED_OUT" || changed) {
      try { window.localStorage.removeItem("lifeos-capture-draft"); } catch { /* storage may be unavailable */ }
      if (!authPaths.has(window.location.pathname)) window.location.replace("/login");
    }
  });
  return runtime;
}
const verifyToken = createInFlightVerifier(token => withReadDeadline(() => createIndependentRequestRuntime(createClient, config(), "Bearer " + token), 10000));
const scopeFor = (rt, expectedUserId) => openUserScope({
  expectedUserId,
  getToken: () => withReadDeadline(() => rt.getAccessToken(), 10000),
  verifyToken,
});
const lazy = createLazyBindings(getPilotRuntime, () => typeof window !== "undefined", scopeFor);
export const entityService = lazy.entityService;
export const sessionService = lazy.sessionService;
export const withUserScope = lazy.withUserScope;
export async function exportCurrentUserRecords(owner) {
  const {rt,user} = await lazy.access();
  if (user.id !== owner) throw new Error("Account changed before export");
  const scoped = await scopeFor(rt, owner);
  return exportPersonalRecords({
    owner,
    readPage: createIndependentExportReader(scoped.entityService),
    verifyOwner: async () => (await rt.sessionService.resolve()).user?.id,
  });
}
// The pilot never uploads audio or incurs transcription charges.
export const voiceStorage = Object.freeze({ async prepareRecording() { throw new Error("Voice processing is not enabled in the independent pilot"); } });
