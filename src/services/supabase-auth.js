// Independent auth provider. Not selected by the active runtime.
function unauthorized(message="Authentication required") {
  return Object.assign(new Error(message),{status:401,code:"UNAUTHORIZED"});
}

function isInvalidSession(error) {
  return error?.name==="AuthSessionMissingError" || ["session_not_found","bad_jwt","refresh_token_not_found","refresh_token_already_used"].includes(error?.code) || error?.status===401 || error?.status===403;
}

function unpack(result) {
  if(result?.error) throw result.error;
  if(!result || !Object.hasOwn(result,"data")) throw new Error("Invalid authentication response");
  return result.data;
}

function normalizeUser(user) {
  if(typeof user?.id!=="string"||!user.id||user.is_anonymous===true) throw unauthorized();
  return {id:user.id,email:user.email??null,full_name:typeof user.user_metadata?.full_name==="string"?user.user_metadata.full_name:null,role:user.app_metadata?.haven_role==="admin"?"admin":"user"};
}

async function verifyAssurance(auth,token,requireMfa=false) {
  const data=unpack(await (token ? auth.mfa.getAuthenticatorAssuranceLevel(token) : auth.mfa.getAuthenticatorAssuranceLevel()));
  if(!data || !["aal1","aal2"].includes(data.currentLevel)||!["aal1","aal2"].includes(data.nextLevel)) throw new Error("Authentication assurance unavailable");
  if(data.currentLevel!=="aal2"&&(requireMfa||data.nextLevel==="aal2")) {
    throw Object.assign(new Error("Multifactor authentication required"),{status:403,code:"MFA_REQUIRED"});
  }
  return data;
}

export function parseBearer(header) {
  if(typeof header!=="string") return null;
  const m=/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i.exec(header);
  return m&&m[1].length<=8192?m[1]:null;
}

export async function verifyRequestIdentity(client,header,{requireMfa=false}={}) {
  const token=parseBearer(header);
  if(!token) throw unauthorized();
  const result=await client.auth.getUser(token);
  if(result?.error && isInvalidSession(result.error)) throw unauthorized();
  const user=normalizeUser(unpack(result)?.user);
  await verifyAssurance(client.auth,token,requireMfa);
  return user;
}

export function createSupabaseSessionService(client,{requireMfa=false,redirectToLogin,redirectAfterLogout}={}) {
  const auth=client?.auth;
  if(!auth||typeof auth.getUser!=="function") throw new TypeError("Supabase authentication client required");
  async function resolve() {
    const result=await auth.getUser();
    if(result?.error&&isInvalidSession(result.error)) return {user:null,error:null};
    const raw=unpack(result)?.user;
    if(!raw||raw.is_anonymous===true) return {user:null,error:null};
    const user=normalizeUser(raw);
    try { await verifyAssurance(auth,undefined,requireMfa); }
    catch(error) {
      if(error.code==="MFA_REQUIRED") return {user:null,error:{type:"mfa_required",message:error.message}};
      throw error;
    }
    return {user,error:null};
  }
  return Object.freeze({
    resolve,
    async signIn(email,password) {
      const data=unpack(await auth.signInWithPassword({email,password}));
      if(!data?.session) throw unauthorized();
      return resolve();
    },
    async register(email,password) {
      const data=unpack(await auth.signUp({email,password}));
      return {confirmationRequired:!data?.session};
    },
    async verifyEmail(email,token) {
      unpack(await auth.verifyOtp({email,token,type:"signup"}));
      return resolve();
    },
    async resendEmail(email) {
      unpack(await auth.resend({type:"signup",email}));
    },
    async requestPasswordReset(email,redirectTo) {
      unpack(await auth.resetPasswordForEmail(email,{redirectTo}));
    },
    async updatePassword(password) {
      unpack(await auth.updateUser({password}));
    },
    async signInWithProvider(provider,redirectTo) {
      return unpack(await auth.signInWithOAuth({provider,options:{redirectTo}}));
    },
    async verifyFactor(factorId,code) {
      unpack(await auth.mfa.challengeAndVerify({factorId,code}));
      return resolve();
    },
    async listFactors() {return unpack(await auth.mfa.listFactors());},
    async logout(destination) {
      unpack(await auth.signOut({scope:"local"}));
      if(redirectAfterLogout) redirectAfterLogout(destination);
    },
    redirectToLogin(destination) {
      if(!redirectToLogin) throw new Error("Login navigation not configured");
      return redirectToLogin(destination);
    }
  });
}
