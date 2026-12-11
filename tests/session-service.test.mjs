import test from "node:test";
import assert from "node:assert/strict";
import { createBase44SessionService } from "../src/services/session-contract.js";

test("anonymous session avoids provider request", async () => {
  const service = createBase44SessionService({ hasToken: () => false, me: () => { throw Error("Unexpected request"); } });
  assert.deepEqual(await service.resolve(), { user: null, error: null });
});
test("authenticated session preserves user shape", async () => {
  const user = { id: "test-user", role: "user" };
  const service = createBase44SessionService({ hasToken: () => true, me: async () => user });
  assert.deepEqual(await service.resolve(), { user, error: null });
});
test("invalid session and registration are distinct from outages", async () => {
  const withError = (e) => createBase44SessionService({ hasToken: () => true, me: async () => { throw e; } });
  assert.deepEqual(await withError({ status: 401 }).resolve(), { user: null, error: null });
  assert.deepEqual(await withError({ status: 403 }).resolve(), { user: null, error: null });
  assert.deepEqual(await withError({ status: 403, data: { extra_data: { reason: "user_not_registered" } } }).resolve(),
    { user: null, error: { type: "user_not_registered", message: "Not registered" } });
  await assert.rejects(withError(Object.assign(Error("Unavailable"), { status: 503 })).resolve(), /Unavailable/);
});
test("navigation and sign-out preserve provider arguments", () => {
  const calls = [];
  const service = createBase44SessionService({
    logout: (...args) => calls.push(["logout", ...args]),
    redirectToLogin: (...args) => calls.push(["login", ...args]),
  });
  service.logout("https://example.test");
  service.redirectToLogin("https://example.test/tasks");
  assert.deepEqual(calls, [["logout", "https://example.test"], ["login", "https://example.test/tasks"]]);
});
