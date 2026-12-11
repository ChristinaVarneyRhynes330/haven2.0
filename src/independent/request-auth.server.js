import { createClient } from "@supabase/supabase-js";
import { createIndependentRequestRuntime } from "../services/independent-runtime.js";
import { assertPilotEnvironment } from "./pilot-guard.js";

export async function verifyPilotRequest(request) {
  assertPilotEnvironment({hostname:new URL(request.url).hostname,confirmed:import.meta.env.VITE_HAVEN_DEV_PROJECT_CONFIRMED});
  return createIndependentRequestRuntime(createClient,{
    url:import.meta.env.VITE_SUPABASE_URL,publishableKey:import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  },request.headers.get("Authorization"));
}
