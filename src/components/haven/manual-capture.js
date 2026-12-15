export const MAX_CAPTURE=12000;
export const MAX_CANDIDATES=40;
const MARK="haven-manual-review-v1";
const direct=work=>work();
export function normalizeCapture(text){
  if(typeof text!=="string"||!text.trim()||text.length>MAX_CAPTURE)throw Error("Enter 1–12000 characters.");
  return text;
}
export function splitCapture(text){
  const raw=normalizeCapture(text);
  const lines=raw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if(lines.length>MAX_CANDIDATES)throw Error("Use at most 40 nonempty lines per review, or keep this capture as an original note.");
  return lines.map((line,i)=>({kind:"note",title:line.slice(0,160),detail:line,reason:MARK,source:"brain_dump",status:"pending",order_index:i}));
}
export function proposalEdit(fields){
  if(!["task","note"].includes(fields.kind))throw Error("Choose task or note.");
  const title=String(fields.title||"").trim(),detail=String(fields.detail||"");
  if(!title||title.length>160||detail.length>MAX_CAPTURE)throw Error("Enter a title of 1–160 characters and detail up to 12000 characters.");
  return {kind:fields.kind,title,detail,area_id:typeof fields.area_id==="string"?fields.area_id:""};
}
async function rows(service,entity,query,read){
  const found=[];
  for(let skip=0;skip<10000;skip+=100){
    const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));
    if(!Array.isArray(page))throw Error("Record read not confirmed.");
    found.push(...page);
    if(page.length<100)return found;
  }
  throw Error("Too many records to safely reconcile.");
}
async function requireDump(service,id,read){
  const dump=await read(()=>service.get("BrainDump",id));
  if(!dump?.id)throw Error("Capture unavailable.");
  return dump;
}
export async function generateCandidates(service,dumpId,read=direct){
  const dump=await requireDump(service,dumpId,read);
  if(dump.status==="reviewed")throw Error("This capture is already reviewed.");
  const old=await rows(service,"Proposal",{dump_id:dumpId},read);
  if(old.length){
    await service.update("BrainDump",dumpId,{item_count:old.length});
    return old;
  }
  const drafts=splitCapture(dump.raw_text).map(p=>({...p,dump_id:dumpId}));
  const saved=await service.bulkCreate("Proposal",drafts);
  if(!Array.isArray(saved)||saved.length!==drafts.length)throw Error("Candidate creation not confirmed.");
  await service.update("BrainDump",dumpId,{item_count:saved.length});
  return saved;
}
async function requireProposal(service,dumpId,id,read){
  const dump=await requireDump(service,dumpId,read);
  if(dump.status==="reviewed")throw Error("This capture is already reviewed.");
  const p=await read(()=>service.get("Proposal",id));
  if(!p?.id||p.dump_id!==dumpId||p.source!=="brain_dump")throw Error("Candidate unavailable.");
  return p;
}
async function findRecord(service,p,read){
  const tag="haven-proposal:"+p.id;
  const matches=[];
  for(const type of ["Task","Note"]){
    const list=await rows(service,type,type==="Task"?{source:"brain_dump"}:{},read);
    for(const record of list)if(Array.isArray(record.tags)&&record.tags.includes(tag))matches.push({type,record});
  }
  if(matches.length>1)throw Error("Multiple linked records require manual review.");
  return matches[0]||null;
}
async function markApproved(service,p,linked){
  const saved=await service.update("Proposal",p.id,{status:"approved",created_record_type:linked.type,created_record_id:linked.record.id});
  if(saved?.status!=="approved")throw Error("Approval not confirmed.");
  return linked;
}
export async function decideCandidate(service,dumpId,id,decision,fields,read=direct){
  if(!["approve","edit","ignore"].includes(decision))throw Error("Unknown decision.");
  const p=await requireProposal(service,dumpId,id,read);
  if(p.status!=="pending")return {alreadyDecided:true,status:p.status};
  // Older AI proposals may have created an untagged record before an interrupted approval.
  // Never silently reapprove these; the independent workflow only approves marked candidates.
  if(p.reason!==MARK&&decision!=="ignore")throw Error("Legacy candidate: keep the original capture and review existing records manually.");
  const existing=p.reason===MARK?await findRecord(service,p,read):null;
  if(existing)return markApproved(service,p,existing);
  if(decision==="ignore"){
    const saved=await service.update("Proposal",p.id,{status:"ignored"});
    if(saved?.status!=="ignored")throw Error("Ignore not confirmed.");
    return {ignored:true};
  }
  const edit=proposalEdit(fields);
  if(edit.area_id){
    const area=await read(()=>service.get("LifeArea",edit.area_id));
    if(!area?.id||area.archived===true)throw Error("Choose an available life area.");
  }
  const updated=await service.update("Proposal",p.id,edit);
  if(!updated?.id)throw Error("Edit not confirmed.");
  if(decision==="edit")return {edited:true};
  const base={title:edit.title,area_id:edit.area_id||"",tags:["haven-proposal:"+p.id]};
  const type=edit.kind==="task"?"Task":"Note";
  const record=await service.create(type,type==="Task"
    ?{...base,description:edit.detail,status:"open",priority:"could",energy:"moderate",source:"brain_dump"}
    :{...base,body:edit.detail,kind:"general"});
  if(!record?.id)throw Error("Record creation not confirmed.");
  return markApproved(service,p,{type,record});
}
export async function finishReview(service,dumpId,read=direct){
  const dump=await requireDump(service,dumpId,read);
  if(dump.status==="reviewed")return dump;
  const list=await rows(service,"Proposal",{dump_id:dumpId},read);
  if(list.some(p=>p.status==="pending"))throw Error("Decide all pending candidates before closing this review.");
  return service.update("BrainDump",dumpId,{status:"reviewed",reviewed_at:new Date().toISOString(),item_count:list.length});
}
export function isManualCandidate(p){return p?.reason===MARK;}
