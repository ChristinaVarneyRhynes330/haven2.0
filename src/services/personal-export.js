import { ENTITY_NAMES } from "./entity-contract.js";

export function createBase44ExportReader(client){
  if(!client?.entities)throw new TypeError("Entity provider required");
  return (name,owner,limit,skip)=>client.entities[name].filter({created_by_id:owner},"id",limit,skip);
}

export function createIndependentExportReader(entityService){
  return (name,owner,limit,skip)=>entityService.filter(name,{created_by_id:owner},{sort:"id",limit,skip});
}

export async function exportPersonalRecords({readPage,owner,verifyOwner,now=()=>new Date().toISOString(),pageSize=200,maxRecords=50000}={}){
  if(typeof owner!=="string"||!owner||typeof readPage!=="function"||typeof verifyOwner!=="function")throw new TypeError("Authenticated export reader required");
  if(!Number.isInteger(pageSize)||pageSize<1||pageSize>1000||!Number.isInteger(maxRecords)||maxRecords<1)throw new TypeError("Invalid export limits");
  async function checkIdentity(){if(await verifyOwner()!==owner)throw new Error("Account changed during export; no file was created");}
  await checkIdentity();
  const startedAt=now();
  const records={};
  const counts={};
  let total=0;
  for(const name of Object.keys(ENTITY_NAMES)){
    const seen=new Set();
    const rows=[];
    for(let skip=0;;){
      const result=await readPage(name,owner,pageSize,skip);
      const page=Array.isArray(result)?result:result?.items;
      if(!Array.isArray(page)||page.length>pageSize)throw new Error("Invalid export page for "+name);
      if(page.length===0)break;
      for(const row of page){
        if(!row||row.created_by_id!==owner||typeof row.id!=="string"||!row.id)throw new Error("Unverified record ownership or ID in "+name);
        if(seen.has(row.id))throw new Error("Export pagination repeated a record in "+name+"; retry after changes settle");
        seen.add(row.id);rows.push(row);
        if(++total>maxRecords)throw new Error("Export exceeds browser limit; a server-side export is needed");
      }
      skip+=page.length;
    }
    records[name]=rows;counts[name]=rows.length;
  }
  await checkIdentity();
  return {format:"haven-personal-records",version:1,export_started_at:startedAt,exported_at:now(),scope:"personal entity records only",consistency:"best-effort; not a transactional snapshot",counts,records};
}
