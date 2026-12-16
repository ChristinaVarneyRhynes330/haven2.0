// Manual research; recorded assessments are not independent verification.
import {isProject} from "./project-workspace.js";
export const TAG="haven-research-v1";
export const KINDS=["source","concept","question","claim","synthesis"];
export const STATES=["unreviewed","investigating","supported","contested","unresolved","superseded"];
export const RELATIONS=["supports","contrasts","explains","prerequisite","applies_to","questions","revises","related"];
export const FIELDS={title:160,author:300,publication:120,locator:500,excerpt:6000,understanding:6000,limitations:3000,nextQuestion:2000};
const direct=fn=>fn();
function clean(v,max){if(v==null)return "";if(typeof v!=="string"||v.trim().length>max)throw Error("Text exceeds its allowed length.");return v.trim();}
function ref(v){const s=clean(v,128);if(s&&!/^[a-zA-Z0-9_-]+$/.test(s))throw Error("Invalid record reference.");return s;}
export function sourceUrl(v){const s=clean(v,2048);if(!s)return "";let u;try{u=new URL(s);}catch{throw Error("Enter a valid HTTP or HTTPS source URL.");}if(!["https:","http:"].includes(u.protocol)||u.username||u.password)throw Error("Use HTTP(S) without embedded credentials.");return u.href;}
function request(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid save request.");return "haven-research-request:"+id;}
export function isResearch(n){return Array.isArray(n?.tags)&&n.tags.includes(TAG);}
export function buildResearch(input={}){
 const fields=Object.fromEntries(Object.entries(FIELDS).map(([k,max])=>[k,clean(input[k],max)]));
 if(!fields.title)throw Error("Name the research record.");
 const kind=input.kind||"question",state=input.state||"unreviewed";
 if(!KINDS.includes(kind)||!STATES.includes(state))throw Error("Choose a record type and review state.");
 const links=input.links??[];if(!Array.isArray(links)||links.length>12)throw Error("Use at most 12 connections.");
 const seen=new Set(),connections=[];
 for(const l of links){const id=ref(l.id);if(!id||!RELATIONS.includes(l.relation))throw Error("Choose a valid relationship and record.");const key=l.relation+":"+id;if(!seen.has(key)){seen.add(key);connections.push({id,relation:l.relation});}}
 return {version:1,...fields,kind,state,url:sourceUrl(input.url),links:connections,projectId:ref(input.projectId)};
}
export function decodeResearch(n){if(!isResearch(n)||typeof n.body!=="string")throw Error("Research record unavailable.");const r=JSON.parse(n.body);if(r.version!==1)throw Error("Unsupported research version.");return buildResearch(r);}
async function rows(service,entity,query,read){
 const found=[];for(let skip=0;skip<10000;skip+=100){const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));if(!Array.isArray(page))throw Error("Read not confirmed.");found.push(...page);if(page.length<100)return found;}throw Error("Too many records to safely reconcile.");
}
export async function saveResearch(service,input,req,read=direct){
 const r=buildResearch(input),tag=request(req);
 const payload={title:"Research · "+r.title,kind:"research",body:JSON.stringify(r),tags:[TAG,tag]};
 if(r.projectId)payload.tags.push("haven-research-project:"+r.projectId);
 const matches=(await rows(service,"Note",{title:payload.title},read)).filter(n=>isResearch(n)&&n.tags.includes(tag));
 if(matches.length>1)throw Error("Multiple matching records require review.");
 if(matches.length){if(matches[0].body!==payload.body)throw Error("Previous request saved different values.");return matches[0];}
 if(r.projectId&&!isProject(await read(()=>service.get("Note",r.projectId))))throw Error("Project unavailable.");
 for(const l of r.links)decodeResearch(await read(()=>service.get("Note",l.id)));
 const saved=await service.create("Note",payload);if(!saved?.id)throw Error("Save not confirmed.");return saved;
}
export async function saveResearchAction(service,id,title,read=direct){
 const r=decodeResearch(await read(()=>service.get("Note",id)));
 const action=clean(title,160);if(!action)throw Error("Enter a specific research step.");
 const tag="haven-research-action:"+id;
 const matches=(await rows(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
 if(matches.length>1)throw Error("Multiple linked actions require review.");
 if(matches.length)return {record:matches[0],reused:true};
 const tags=["haven-pathway",tag];if(r.projectId&&isProject(await read(()=>service.get("Note",r.projectId))))tags.push("haven-project-action:"+r.projectId);
 const record=await service.create("Task",{title:action,description:"User-confirmed research step from Research & Knowledge Workspace.",status:"open",priority:"could",energy:"low",source:"manual",tags});
 if(!record?.id)throw Error("Action not confirmed.");return {record,reused:false};
}
export function noteDestination(n){
 if(!n?.id)return null;
 const tags=Array.isArray(n.tags)?n.tags:[];
 const typed=[[TAG,"/research","record"],["haven-project-v1","/projects","project"],["haven-future-direction-v1","/future-self","direction"],["haven-decision-v1","/decisions","decision"],["haven-personal-system-v1","/systems","system"],["haven-income-experiment-v1","/income-lab","experiment"],["haven-money-snapshot-v1","/financial-lab","snapshot"]];
 for(const [tag,to,key] of typed)if(tags.includes(tag))return {to,search:{[key]:n.id}};
 const parents=[["haven-project-parent:","/projects","project"],["haven-future-parent:","/future-self","direction"],["haven-decision-parent:","/decisions","decision"],["haven-system-parent:","/systems","system"],["haven-income-parent:","/income-lab","experiment"]];
 for(const [prefix,to,key] of parents){const tag=tags.find(t=>typeof t==="string"&&t.startsWith(prefix));if(tag){const id=tag.slice(prefix.length);if(/^[a-zA-Z0-9_-]{1,128}$/.test(id))return {to,search:{[key]:id}};}}
 return {to:"/vault",search:{entity:"Note",record:n.id}};
}
