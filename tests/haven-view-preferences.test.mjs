import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_VIEW, normalizeView } from "../src/components/haven/view-preferences.js";
test("display defaults are safe and do not enable motion overrides",()=>assert.deepEqual(normalizeView(null),DEFAULT_VIEW));
test("valid preferences persist without unknown fields",()=>assert.deepEqual(normalizeView({density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true,atmosphere:"duality",untrusted:"ignore"}),{density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true,atmosphere:"duality"}));
test("invalid preferences fall back to defaults",()=>assert.deepEqual(normalizeView({density:"wide",contrast:"low",motion:"forced",plain:"true",focus:1}),DEFAULT_VIEW));

test("existing device settings migrate to the original atmosphere",()=>assert.equal(normalizeView({density:"compact"}).atmosphere,"everyday-reverie"));
test("untrusted atmosphere values cannot become artwork URLs",()=>assert.equal(normalizeView({atmosphere:"https://evil.example/a.webp"}).atmosphere,"everyday-reverie"));
