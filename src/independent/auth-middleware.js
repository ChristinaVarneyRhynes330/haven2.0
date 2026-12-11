import { createMiddleware } from "@tanstack/react-start";
import { getRequest, setResponseStatus } from "@tanstack/react-start/server";
import { getPilotRuntime } from "./bindings.js";

// No platform headers, telemetry, service-role credentials or silent fallback.
export const authMiddleware = createMiddleware({type:"function"})
  .client(async ({next}) => {
    const token = typeof window === "undefined" ? null : await getPilotRuntime().getAccessToken();
    return next({headers:token ? {Authorization:"Bearer " + token} : {}});
  })
  .server(({next}) => next());

export const base44RequestMiddleware = createMiddleware({type:"request"}).server(({next}) => next());

async function identity(request) {
  const { verifyPilotRequest } = await import("./request-auth.server.js");
  return verifyPilotRequest(request);
}
// All current protected server functions are legacy AI/voice functions.
// Deny them before any paid or Base44 provider invocation. Do not mistake
// this deliberately limited pilot for complete feature parity.
export const requireUser = createMiddleware({type:"function"}).server(async () => {
  await identity(getRequest());
  setResponseStatus(503);
  throw Object.assign(new Error("AI and voice processing are disabled in the independent development pilot"),{status:503,code:"FEATURE_DISABLED"});
});
export const requireUserRoute = createMiddleware({type:"request"}).server(async ({next,request}) => {
  const rt = await identity(request);
  return next({context:{user:rt.user,entityService:rt.entityService}});
});
