// Document references are pointers, not uploaded files or verified documents.
import {noteDestination} from "./research-record.js";
export const DOCUMENT_TAG="haven-document-reference-v1";
export const PAGE_SIZE=100;
export const CATEGORIES=["Note","Task","BrainDump","Event","LifeArea","Checkin","LessonProgress","ProgramDay","Reminder","Notification","Affirmation","Proposal","Conversation","AiMemory","Profile"];
const direct=fn=>fn();
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text exceeds its allowed length.");return v.trim();}
export function isDocument(n){return Array.isArray(n?.tags)&&n.tags.includes(DOCUMENT_TAG);}
export function buildDocument(input={}){
 const title=clean(input.title,160),location=clean(input.location,2000);
 if(!title||!location)throw Error("Enter a title and a document location.");
 return {version:1,title,location,context:clean(input.context,6000),edition:clean(input.edition,200),areaId:clean(input.areaId,128)};
}
export function decodeDocument(n){if(!isDocument(n)||typeof n.body!=="string")throw Error("Document reference unavailable.");const d=JSON.parse(n.body);if(d.version!==1)throw Error("Unsupported document reference.");return buildDocument(d);}
export async function saveDocument(service,input,requestId,read=direct){
 const d=buildDocument(input);
 if(typeof requestId!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(requestId))throw Error("Invalid save request.");
 const title="Document reference · "+d.title,key="haven-vault-request:"+requestId,body=JSON.stringify(d),matches=[];
 let complete=false;
 for(let skip=0;skip<10000;skip+=100){
  const page=await read(()=>service.filter("Note",{title},{sort:"id",limit:100,skip}));
  if(!Array.isArray(page))throw Error("Read not confirmed.");
  matches.push(...page.filter(n=>isDocument(n)&&n.tags.includes(key)));
  if(page.length<100){complete=true;break;}
 }
 if(!complete||matches.length>1)throw Error("Reference history requires review.");
 if(matches.length){if(matches[0].body!==body)throw Error("Previous request saved different values.");return matches[0];}
 if(d.areaId){const a=await read(()=>service.get("LifeArea",d.areaId));if(!a?.id||a.archived===true)throw Error("Life area unavailable.");}
 const n=await service.create("Note",{title,body,kind:"general",...(d.areaId?{area_id:d.areaId}:{}),tags:[DOCUMENT_TAG,key]});
 if(!n?.id)throw Error("Reference save not confirmed.");return n;
}
export function recordTitle(entity,row){
 const title=row?.title||row?.name||row?.preferred_name||row?.lesson_id||row?.day_key;
 if(typeof title==="string"&&title.trim())return title;
 if(entity==="BrainDump"&&typeof row?.raw_text==="string"&&row.raw_text.trim())return row.raw_text.trim().slice(0,100);
 return entity+" record";
}
export function recordDestination(entity,row){
 if(!row?.id||!CATEGORIES.includes(entity))return null;
 if(entity==="Note")return noteDestination(row)||{to:"/vault",search:{entity:"Note",record:row.id}};
 if(entity==="BrainDump")return {to:"/brain-dump/$dumpId",params:{dumpId:row.id}};
 if(entity==="Task"&&row.status==="open")return {to:"/focus/$taskId",params:{taskId:row.id}};
 if(entity==="LifeArea")return {to:"/life-areas/$areaId",params:{areaId:row.id}};
 return {to:"/vault",search:{entity,record:row.id}};
}
export function filterPage(rows,entity,query){
 const term=String(query||"").trim().toLowerCase();
 return rows.filter(r=>!term||recordTitle(entity,r).toLowerCase().includes(term)||[r.kind,r.status,r.area_id,r.created_date,...(Array.isArray(r.tags)?r.tags:[])].some(v=>typeof v==="string"&&v.toLowerCase().includes(term)));
}
export function validateSelection(entity,id){return CATEGORIES.includes(entity)&&typeof id==="string"&&/^[a-zA-Z0-9_-]{1,128}$/.test(id);}
