import test from "node:test";
import assert from "node:assert/strict";
import { createEntityService } from "../src/services/entity-contract.js";
import { createSupabaseEntities } from "../src/services/supabase-entities.js";

function fakeClient(data = [], error = null) {
  const calls = [];
  const q = new Proxy({}, { get(_, method) {
    if (method === "then") return (resolve) => resolve({ data, error });
    return (...args) => { calls.push([method, ...args]); return q; };
  }});
  return { calls, from(table) { calls.push(["from", table]); return q; } };
}
test("existing provider receives the same arguments", async () => {
  const calls = [];
  const svc = createEntityService({ Task: { filter(...a) { calls.push(a); return []; } } });
  await svc.filter("Task", { status: "open" }, { limit: 10 });
  assert.deepEqual(calls, [[{ status: "open" }, { limit: 10 }]]);
  assert.throws(() => svc.get("User", "x"), /Unknown entity/);
});
test("Supabase queries keep optional false flags and stable pagination", async () => {
  const client = fakeClient();
  const svc = createEntityService(createSupabaseEntities(client));
  await svc.filter("LifeArea", { archived: { $ne: true } }, { sort: "-order", limit: 20, skip: 10 });
  assert.deepEqual(client.calls, [
    ["from", "life_areas"], ["select", "*"], ["not", "archived", "is", true],
    ["order", "order", { ascending: false }], ["order", "id", { ascending: true }], ["range", 10, 29]
  ]);
});
test("rejects owner overrides, invalid identifiers and unsupported filters", async () => {
  const svc = createEntityService(createSupabaseEntities(fakeClient()));
  assert.throws(() => svc.create("Task", { title: "x", created_by_id: "other" }), /Read-only/);
  assert.throws(() => svc.get("Task", ""), /Record ID/);
  await assert.rejects(svc.filter("Task", { title: { $unknown: "x" } }), /Unsupported filter/);
});
test("backend errors are not silently swallowed", async () => {
  const svc = createEntityService(createSupabaseEntities(fakeClient(null, { message: "denied" })));
  await assert.rejects(svc.get("Task", "example"), /denied/);
});
