import { createInFlightVerifier, withReadDeadline } from "../lib/read-reliability.js";
export function assertPilotEnvironment({hostname,confirmed} = {}) {
  if (hostname !== "localhost" && hostname !== "127.0.0.1" && hostname !== "[::1]") {
    throw new Error("Independent pilot is restricted to loopback development");
  }
  if (confirmed !== "true") throw new Error("Configure a dedicated non-production Supabase project before starting the pilot");
}
export function createLazyBindings(getRuntime, isBrowser, openScope) {
  const runtime = () => {
    if (!isBrowser()) throw new Error("Personal operations cannot run during SSR");
    return getRuntime();
  };
  const resolveConcurrent = createInFlightVerifier(rt => withReadDeadline(() => rt.sessionService.resolve(), 10000));
  const access = async () => {
    const rt = runtime();
    const state = await resolveConcurrent(rt);
    if (!state?.user?.id || state.error) throw new Error("Verified session required");
    return { rt, user: state.user };
  };
  const entityService = Object.freeze(Object.fromEntries(
    ["filter","get","create","update","delete","bulkCreate"].map(method => [method, async (...args) => {
      const { rt, user } = await access();
      // Runtime selection is explicit; the pilot supplies a token-pinned scope.
      const scoped = openScope ? await openScope(rt, user.id) : rt;
      return scoped.entityService[method](...args);
    }])
  ));
  const sessionService = Object.freeze({
    resolve: () => isBrowser() ? runtime().sessionService.resolve() : Promise.resolve({user:null,error:null}),
    logout: (...args) => runtime().sessionService.logout(...args),
    redirectToLogin: (...args) => runtime().sessionService.redirectToLogin(...args),
  });
  async function withUserScope(expectedUserId, work) {
    if (typeof expectedUserId !== "string" || !expectedUserId || typeof work !== "function" || !openScope) throw new Error("Verified account scope required");
    const {rt,user}=await access();
    if(user.id!==expectedUserId)throw new Error("Account changed before setup");
    const scoped=await openScope(rt, expectedUserId);
    // Only the pinned service is exposed, never the token or mutable browser client.
    return work(scoped.entityService);
  }
  return { entityService, sessionService, access, withUserScope };
}
