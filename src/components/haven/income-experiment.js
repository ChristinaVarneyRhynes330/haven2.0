import { parseMoney } from "./money-snapshot.js";
export const PLAN_TAG="haven-income-experiment-v1";
export const OBS_TAG="haven-income-observation-v1";
export const FIELDS={"title":120,"skills":2000,"interests":2000,"resources":2000,"constraints":2000,"audience":1000,"hypothesis":1000,"test":160,"signal":1000,"costAssumptions":1500};
function clean(value,max){if(value==null)return "";if(typeof value!=="string"||value.trim().length>max)throw Error("Text exceeds its allowed length.");return value.trim();}

function observationDraft(o){return {version:1,outcome:o.outcome,evidence:o.evidence,reflection:o.reflection,received:o.received===null?"":(o.received/100).toFixed(2),spent:o.spent===null?"":(o.spent/100).toFixed(2)};}

function requestTag(id){if(typeof id!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(id))throw Error("Invalid request.");return "haven-income-request:"+id;}

async function records(service,entity,query,read){
  const found=[];
  for(let skip=0;skip<10000;skip+=100){
    const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));
    if(!Array.isArray(page))throw Error("Record read not confirmed.");
    found.push(...page);if(page.length<100)return found;
  }
  throw Error("Too many records to safely reconcile.");
}

async function saveNote(service,payload,read){
  const matches=(await records(service,"Note",{title:payload.title},read)).filter(n=>Array.isArray(n.tags)&&payload.tags.every(t=>n.tags.includes(t)));
  if(matches.length>1)throw Error("Multiple matching records require review.");
  if(matches.length){if(matches[0].body!==payload.body)throw Error("Previous request contains different values.");return matches[0];}
  const saved=await service.create("Note",payload);
  if(!saved?.id)throw Error("Save not confirmed.");return saved;
}

export function buildExperiment(input={}){
  const fields=Object.fromEntries(Object.entries(FIELDS).map(([key,max])=>[key,clean(input[key],max)]));
  const cost=parseMoney(input.cost??"");
  const minutes=input.minutes===""||input.minutes==null?null:Number(input.minutes);
  if(minutes!==null&&(!Number.isInteger(minutes)||minutes<1||minutes>1440))throw Error("Enter an effort estimate of 1–1440 minutes, or leave it unknown.");
  return {version:1,...fields,title:fields.title||"Income exploration",cost,minutes,zeroCostConfirmed:input.zeroCostConfirmed===true};
}

export function canStart(plan){return Boolean(plan.test&&plan.cost===0&&plan.zeroCostConfirmed);}

export function planDraft(p){return {...p,cost:p.cost===null?"":(p.cost/100).toFixed(2),minutes:p.minutes===null?"":String(p.minutes)};}

export function isExperiment(n){return Array.isArray(n?.tags)&&n.tags.includes(PLAN_TAG);}

export function isObservation(n){return Array.isArray(n?.tags)&&n.tags.includes(OBS_TAG);}

export function decodeExperiment(n){
  if(!isExperiment(n))throw Error("Experiment unavailable.");
  const data=JSON.parse(n.body);if(data.version!==1)throw Error("Unsupported experiment version.");
  return buildExperiment(data);
}

export function buildObservation(input={}){
  const outcome=input.outcome;
  if(!["not_started","in_progress","observed","revise","stop"].includes(outcome))throw Error("Choose an observation status.");
  const evidence=clean(input.evidence,3000),reflection=clean(input.reflection,3000);
  const received=parseMoney(input.received??""),spent=parseMoney(input.spent??"");
  return {version:1,outcome,evidence,reflection,received,spent,net:received===null||spent===null?null:received-spent};
}

export function decodeObservation(n,planId){
  if(!isObservation(n)||!n.tags.includes("haven-income-parent:"+planId))throw Error("Observation unavailable.");
  const data=JSON.parse(n.body);if(data.version!==1)throw Error("Unsupported observation version.");
  return buildObservation(data);
}

export async function saveExperiment(service,plan,id,read=work=>work()){
  const p=buildExperiment(planDraft(plan));
  return saveNote(service,{title:"Income experiment · "+p.title,kind:"general",body:JSON.stringify(planDraft(p)),tags:[PLAN_TAG,requestTag(id)]},read);
}

export async function saveExperimentAction(service,planId,read=work=>work()){
  const plan=decodeExperiment(await read(()=>service.get("Note",planId)));
  if(!canStart(plan))throw Error("Confirm a specific zero-cost test before creating an action.");
  const tag="haven-income-action:"+planId;
  const matches=(await records(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
  if(matches.length>1)throw Error("Multiple linked actions require review.");
  if(matches.length)return {record:matches[0],reused:true};
  const record=await service.create("Task",{title:plan.test,description:"Confirmed zero-cost test from Identity and Income Lab. Check any legal, practical or safety requirements before offering paid work.",status:"open",priority:"could",energy:"low",source:"manual",...(plan.minutes!==null?{estimate_min:plan.minutes}:{}),tags:["haven-pathway",tag]});
  if(!record?.id)throw Error("Action not confirmed.");return {record,reused:false};
}

export async function saveObservation(service,planId,observation,id,read=work=>work()){
  decodeExperiment(await read(()=>service.get("Note",planId)));
  const o=buildObservation(observationDraft(observation));
  return saveNote(service,{title:"Income observation · "+planId,kind:"general",body:JSON.stringify(observationDraft(o)),tags:[OBS_TAG,"haven-income-parent:"+planId,requestTag(id)]},read);
}
