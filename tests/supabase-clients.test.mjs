import test from "node:test";
import assert from "node:assert/strict";
import { validateSupabaseConfig, createSupabaseBrowserClient, createSupabaseRequestClient } from "../src/services/supabase-clients.js";
const config = {url:"https://example123.supabase.co/",publishableKey:"sb_publishable_test_fixture"};
const factory = (...args) => args;
test("only public project credentials are accepted", () => {
  assert.equal(validateSupabaseConfig(config).url, "https://example123.supabase.co");
  assert.equal(validateSupabaseConfig({...config,url:"http://127.0.0.1:54321"}).url,"http://127.0.0.1:54321");
  for (const key of ["sb_secret_test", "eyJ.test.test", "", null]) assert.throws(() => validateSupabaseConfig({...config,publishableKey:key}));
  for (const url of ["http://example123.supabase.co","https://example123.supabase.co.evil.test","https://example123.supabase.co/path","https://user:pw@example123.supabase.co"]) assert.throws(() => validateSupabaseConfig({...config,url}));
});
test("browser client uses PKCE; request client is stateless and user scoped", () => {
  const browser = createSupabaseBrowserClient(factory,config)[2];
  assert.equal(browser.auth.flowType,"pkce");
  assert.equal(browser.auth.persistSession,true);
  assert.equal(browser.auth.detectSessionInUrl,false);
  const server = createSupabaseRequestClient(factory,config,"Bearer a.b.c")[2];
  assert.equal(server.global.headers.Authorization,"Bearer a.b.c");
  assert.equal(server.auth.persistSession,false);
  assert.equal(server.auth.autoRefreshToken,false);
  assert.throws(() => createSupabaseRequestClient(() => assert.fail("Unexpected client creation"),config,"Bearer invalid"),/Authentication required/);
});
