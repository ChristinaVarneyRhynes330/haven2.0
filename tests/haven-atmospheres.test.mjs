import test from "node:test";
import assert from "node:assert/strict";
import {ATMOSPHERES,DEFAULT_ATMOSPHERE,normalizeAtmosphere,findArtwork,artworkForSelection,ROOM_SCENES,SCENE_DEFAULTS,sceneKeyForPath,selectedForScene,normalizeSceneArt,artworkForPane} from "../src/components/haven/atmospheres.js";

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

test("every collection piece has a curated scene and the three portal images differ",()=>{
  assert.equal(new Set(Object.values(SCENE_DEFAULTS)).size,5);
  assert.deepEqual(ROOM_SCENES.map(k=>selectedForScene(k,{})),["metamorphosis","everyday-reverie","untamed-sovereignty"]);
});
test("overrides only change the chosen scene",()=>{
  const sceneArt=normalizeSceneArt({academy:"duality"});
  assert.equal(selectedForScene("academy",sceneArt),"duality");
  assert.equal(selectedForScene("execution",sceneArt),"untamed-sovereignty");
  assert.equal(selectedForScene("headquarters",sceneArt),"everyday-reverie");
});
test("study and reflection have distinct scenes without changing navigation routes",()=>{
  assert.equal(sceneKeyForPath("/learn/abc",0),"study");
  assert.equal(sceneKeyForPath("/review",1),"reflection");
  assert.equal(sceneKeyForPath("/review",0,true),"academy");
  assert.equal(sceneKeyForPath("/projects",2),"execution");
});

test("a missing pane does not silently duplicate the original art",()=>{
  const images={"everyday-reverie":{status:"ready",path:ATMOSPHERES[0].paths[0]},"duality":{status:"missing",path:null}};
  assert.deepEqual(artworkForPane("duality",images),{id:"duality",path:null,status:"missing"});
  assert.equal(artworkForPane("everyday-reverie",images).path,ATMOSPHERES[0].paths[0]);
});
