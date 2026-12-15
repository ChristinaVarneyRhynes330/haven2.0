// Versioned manual money snapshots. No bank connection or AI.
export const SNAPSHOT_TAG="haven-money-snapshot-v1";
export const MAX_EXPENSES=30;
function validDay(value){
  if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const d=new Date(value+"T00:00:00Z");
  return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;
}

function dollars(cents){return cents===null?"":(cents/100).toFixed(2);}

async function allMatching(service,entity,query,read){
  const found=[];
  for(let skip=0;skip<10000;skip+=100){
    const page=await read(()=>service.filter(entity,query,{sort:"created_date",limit:100,skip}));
    if(!Array.isArray(page))throw Error("Record read not confirmed.");
    found.push(...page);
    if(page.length<100)return found;
  }
  throw Error("Too many records to safely check for duplicates.");
}

export function parseMoney(value){
  if(typeof value!=="string")throw Error("Enter an amount in dollars or leave it blank.");
  const s=value.trim();
  if(!s)return null;
  if(!/^\d{1,9}(?:\.\d{1,2})?$/.test(s))throw Error("Use a nonnegative dollar amount with at most two decimal places.");
  const [whole,fraction=""]=s.split(".");
  return Number(whole)*100+Number(fraction.padEnd(2,"0"));
}

export function buildSnapshot(input){
  if(!input||!validDay(input.asOf)||!validDay(input.through)||input.through<input.asOf)throw Error("Choose a valid snapshot date and a period ending on or after that date.");
  if(!Array.isArray(input.expenses)||input.expenses.length>MAX_EXPENSES)throw Error("Use at most 30 essential expense rows.");
  const available=parseMoney(input.available),expected=parseMoney(input.expected);
  const expenses=input.expenses.map(row=>{
    const name=typeof row?.name==="string"?row.name.trim():"";
    if(!name||name.length>120)throw Error("Give each essential expense a name (up to 120 characters).");
    return {name,amount:parseMoney(row.amount)};
  });
  const knownTotal=expenses.reduce((sum,row)=>sum+(row.amount??0),0);
  const unknownCount=expenses.filter(row=>row.amount===null).length;
  const complete=input.complete===true;
  const exact=available!==null&&complete&&unknownCount===0;
  const knownGap=available===null?null:Math.max(0,knownTotal-available);
  const remaining=exact?available-knownTotal:null;
  const resources=typeof input.resources==="string"?input.resources.trim():"";
  if(resources.length>3000)throw Error("Keep resource notes within 3000 characters.");
  return {version:1,currency:"USD",asOf:input.asOf,through:input.through,available,expected,expenses,complete,resources,knownTotal,unknownCount,knownGap,remaining,exact};
}

export function toDraft(snapshot){
  return {asOf:snapshot.asOf,through:snapshot.through,available:dollars(snapshot.available),expected:dollars(snapshot.expected),expenses:snapshot.expenses.map(e=>({name:e.name,amount:dollars(e.amount)})),complete:snapshot.complete,resources:snapshot.resources};
}

export function snapshotPayload(snapshot,requestId){
  if(typeof requestId!=="string"||!/^[-a-zA-Z0-9]{1,80}$/.test(requestId))throw Error("Invalid snapshot request.");
  const normalized=buildSnapshot(toDraft(snapshot));
  return {title:"Money snapshot · "+normalized.asOf,kind:"general",body:JSON.stringify({version:1,currency:"USD",...toDraft(normalized)}),tags:[SNAPSHOT_TAG,"haven-snapshot-request:"+requestId]};
}

export function isSnapshot(note){return Array.isArray(note?.tags)&&note.tags.includes(SNAPSHOT_TAG);}

export function decodeSnapshot(note){
  if(!isSnapshot(note)||typeof note.body!=="string")throw Error("This record is not a money snapshot.");
  const body=JSON.parse(note.body);
  if(body.version!==1||body.currency!=="USD")throw Error("Unsupported snapshot version.");
  return buildSnapshot(body);
}

export async function saveSnapshot(service,snapshot,requestId,read=work=>work()){
  const payload=snapshotPayload(snapshot,requestId);
  const matches=(await allMatching(service,"Note",{title:payload.title},read)).filter(n=>isSnapshot(n)&&n.tags.includes(payload.tags[1]));
  if(matches.length>1)throw Error("Multiple snapshots need review.");
  if(matches.length){
    if(matches[0].body!==payload.body)throw Error("The previous request saved different values. Open that snapshot before starting a new one.");
    return matches[0];
  }
  const saved=await service.create("Note",payload);
  if(!saved?.id||!isSnapshot(saved))throw Error("Snapshot creation not confirmed.");
  return saved;
}

export async function saveSnapshotAction(service,snapshotId,title,read=work=>work()){
  if(typeof snapshotId!=="string"||!snapshotId||snapshotId.length>128)throw Error("Choose a saved snapshot.");
  const note=await read(()=>service.get("Note",snapshotId));
  decodeSnapshot(note);
  const action=typeof title==="string"?title.trim():"";
  if(!action||action.length>160)throw Error("Enter an action of 1–160 characters.");
  const tag="haven-money-snapshot:"+snapshotId;
  const matches=(await allMatching(service,"Task",{source:"manual"},read)).filter(t=>Array.isArray(t.tags)&&t.tags.includes(tag));
  if(matches.length>1)throw Error("Multiple linked actions require review.");
  if(matches.length)return {record:matches[0],reused:true};
  const record=await service.create("Task",{title:action,description:"Chosen from your saved Financial Reconstruction Lab snapshot dated "+decodeSnapshot(note).asOf+".",status:"open",priority:"could",energy:"low",source:"manual",tags:["haven-pathway",tag]});
  if(!record?.id)throw Error("Action creation not confirmed.");
  return {record,reused:false};
}
