import test from "node:test";
import assert from "node:assert/strict";
import { openUserScope } from "../src/independent/user-scope.js";
test("verified operation uses captured bearer instead of mutable browser state",async()=>{
 const pinned={user:{id:"a"},entityService:{}};
 let seen;
 assert.equal(await openUserScope({expectedUserId:"a",getToken:async()=>"fixture-a",verifyToken:async token=>{seen=token;return pinned;}}),pinned);
 assert.equal(seen,"fixture-a");
});
test("account switch is rejected before returning a data client",async()=>{
 await assert.rejects(openUserScope({expectedUserId:"a",getToken:async()=>"fixture-b",verifyToken:async()=>({user:{id:"b"},entityService:{}})}),/Account changed/);
});
test("missing token stops before verification",async()=>{
 await assert.rejects(openUserScope({expectedUserId:"a",getToken:async()=>null,verifyToken:()=>assert.fail("Unexpected verification")}),/Session ended/);
});
test("provider verification failure remains a failure",async()=>{
 await assert.rejects(openUserScope({expectedUserId:"a",getToken:async()=>"fixture",verifyToken:async()=>{throw Error("Provider denied");}}),/Provider denied/);
});
