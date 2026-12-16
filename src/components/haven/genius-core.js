// Explicit, bounded context read and a manual editorial draft. Not an AI model.
export function assembleContext({tasks=[],events=[],checkins=[],notes=[]},day){
 const open=tasks.filter(t=>t.status==="open");
 const due=open.filter(t=>typeof t.due_date==="string"&&t.due_date.slice(0,10)===day);
 const waiting=open.filter(t=>t.priority==="waiting"||Boolean(t.waiting_on));
 return {day,open,due,waiting,events:events.filter(e=>typeof e.start_at==="string"&&e.start_at.slice(0,10)===day),checkins,notes};
}
export function buildBrief(input={},context){
 const selected=Array.isArray(input.taskIds)?[...new Set(input.taskIds)]:[];
 if(selected.length>5||selected.some(id=>!context.open.some(t=>t.id===id)))throw Error("Choose up to five available open actions.");
 const clean=(v,max)=>{if(typeof v!=="string"||v.trim().length>max)throw Error("Text too long.");return v.trim();};
 return {version:1,day:context.day,taskIds:selected,intention:clean(input.intention||"",2000),constraints:clean(input.constraints||"",2000),next:clean(input.next||"",160)};
}
export async function saveBrief(service,draft,requestId,read=fn=>fn()){
 if(!/^[-a-zA-Z0-9]{1,80}$/.test(requestId)||draft.version!==1)throw Error("Invalid request.");
 const title="Genius planning note · "+draft.day,key="haven-genius-request:"+requestId,body=JSON.stringify(draft);
 const found=[];let complete=false;
 for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter("Note",{title},{sort:"id",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");found.push(...page.filter(n=>Array.isArray(n.tags)&&n.tags.includes(key)));if(page.length<100){complete=true;break;}}
 if(!complete||found.length>1)throw Error("Save history requires review.");
 if(found.length){if(found[0].body!==body)throw Error("Earlier request differs.");return found[0];}
 for(const id of draft.taskIds){const t=await read(()=>service.get("Task",id));if(!t?.id||t.status!=="open")throw Error("Selected action is no longer open.");}
 const n=await service.create("Note",{title,body,kind:"general",tags:["haven-genius-brief-v1",key],linked_task_ids:draft.taskIds});
 if(!n?.id)throw Error("Save not confirmed.");return n;
}
