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
