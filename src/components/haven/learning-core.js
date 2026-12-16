// Native reading and confirmed progress. No external AI or speech service.
export const SPEEDS=[0.75,1,1.25,1.5,2];
export function readingSegments(step,{revealed=false,answer=null}={}){
 if(!step)return [];
 const parts=step.kind==="check"?[step.question,...(step.options||[]),...(answer===null?[]:[answer===step.answer?step.right:step.wrong])]:step.kind==="reveal"?[step.prompt,...(revealed?[step.text]:[])]:step.kind==="reflect"?[step.prompt]:[step.title,step.text,...(step.bullets||[])];
 return parts.filter(v=>typeof v==="string"&&v.trim());
}
export function programSegments(day){return [day.title,day.purpose,...(day.intro||[]),day.activity?.title,day.activity?.text,day.lowEnergy,day.complete].filter(v=>typeof v==="string"&&v.trim());}
export function resumeIndex(record,length){const n=Number(record?.step_index);return record?.status==="done"?0:Number.isInteger(n)?Math.max(0,Math.min(length-1,n)):0;}
export async function saveLearningProgress(service,entity,query,patch,read=fn=>fn()){
 if(!["LessonProgress","ProgramDay"].includes(entity))throw Error("Invalid progress entity.");
 const rows=await read(()=>service.filter(entity,query,{limit:2,sort:"id"}));
 if(!Array.isArray(rows)||rows.length>1)throw Error("Progress records need reconciliation.");
 const old=rows[0];
 const next={...patch};
 if(entity==="LessonProgress"&&old?.status==="done"){
  // Re-reading does not erase the existing completion or its date.
  next.status="done";if(old.completed_at!==undefined)next.completed_at=old.completed_at;else delete next.completed_at;
  if(old.step_index!==undefined)next.step_index=old.step_index;else delete next.step_index;
 }
 const saved=old?.id?await service.update(entity,old.id,next):await service.create(entity,{...query,...next});
 if(!saved?.id)throw Error("Progress save not confirmed.");return saved;
}
export async function saveLearningAction(service,key,title,detail,read=fn=>fn()){
 if(typeof key!=="string"||!/^[-a-zA-Z0-9_:]{1,120}$/.test(key)||typeof title!=="string"||!title.trim()||title.length>160)throw Error("Invalid action.");
 const tag="haven-learning-action:"+key,found=[];
 let complete=false;
 for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter("Task",{source:"manual"},{sort:"id",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");found.push(...page.filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag)));if(page.length<100){complete=true;break;}}
 if(!complete||found.length>1)throw Error("Linked actions require review.");
 if(found.length)return {record:found[0],reused:true};
 const record=await service.create("Task",{title:title.trim(),description:String(detail||"").slice(0,6000),status:"open",priority:"could",energy:"low",source:"manual",tags:["haven-pathway",tag]});
 if(!record?.id)throw Error("Action not confirmed.");return {record,reused:false};
}
