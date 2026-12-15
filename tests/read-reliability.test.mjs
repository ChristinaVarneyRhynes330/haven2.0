import test from "node:test";
import assert from "node:assert/strict";
import {withReadDeadline,createReadGeneration,createInFlightVerifier} from "../src/lib/read-reliability.js";
test("successful read returns original value and rejection is retained",async()=>{assert.equal(await withReadDeadline(()=>42,100),42);await assert.rejects(withReadDeadline(()=>Promise.reject(Error("network failure")),100),/network failure/);});
test("stalled read becomes a recoverable timeout",async()=>{await assert.rejects(withReadDeadline(()=>new Promise(()=>{}),5),e=>e.code==="READ_TIMEOUT");});
test("older reads cannot supersede newer reads or unmount",()=>{const g=createReadGeneration(),a=g.begin(),b=g.begin();assert.equal(g.current(a),false);assert.equal(g.current(b),true);g.invalidate();assert.equal(g.current(b),false);});
test("only concurrent same-key verification is shared; settled identity is not cached",async()=>{let n=0;const f=createInFlightVerifier(async key=>({key,n:++n}));const a=f("a"),b=f("a"),c=f("b");assert.equal(a,b);assert.notEqual(a,c);assert.equal((await a).n,1);assert.equal((await c).n,2);assert.equal((await f("a")).n,3);});
test("a failed verification is not cached",async()=>{let n=0;const f=createInFlightVerifier(async()=>{if(++n===1)throw Error("no");return n;});await assert.rejects(f("a"),/no/);assert.equal(await f("a"),2);});
