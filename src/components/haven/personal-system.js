// Private, versioned personal systems and separate practice records.
export const SYSTEM_TAG="haven-personal-system-v1";
export const PRACTICE_TAG="haven-system-practice-v1";
export const MODES=["minimum","standard","recovery"];
export const STATUSES=["planned","tried","used","skipped","paused"];
export const SYSTEM_FIELDS={"title":120,"purpose":1000,"cue":500,"minimum":2000,"standard":2000,"recovery":2000,"fallback":1000,"resources":1500,"review":500};
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text exceeds its allowed length.");return v.trim();}

function ref(v){const s=clean(v,128);if(s&&!/^[a-zA-Z0-9_-]+$/.test(s))throw Error("Invalid record reference.");return s;}

function requestTag(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid request.");return "haven-system-request:"+id;}

async function records(service,entity,query,read){
 const found=[];
 for(let skip=0;skip<10000;skip+=100){
 const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));
 if(!Array.isArray(page))throw Error("Read not confirmed.");
 found.push(...page);if(page.length<100)return found;
 }
 throw Error("Too many records to safely reconcile.");
}

async function saveNote(service,payload,read){
 const matches=(await records(service,"Note",{title:payload.title},read)).filter(n=>Array.isArray(n.tags)&&payload.tags.every(t=>n.tags.includes(t)));
 if(matches.length>1)throw Error("Multiple matching records require review.");
 if(matches.length){if(matches[0].body!==payload.body)throw Error("Previous request contains different values.");return matches[0];}
 const saved=await service.create("Note",payload);if(!saved?.id)throw Error("Save not confirmed.");return saved;
}

export function buildSystem(input={}){
 const fields=Object.fromEntries(Object.entries(SYSTEM_FIELDS).map(([k,max])=>[k,clean(input[k],max)]));
 return {version:1,...fields,title:fields.title||"Personal system",areaId:ref(input.areaId),previousId:ref(input.previousId)};
}

export function isSystem(n){return Array.isArray(n?.tags)&&n.tags.includes(SYSTEM_TAG);}

export function isPractice(n){return Array.isArray(n?.tags)&&n.tags.includes(PRACTICE_TAG);}

export function decodeSystem(n){if(!isSystem(n)||typeof n.body!=="string")throw Error("System unavailable.");const p=JSON.parse(n.body);if(p.version!==1)throw Error("Unsupported system version.");return buildSystem(p);}

export function buildPractice(input={}){
 if(!MODES.includes(input.mode))throw Error("Choose a routine mode.");
 if(!STATUSES.includes(input.status))throw Error("Choose what actually happened.");
 const action=clean(input.action,160);
 const existingTaskId=ref(input.existingTaskId);
 if(action&&existingTaskId)throw Error("Choose an existing action or a new one, not both.");
 const raw=input.minutes;
 const minutes=raw==null||raw===""?null:Number(raw);
 if(minutes!==null&&(!Number.isInteger(minutes)||minutes<1||minutes>1440))throw Error("Enter 1–1440 minutes or leave effort unknown.");
 if((input.status==="paused"||input.status==="skipped")&&(action||existingTaskId))throw Error("A paused or skipped entry cannot schedule an action. Save it without an action, or create a separate plan.");
 return {version:1,mode:input.mode,status:input.status,action,minutes,reflection:clean(input.reflection,3000),...(existingTaskId?{existingTaskId}:{})};
}

export function decodePractice(n,id){
 if(!isPractice(n)||!n.tags.includes("haven-system-parent:"+id)||typeof n.body!=="string")throw Error("Practice unavailable.");
 const p=JSON.parse(n.body);if(p.version!==1)throw Error("Unsupported practice version.");return buildPractice(p);
}

export async function saveSystem(service,input,id,read=work=>work()){
 const p=buildSystem(input);
 if(p.areaId){const a=await read(()=>service.get("LifeArea",p.areaId));if(!a?.id||a.archived===true)throw Error("Choose an available life area.");}
 if(p.previousId)decodeSystem(await read(()=>service.get("Note",p.previousId)));
 return saveNote(service,{title:"Personal system · "+p.title,kind:"general",body:JSON.stringify(p),...(p.areaId?{area_id:p.areaId}:{}),tags:[SYSTEM_TAG,requestTag(id)]},read);
}

export async function savePractice(service,systemId,input,id,read=work=>work()){
 const plan=decodeSystem(await read(()=>service.get("Note",systemId)));
 const p=buildPractice(input);
 if(!plan[p.mode]&&(p.action||p.existingTaskId))throw Error("Define this mode in a revised system before adding an action.");
 if(p.existingTaskId){const task=await read(()=>service.get("Task",p.existingTaskId));if(!task?.id||task.status!=="open")throw Error("Choose an available open action.");}
 return saveNote(service,{title:"System practice · "+systemId,kind:"general",body:JSON.stringify(p),tags:[PRACTICE_TAG,"haven-system-parent:"+systemId,requestTag(id)]},read);
}

export async function savePracticeAction(service,systemId,practiceId,read=work=>work()){
 const plan=decodeSystem(await read(()=>service.get("Note",systemId)));
 const p=decodePractice(await read(()=>service.get("Note",practiceId)),systemId);
 if(!p.action||!plan[p.mode]||["paused","skipped"].includes(p.status))throw Error("No confirmed action is available.");
 const tag="haven-system-action:"+practiceId;
 const matches=(await records(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
 if(matches.length>1)throw Error("Multiple linked actions require review.");
 if(matches.length)return {record:matches[0],reused:true};
 let area={};if(plan.areaId){const a=await read(()=>service.get("LifeArea",plan.areaId));if(a?.id&&a.archived!==true)area={area_id:a.id};}
 const task=await service.create("Task",{...area,title:p.action,description:"From personal system: "+plan.title+" ("+p.mode+" mode).",status:"open",priority:"could",energy:p.mode==="standard"?"moderate":"very_low",source:"manual",...(p.minutes===null?{}:{estimate_min:p.minutes}),tags:["haven-pathway",tag]});
 if(!task?.id)throw Error("Action not confirmed.");return {record:task,reused:false};
}
