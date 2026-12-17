import test from "node:test";
import assert from "node:assert/strict";
import {ATMOSPHERES,DEFAULT_ATMOSPHERE,normalizeAtmosphere,findArtwork,artworkForSelection} from "../src/components/haven/atmospheres.js";

test("the five artwork IDs and paths match the collection",()=>{
  assert.deepEqual(ATMOSPHERES.map(a=>a.id),["everyday-reverie","untamed-sovereignty","becoming","metamorphosis","duality"]);
  for(const art of ATMOSPHERES){assert.equal(art.paths[0],`/art/atmospheres/${art.id}.webp`);assert.equal(normalizeAtmosphere(art.id),art.id);}
});
test("the original artwork uses the collection first and legacy path second",async()=>{
  const looked=[];
  const path=await findArtwork(ATMOSPHERES[0],async path=>{looked.push(path);return path.endsWith("haven-spatial-art.webp");});
  assert.deepEqual(looked,ATMOSPHERES[0].paths);
  assert.equal(path,"/art/haven-spatial-art.webp");
});
test("unavailable and failed probes do not select an image",async()=>{
  assert.equal(await findArtwork(ATMOSPHERES[1],async()=>false),null);
  assert.equal(await findArtwork(ATMOSPHERES[1],async()=>{throw Error("unavailable");}),null);
});
test("an available chosen art takes priority over the original",()=>{
  const images={"duality":{status:"ready",path:ATMOSPHERES[4].paths[0]},"everyday-reverie":{status:"ready",path:ATMOSPHERES[0].paths[0]}};
  assert.deepEqual(artworkForSelection("duality",images),{id:"duality",path:ATMOSPHERES[4].paths[0]});
  assert.deepEqual(artworkForSelection("becoming",images),{id:DEFAULT_ATMOSPHERE,path:ATMOSPHERES[0].paths[0]});
});
test("missing images and unapproved URLs fall back safely",()=>{
  assert.deepEqual(artworkForSelection("duality",{"duality":{status:"ready",path:"https://example.com/image.webp"}}),{id:DEFAULT_ATMOSPHERE,path:null});
  assert.deepEqual(artworkForSelection("duality",{"duality":{status:"missing",path:null}}),{id:DEFAULT_ATMOSPHERE,path:null});
});
