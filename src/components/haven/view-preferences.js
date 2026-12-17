import {normalizeSceneArt} from "./atmospheres.js";
export const DEFAULT_VIEW=Object.freeze({density:"comfortable",contrast:"rich",motion:"system",plain:false,focus:false,sceneArt:Object.freeze({})});
export function normalizeView(value){
  const v=value&&typeof value==="object"?value:{};
  return {density:v.density==="compact"?"compact":"comfortable",contrast:v.contrast==="high"?"high":"rich",motion:v.motion==="reduced"?"reduced":"system",plain:v.plain===true,focus:v.focus===true,sceneArt:normalizeSceneArt(v.sceneArt,v.atmosphere)};
}
