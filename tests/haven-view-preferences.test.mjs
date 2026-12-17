import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_VIEW, normalizeView } from "../src/components/haven/view-preferences.js";
test("display defaults are safe and use curated art",()=>assert.deepEqual(normalizeView(null),DEFAULT_VIEW));
test("valid preferences persist without unknown fields",()=>assert.deepEqual(normalizeView({density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true,sceneArt:{academy:"duality",untrusted:"becoming"},untrusted:"ignore"}),{density:"compact",contrast:"high",motion:"reduced",plain:true,focus:true,sceneArt:{academy:"duality"}}));
test("invalid preferences fall back to defaults",()=>assert.deepEqual(normalizeView({density:"wide",contrast:"low",motion:"forced",plain:"true",focus:1}),DEFAULT_VIEW));
test("the former original global default migrates to curated rooms",()=>assert.deepEqual(normalizeView({atmosphere:"everyday-reverie"}).sceneArt,{}));
test("a deliberate old global artwork is retained in HQ only",()=>assert.deepEqual(normalizeView({atmosphere:"duality"}).sceneArt,{headquarters:"duality"}));
test("unknown paths cannot become artwork URLs",()=>assert.deepEqual(normalizeView({sceneArt:{academy:"https://evil.example/a.webp",execution:"../x"}}).sceneArt,{}));
