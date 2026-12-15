// A stable project root, append-only revisions and journal entries.
export const PROJECT_TAG="haven-project-v1";
export const VERSION_TAG="haven-project-version-v1";
export const ENTRY_TAG="haven-project-entry-v1";
export const STATES=["exploring","active","blocked","paused","completed","discontinued"];
export const KINDS=["handoff","research","decision","dependency","deliverable","reflection","reference"];
export const ENTRY_STATES=["recorded","open","waiting","resolved","not_applicable"];
export const FIELDS={title:120,purpose:2000,outcome:2000,context:4000,constraints:3000,resume:2000};
const direct=fn=>fn();
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text is too long.");return v.trim();}
function ref(v){const s=clean(v,128);if(s&&!/^[a-zA-Z0-9_-]+$/.test(s))throw Error("Invalid record reference.");return s;}
function request(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid save request.");return "haven-project-request:"+id;}
function tagged(n,tag){return Array.isArray(n?.tags)&&n.tags.includes(tag);}
export const isProject=n=>tagged(n,PROJECT_TAG);
export const isProjectVersion=n=>tagged(n,VERSION_TAG);
export const isProjectEntry=n=>tagged(n,ENTRY_TAG);
export const versionTitle=id=>"Project version · "+id;
export const entryTitle=id=>"Project entry · "+id;
export const projectTaskTag=id=>"haven-project-action:"+id;
export function buildProject(input={}){
 const fields=Object.fromEntries(Object.entries(FIELDS).map(([k,max])=>[k,clean(input[k],max)]));
 const state=input.state||"exploring";if(!STATES.includes(state))throw Error("Choose a project status.");
 return {version:1,...fields,title:fields.title||"Untitled project",state,areaId:ref(input.areaId)};
}
export function decodeProject(n){if(!isProject(n)||typeof n.body!=="string")throw Error("Project unavailable.");const p=JSON.parse(n.body);if(p.version!==1)throw Error("Unsupported project version.");return buildProject(p);}
export function decodeVersion(n,id){
 if(!isProjectVersion(n)||!tagged(n,"haven-project-parent:"+id))throw Error("Version unavailable.");
 const v=JSON.parse(n.body);if(v.version!==1||v.projectId!==id||!ref(v.previousId))throw Error("Unsupported project revision.");
 return {project:buildProject(v.project),previousId:v.previousId};
}
export function buildEntry(input={}){
 const kind=input.kind||"handoff",status=input.status||"recorded";
 if(!KINDS.includes(kind)||!ENTRY_STATES.includes(status))throw Error("Choose an entry type and status.");
 const title=clean(input.title,160),detail=clean(input.detail,6000),next=clean(input.next,2000);
 const sourceId=ref(input.sourceId),sourceType=sourceId?input.sourceType:"";
 if(sourceId&&!["Note","Task","BrainDump","Event"].includes(sourceType))throw Error("Choose a supported record.");
 if(!title&&!detail&&!next&&!sourceId)throw Error("Enter something to retain.");
 return {version:1,kind,status,title:title||kind,detail,next,sourceType,sourceId};
}
export function decodeEntry(n,id){if(!isProjectEntry(n)||!tagged(n,"haven-project-parent:"+id))throw Error("Entry unavailable.");const e=JSON.parse(n.body);if(e.version!==1)throw Error("Unsupported entry.");return buildEntry(e);}
async function records(service,entity,query,read){
 const found=[];for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");found.push(...page);if(page.length<100)return found;}throw Error("Too many records to safely reconcile.");
}
async function saveNote(service,payload,read){
 const matches=(await records(service,"Note",{title:payload.title},read)).filter(n=>payload.tags.every(t=>tagged(n,t)));
 if(matches.length>1)throw Error("Multiple matching records require review.");
 if(matches.length){if(matches[0].body!==payload.body)throw Error("Previous request saved different values.");return matches[0];}
 const saved=await service.create("Note",payload);if(!saved?.id)throw Error("Save not confirmed.");return saved;
}
async function validateArea(service,p,read){if(p.areaId){const a=await read(()=>service.get("LifeArea",p.areaId));if(!a?.id||a.archived===true)throw Error("Life area unavailable.");}}
export async function saveProject(service,input,id,read=direct){
 const p=buildProject(input);await validateArea(service,p,read);
 return saveNote(service,{title:"Project · "+p.title,kind:"general",body:JSON.stringify(p),tags:[PROJECT_TAG,request(id)]},read);
}
export async function saveVersion(service,id,previousId,input,req,read=direct){
 decodeProject(await read(()=>service.get("Note",id)));
 const p=buildProject(input),key=request(req);
 const versions=(await records(service,"Note",{title:versionTitle(id)},read)).filter(n=>isProjectVersion(n)&&tagged(n,"haven-project-parent:"+id));
 const payload={title:versionTitle(id),kind:"general",body:JSON.stringify({version:1,projectId:id,previousId,project:p}),tags:[VERSION_TAG,"haven-project-parent:"+id,key]};
 // Check a previously successful request before stale-base protection.
 const prior=versions.filter(n=>tagged(n,key));
 if(prior.length>1)throw Error("Multiple matching revisions require review.");
 if(prior.length){if(prior[0].body!==payload.body)throw Error("Previous request saved different values.");return prior[0];}
 const tips=versionTips(versions,id);
 if(tips.length>1||previousId!==(tips[0]?.id||id))throw Error("Project has another version. Reopen its latest version before revising.");
 await validateArea(service,p,read);
 return saveNote(service,payload,read);
}
export function versionTips(versions,id){
 const valid=versions.filter(n=>isProjectVersion(n)&&tagged(n,"haven-project-parent:"+id));
 const parents=new Map();
 for(const n of valid){if(!n.id||n.id===id||parents.has(n.id))throw Error("Invalid version identity.");parents.set(n.id,decodeVersion(n,id).previousId);}
 for(const start of parents.keys()){
  const seen=new Set();let node=start;
  while(node!==id){if(seen.has(node)||!parents.has(node))throw Error("Incomplete or cyclic version history.");seen.add(node);node=parents.get(node);}
 }
 const used=new Set(parents.values());
 return valid.filter(n=>!used.has(n.id));
}
export async function saveEntry(service,id,input,req,read=direct){
 decodeProject(await read(()=>service.get("Note",id)));const e=buildEntry(input);
 if(e.sourceId&&!(await read(()=>service.get(e.sourceType,e.sourceId)))?.id)throw Error("Linked record unavailable.");
 return saveNote(service,{title:entryTitle(id),kind:"general",body:JSON.stringify(e),tags:[ENTRY_TAG,"haven-project-parent:"+id,request(req)]},read);
}
export async function saveProjectTask(service,id,input,req,read=direct){
 decodeProject(await read(()=>service.get("Note",id)));
 const title=clean(input.title,160);if(!title)throw Error("Enter an action.");
 const raw=input.minutes;const minutes=raw==null||raw===""?null:Number(raw);
 if(minutes!==null&&(!Number.isInteger(minutes)||minutes<1||minutes>1440))throw Error("Enter 1–1440 minutes or leave effort unknown.");
 const description=clean(input.description,2000),tag=projectTaskTag(id),key=request(req);
 const matches=(await records(service,"Task",{source:"manual"},read)).filter(t=>tagged(t,tag)&&tagged(t,key));
 if(matches.length>1)throw Error("Multiple matching actions require review.");
 if(matches.length){
  const previous=matches[0];
  if(previous.title!==title||(previous.description||"")!==description||(previous.estimate_min??null)!==minutes)throw Error("Previous request contains a different action.");
  return {record:previous,reused:true};
 }
 const task=await service.create("Task",{title,description,status:"open",priority:"could",energy:"low",source:"manual",...(minutes===null?{}:{estimate_min:minutes}),tags:["haven-pathway",tag,key]});
 if(!task?.id)throw Error("Action not confirmed.");return {record:task,reused:false};
}
