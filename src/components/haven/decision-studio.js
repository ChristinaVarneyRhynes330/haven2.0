// Private decision records: no scoring, recommendation engine, or automatic actions.
export const DECISION_TAG="haven-decision-v1";
export const REVIEW_TAG="haven-decision-review-v1";
export const STATES=["exploring","chosen","wait","no_action"];
export const TEXT_FIELDS={question:160,context:3000,facts:4000,assumptions:3000,unknowns:3000,dependencies:3000,criteria:2000,reasoning:3000,reviewCue:1000};
const direct=fn=>fn();
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text is too long.");return v.trim();}
function ref(v){const s=clean(v,128);if(s&&!/^[a-zA-Z0-9_-]+$/.test(s))throw Error("Invalid record reference.");return s;}
function request(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid save request.");return "haven-decision-request:"+id;}
export function buildDecision(input={}){
 const fields=Object.fromEntries(Object.entries(TEXT_FIELDS).map(([k,max])=>[k,clean(input[k],max)]));
 const state=input.state||"exploring";
 if(!STATES.includes(state))throw Error("Choose a decision status.");
 if(!Array.isArray(input.options??[])||(input.options??[]).length>12)throw Error("Use at most 12 options.");
 const options=(input.options??[]).map(o=>{
  const label=clean(o.label,160);if(!label)throw Error("Name each option or remove its empty row.");
  const reversibility=o.reversibility||"unknown";
  if(!["unknown","reversible","partly","difficult"].includes(reversibility))throw Error("Invalid reversibility.");
  return {label,benefit:clean(o.benefit,1500),risk:clean(o.risk,1500),reversibility};
 });
 const selected=state==="chosen"?input.selected:null;
 if(state==="chosen"&&(!Number.isInteger(selected)||selected<0||selected>=options.length))throw Error("Select the option you have chosen.");
 const sourceId=ref(input.sourceId),sourceType=sourceId?input.sourceType:"";
 if(sourceId&&!["Note","Task","BrainDump"].includes(sourceType))throw Error("Choose a supported record.");
 return {version:1,...fields,question:fields.question||"Open question",state,options,selected,sourceId,sourceType,previousId:ref(input.previousId),areaId:ref(input.areaId)};
}
export function isDecision(n){return Array.isArray(n?.tags)&&n.tags.includes(DECISION_TAG);}
export function isDecisionReview(n){return Array.isArray(n?.tags)&&n.tags.includes(REVIEW_TAG);}
export function decodeDecision(n){if(!isDecision(n)||typeof n.body!=="string")throw Error("Decision unavailable.");const d=JSON.parse(n.body);if(d.version!==1)throw Error("Unsupported decision version.");return buildDecision(d);}
export function buildReview(input={}){
 const status=input.status||"revisit";
 if(!["revisit","continue","revise","wait","close"].includes(status))throw Error("Choose a review status.");
 return {version:1,status,evidence:clean(input.evidence,4000),reflection:clean(input.reflection,3000)};
}
export function decodeReview(n,id){if(!isDecisionReview(n)||!n.tags.includes("haven-decision-parent:"+id))throw Error("Review unavailable.");const d=JSON.parse(n.body);if(d.version!==1)throw Error("Unsupported review version.");return buildReview(d);}
async function records(service,entity,query,read){
 const result=[];
 for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");result.push(...page);if(page.length<100)return result;}
 throw Error("Too many records to safely reconcile.");
}
async function saveNote(service,payload,read){
 const matches=(await records(service,"Note",{title:payload.title},read)).filter(n=>Array.isArray(n.tags)&&payload.tags.every(t=>n.tags.includes(t)));
 if(matches.length>1)throw Error("Multiple matching records require review.");
 if(matches.length){if(matches[0].body!==payload.body)throw Error("The earlier request saved different values.");return matches[0];}
 const saved=await service.create("Note",payload);if(!saved?.id)throw Error("Save not confirmed.");return saved;
}
export async function saveDecision(service,input,id,read=direct){
 const d=buildDecision(input);
 if(d.previousId)decodeDecision(await read(()=>service.get("Note",d.previousId)));
 if(d.areaId){const area=await read(()=>service.get("LifeArea",d.areaId));if(!area?.id||area.archived===true)throw Error("Life area unavailable.");}
 if(d.sourceId){const source=await read(()=>service.get(d.sourceType,d.sourceId));if(!source?.id)throw Error("Linked source unavailable.");}
 return saveNote(service,{title:"Decision · "+d.question,kind:"general",body:JSON.stringify(d),...(d.areaId?{area_id:d.areaId}:{}),tags:[DECISION_TAG,request(id)]},read);
}
export async function saveReview(service,id,input,req,read=direct){
 decodeDecision(await read(()=>service.get("Note",id)));
 return saveNote(service,{title:"Decision review · "+id,kind:"general",body:JSON.stringify(buildReview(input)),tags:[REVIEW_TAG,"haven-decision-parent:"+id,request(req)]},read);
}
export async function saveDecisionAction(service,id,input,read=direct){
 const d=decodeDecision(await read(()=>service.get("Note",id)));
 const title=clean(input.title,160);
 if(!title)throw Error("Choose a specific next action.");
 const tag="haven-decision-action:"+id;
 const matches=(await records(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
 if(matches.length>1)throw Error("Multiple linked actions need review.");
 if(matches.length)return {record:matches[0],reused:true};
 let area={};if(d.areaId){const a=await read(()=>service.get("LifeArea",d.areaId));if(a?.id&&a.archived!==true)area={area_id:a.id};}
 const task=await service.create("Task",{...area,title,description:"Chosen next step from Decision Studio. This action does not establish that the decision has been resolved.",status:"open",priority:"could",energy:"low",source:"manual",tags:["haven-pathway",tag]});
 if(!task?.id)throw Error("Action not confirmed.");return {record:task,reused:false};
}
