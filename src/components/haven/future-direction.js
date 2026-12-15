// A direction is an intention, not evidence of progress. All records are private.
export const DIRECTION_TAG="haven-future-direction-v1";
export const REFLECTION_TAG="haven-future-reflection-v1";
export const STATES=["exploring","active","paused","discontinued"];
export const FIELDS={title:120,vision:3000,values:2000,present:3000,constraints:3000,learning:2000,experiment:160,outcome:2000,reviewCue:1000};
const direct=fn=>fn();
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text is too long.");return v.trim();}
function ref(v){const s=clean(v,128);if(s&&!/^[a-zA-Z0-9_-]+$/.test(s))throw Error("Invalid record reference.");return s;}
function day(v){const s=clean(v,10);if(!s)return "";if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error("Invalid review date.");const d=new Date(s+"T00:00:00Z");if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error("Invalid review date.");return s;}
function request(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid save request.");return "haven-future-request:"+id;}
export function reviewIn90Days(start){const s=day(start);if(!s)throw Error("Choose a start date.");const d=new Date(s+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+90);return d.toISOString().slice(0,10);}
export function buildDirection(input={}){
 const fields=Object.fromEntries(Object.entries(FIELDS).map(([k,max])=>[k,clean(input[k],max)]));
 const state=input.state||"exploring";if(!STATES.includes(state))throw Error("Choose a direction status.");
 const start=day(input.start),reviewDate=day(input.reviewDate);if(start&&reviewDate&&reviewDate<start)throw Error("Review date cannot precede the starting date.");
 const links=input.links??[];if(!Array.isArray(links)||links.length>6)throw Error("Choose up to six existing records.");
 const seen=new Set(),sources=[];
 for(const l of links){if(!["Note","Task","BrainDump"].includes(l.type)||!ref(l.id))throw Error("Invalid linked record.");const id=ref(l.id),key=l.type+":"+id;if(!seen.has(key)){seen.add(key);sources.push({type:l.type,id});}}
 const taskId=ref(input.taskId);if(taskId&&fields.experiment)throw Error("Choose an existing action or describe a new experiment, not both.");
 return {version:1,...fields,title:fields.title||"Future direction",state,start,reviewDate,links:sources,taskId,previousId:ref(input.previousId),areaId:ref(input.areaId)};
}
export function isDirection(n){return Array.isArray(n?.tags)&&n.tags.includes(DIRECTION_TAG);}
export function isDirectionReflection(n){return Array.isArray(n?.tags)&&n.tags.includes(REFLECTION_TAG);}
export function decodeDirection(n){if(!isDirection(n)||typeof n.body!=="string")throw Error("Direction unavailable.");const d=JSON.parse(n.body);if(d.version!==1)throw Error("Unsupported direction version.");return buildDirection(d);}
export function buildReflection(input={}){
 const status=input.status||"reflect";if(!["reflect","continue","revise","pause","discontinue"].includes(status))throw Error("Choose a reflection status.");
 return {version:1,status,observed:clean(input.observed,3000),changed:clean(input.changed,3000),next:clean(input.next,2000)};
}
export function decodeReflection(n,id){if(!isDirectionReflection(n)||!n.tags.includes("haven-future-parent:"+id))throw Error("Reflection unavailable.");const r=JSON.parse(n.body);if(r.version!==1)throw Error("Unsupported reflection version.");return buildReflection(r);}
async function records(service,entity,query,read){
 const found=[];for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");found.push(...page);if(page.length<100)return found;}throw Error("Too many records to safely reconcile.");
}
async function saveNote(service,payload,read){
 const matches=(await records(service,"Note",{title:payload.title},read)).filter(n=>Array.isArray(n.tags)&&payload.tags.every(t=>n.tags.includes(t)));
 if(matches.length>1)throw Error("Multiple matching records require review.");
 if(matches.length){if(matches[0].body!==payload.body)throw Error("Previous request saved different values.");return matches[0];}
 const saved=await service.create("Note",payload);if(!saved?.id)throw Error("Save not confirmed.");return saved;
}
export async function saveDirection(service,input,id,read=direct){
 const d=buildDirection(input);
 if(d.previousId)decodeDirection(await read(()=>service.get("Note",d.previousId)));
 if(d.areaId){const a=await read(()=>service.get("LifeArea",d.areaId));if(!a?.id||a.archived===true)throw Error("Life area unavailable.");}
 for(const l of d.links){if(!(await read(()=>service.get(l.type,l.id)))?.id)throw Error("Linked record unavailable.");}
 if(d.taskId){const task=await read(()=>service.get("Task",d.taskId));if(!task?.id||task.status!=="open")throw Error("Choose an existing open action.");}
 return saveNote(service,{title:"Future direction · "+d.title,kind:"general",body:JSON.stringify(d),...(d.areaId?{area_id:d.areaId}:{}),tags:[DIRECTION_TAG,request(id)]},read);
}
export async function saveReflection(service,id,input,req,read=direct){
 decodeDirection(await read(()=>service.get("Note",id)));
 return saveNote(service,{title:"Future reflection · "+id,kind:"general",body:JSON.stringify(buildReflection(input)),tags:[REFLECTION_TAG,"haven-future-parent:"+id,request(req)]},read);
}
export async function saveExperimentAction(service,id,read=direct){
 const d=decodeDirection(await read(()=>service.get("Note",id)));
 if(d.state!=="active"||!d.experiment||d.taskId)throw Error("Choose an active direction and a new experiment first.");
 const tag="haven-future-action:"+id;
 const matches=(await records(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
 if(matches.length>1)throw Error("Multiple linked actions require review.");
 if(matches.length)return {record:matches[0],reused:true};
 let area={};if(d.areaId){const a=await read(()=>service.get("LifeArea",d.areaId));if(a?.id&&a.archived!==true)area={area_id:a.id};}
 const record=await service.create("Task",{...area,title:d.experiment,description:"Chosen experiment from Future Self Studio. Completion does not establish that the intended outcome occurred.",status:"open",priority:"could",energy:"low",source:"manual",tags:["haven-pathway",tag]});
 if(!record?.id)throw Error("Action not confirmed.");return {record,reused:false};
}
