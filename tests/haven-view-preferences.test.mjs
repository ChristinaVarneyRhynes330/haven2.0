import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_VIEW, normalizeView } from "../src/components/haven/view-preferences.js";
test("display defaults are safe and do not enable motion overrides",()=>assert.deepEqual(normalizeView(null),DEFAULT_VIEW));
test("valid preferences persist without unknown fields",()=>assert.deepEqual(normalizeView({density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true,untrusted:"ignore"}),{density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true}));
test("invalid preferences fall back to defaults",()=>assert.deepEqual(normalizeView({density:"wide",contrast:"low",motion:"forced",plain:"true",focus:1}),DEFAULT_VIEW));
