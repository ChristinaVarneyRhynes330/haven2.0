export const DEFAULT_ATMOSPHERE="everyday-reverie";

// The paths are fixed, local-only artwork references. Never accept a URL from storage.
export const ATMOSPHERES=Object.freeze([
  {id:DEFAULT_ATMOSPHERE,title:"Everyday Reverie",description:"The original spatial world",paths:["/art/atmospheres/everyday-reverie.webp","/art/haven-spatial-art.webp"]},
  {id:"untamed-sovereignty",title:"Untamed Sovereignty",description:"Strength and independence",paths:["/art/atmospheres/untamed-sovereignty.webp"]},
  {id:"becoming",title:"Becoming",description:"Growth and possibility",paths:["/art/atmospheres/becoming.webp"]},
  {id:"metamorphosis",title:"Metamorphosis",description:"Change and renewal",paths:["/art/atmospheres/metamorphosis.webp"]},
  {id:"duality",title:"Duality",description:"Complexity and balance",paths:["/art/atmospheres/duality.webp"]}
].map(art=>Object.freeze({...art,paths:Object.freeze(art.paths)})));

export function normalizeAtmosphere(id){
  return ATMOSPHERES.some(art=>art.id===id)?id:DEFAULT_ATMOSPHERE;
}

export async function findArtwork(art,probe){
  for(const path of art.paths){
    try{if(await probe(path))return path;}catch{/* The next local path may be available. */}
  }
  return null;
}

export function artworkForSelection(id,images){
  const chosen=ATMOSPHERES.find(art=>art.id===normalizeAtmosphere(id));
  const fallback=ATMOSPHERES[0];
  for(const art of [chosen,fallback]){
    const state=images?.[art.id];
    if(state?.status==="ready"&&art.paths.includes(state.path))return {id:art.id,path:state.path};
  }
  return {id:DEFAULT_ATMOSPHERE,path:null};
}

export const ROOM_SCENES=Object.freeze(["academy","headquarters","execution"]);
export const SCENE_DEFAULTS=Object.freeze({
  academy:"metamorphosis",headquarters:DEFAULT_ATMOSPHERE,execution:"untamed-sovereignty",
  study:"becoming",reflection:"duality"
});
export const SCENE_LABELS=Object.freeze({academy:"Academy",headquarters:"Headquarters",execution:"Execution",study:"Learning",reflection:"Reflection"});
const inRoutes=(path,paths)=>paths.some(p=>path===p||path.startsWith(p+"/"));
export function sceneKeyForPath(path,room,portal=false){
  const roomKey=ROOM_SCENES[room]||"headquarters";
  if(portal)return roomKey;
  if(inRoutes(path,["/learn","/program","/onboarding","/focus"]))return "study";
  if(inRoutes(path,["/review","/future-self","/decisions","/morning","/evening","/brain-dump"]))return "reflection";
  return roomKey;
}
export function normalizeSceneArt(value,legacy){
  const result={};
  if(value&&typeof value==="object"){
    for(const key of Object.keys(SCENE_DEFAULTS)){
      if(ATMOSPHERES.some(a=>a.id===value[key]))result[key]=value[key];
    }
  }else if(legacy!==DEFAULT_ATMOSPHERE&&ATMOSPHERES.some(a=>a.id===legacy)){
    // Retain a deliberate choice from the former global preference in Headquarters.
    result.headquarters=legacy;
  }
  return result;
}
export function selectedForScene(key,overrides){
  const safeKey=Object.hasOwn(SCENE_DEFAULTS,key)?key:"headquarters";
  const value=overrides?.[safeKey];
  return ATMOSPHERES.some(a=>a.id===value)?value:SCENE_DEFAULTS[safeKey];
}
export function artTitle(id){
  return ATMOSPHERES.find(a=>a.id===id)?.title||ATMOSPHERES[0].title;
}

export function artworkForPane(id,images){
  const chosen=ATMOSPHERES.find(art=>art.id===normalizeAtmosphere(id));
  const state=images?.[chosen.id];
  const ready=state?.status==="ready"&&chosen.paths.includes(state.path);
  return {id:chosen.id,path:ready?state.path:null,status:ready?"ready":state?.status==="missing"?"missing":"loading"};
}
