// Independent account flows; do not expose until callback and recovery UI are wired.
function unwrap(result) {
  if(result?.error)throw result.error;
  if(!result||!Object.hasOwn(result,"data"))throw new Error("Invalid authentication response");
  return result.data;
}

function factorId(value) {
  if(typeof value!=="string"||!value.trim()||value.length>128)throw new TypeError("MFA factor ID required");
  return value;
}

export function createSupabaseAccountFlows(client,sessionService,{requireMfa=false}={}) {
  const auth=client?.auth;
  if(!auth||typeof sessionService?.resolve!=="function")throw new TypeError("Auth and session providers required");
  let pendingExchange=null;
  async function requireIdentity() {
    const user=unwrap(await auth.getUser())?.user;
    if(!user?.id||user.is_anonymous===true)throw new Error("Sign in required");
    return user;
  }
  async function requireAssurance({always=false}={}) {
    await requireIdentity();
    const levels=unwrap(await auth.mfa.getAuthenticatorAssuranceLevel());
    if(!["aal1","aal2"].includes(levels?.currentLevel)||!["aal1","aal2"].includes(levels?.nextLevel))throw new Error("Authentication assurance unavailable");
    if(levels.currentLevel!=="aal2"&&(always||levels.nextLevel==="aal2"))throw new Error("Verify multifactor authentication before changing factors");
  }
  return Object.freeze({
    // Call only from the dedicated callback after removing the code from the URL.
    // Deduplicate concurrent React mounts; never persist or log authorization codes.
    exchangeCode(code) {
      if(typeof code!=="string"||!/^[A-Za-z0-9_-]{8,512}$/.test(code))return Promise.reject(new Error("Invalid authorization code"));
      if(pendingExchange)return Promise.reject(new Error("Authorization exchange already in progress"));
      pendingExchange=(async()=>{
        const data=unwrap(await auth.exchangeCodeForSession(code));
        if(!data?.session)throw new Error("No session returned from authorization exchange");
        return sessionService.resolve();
      })();
      const operation=pendingExchange;
      return operation.finally(()=>{if(pendingExchange===operation)pendingExchange=null;});
    },
    async enrollAuthenticator(friendlyName="HAVEN authenticator") {
      await requireAssurance();
      const name=String(friendlyName).trim().slice(0,80);
      if(!name)throw new Error("Authenticator name required");
      return unwrap(await auth.mfa.enroll({factorType:"totp",friendlyName:name}));
    },
    async confirmAuthenticator(id,code) {
      await requireIdentity();
      if(typeof code!=="string"||!/^\d{6}$/.test(code))throw new Error("Enter a six-digit authenticator code");
      unwrap(await auth.mfa.challengeAndVerify({factorId:factorId(id),code}));
      return sessionService.resolve();
    },
    async removeFactor(id,{confirmed=false}={}) {
      if(confirmed!==true)throw new Error("Explicit confirmation required");
      await requireAssurance({always:true});
      const target=factorId(id);
      const factors=unwrap(await auth.mfa.listFactors())?.all;
      if(!Array.isArray(factors)||!factors.some(f=>f.id===target))throw new Error("Factor not found");
      if(requireMfa&&!factors.some(f=>f.id!==target&&f.status==="verified"))throw new Error("Enroll and verify another factor first");
      unwrap(await auth.mfa.unenroll({factorId:target}));
      return sessionService.resolve();
    }
  });
}
