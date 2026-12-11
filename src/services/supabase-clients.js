import { parseBearer } from "./supabase-auth.js";

export function validateSupabaseConfig(config={}) {
  const url=typeof config.url==="string"?config.url.replace(/\/$/,""):"";
  // Deliberately restrict initial rollout to standard hosted or loopback projects.
  // Custom domains and other self-hosted configurations require explicit review.
  const hosted=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url);
  const local=/^http:\/\/(?:localhost|127\.0\.0\.1):[0-9]{1,5}$/.test(url);
  if(!hosted&&!local)throw new Error("Expected a standard Supabase project URL or local loopback URL");
  if(local&&Number(url.split(":").pop())>65535)throw new Error("Invalid local port");
  const key=config.publishableKey;
  if(typeof key!=="string"||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw new Error("A Supabase publishable key is required; privileged or legacy keys are not accepted");
  return {url,publishableKey:key};
}

export function createSupabaseBrowserClient(createClient,config) {
  if(typeof createClient!=="function")throw new TypeError("Supabase client factory required");
  const {url,publishableKey}=validateSupabaseConfig(config);
  return createClient(url,publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,flowType:"pkce"}});
}

export function createSupabaseRequestClient(createClient,config,authorizationHeader) {
  if(typeof createClient!=="function")throw new TypeError("Supabase client factory required");
  const token=parseBearer(authorizationHeader);
  if(!token)throw Object.assign(new Error("Authentication required"),{status:401,code:"UNAUTHORIZED"});
  const {url,publishableKey}=validateSupabaseConfig(config);
  return createClient(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{headers:{Authorization:"Bearer "+token}}});
}
