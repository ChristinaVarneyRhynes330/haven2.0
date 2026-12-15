// This planner never creates records until the person confirms the preview.
export const FIRST_DAY_TAG="haven-first-day-v1";
export const FIRST_DAY_AREAS=[
  {name:"Personal",tone:"sage",icon:"user"},
  {name:"Home",tone:"clay",icon:"home"},
  {name:"Family",tone:"rose",icon:"users"},
  {name:"Health",tone:"moss",icon:"heart-pulse"},
  {name:"Finances",tone:"sand",icon:"wallet"},
  {name:"Work",tone:"slate",icon:"briefcase"},
  {name:"Education",tone:"sky",icon:"book-open"},
  {name:"Creative projects",tone:"indigo",icon:"palette"},
];
export const RITUALS=[
  {id:"morning",label:"A gentle beginning",description:"Open the morning check-in when you have room.",to:"/morning",field:"morning_flow_enabled"},
  {id:"evening",label:"A quiet closing",description:"Open the evening reflection when you want to close the day.",to:"/evening",field:"evening_reset_enabled"},
];
export function buildFirstDay({name="",areaNames=[],ritualId="",task=null}={}){
  const areas=FIRST_DAY_AREAS.filter(a=>areaNames.includes(a.name));
  const ritual=RITUALS.find(r=>r.id===ritualId)||null;
  const chosenTask=task&&typeof task.title==="string"&&task.title.trim()&&["very_low","low","moderate"].includes(task.energy)&&Number.isInteger(task.estimate_min)&&task.estimate_min>0&&task.estimate_min<=20
    ?{title:task.title.trim(),description:typeof task.description==="string"?task.description:"",estimate_min:task.estimate_min,energy:task.energy,priority:"could",status:"open",source:"manual",tags:[...new Set(["haven-pathway",FIRST_DAY_TAG,...(Array.isArray(task.tags)?task.tags.filter(t=>typeof t==="string"&&t.length<=80):[])])]}:null;
  return {name:typeof name==="string"?name.trim().slice(0,80):"",areas,ritual,task:chosenTask};
}
const normalizeName=name=>String(name||"").trim().toLowerCase();
async function allRecords(service,entity,filter,read){
  const result=[];
  for(let skip=0;skip<10000;skip+=100){
    const page=await read(()=>service.filter(entity,filter,{sort:"created_date",limit:100,skip}));
    if(!Array.isArray(page))throw new Error("Unexpected record response");
    result.push(...page);
    if(page.length<100)return result;
  }
  throw new Error("Too many records to safely check your existing setup.");
}
// Each retry rereads actual records. Existing completed setup is never recreated.
// This is resumable, not a database transaction; cross-device concurrency is not guaranteed.
export async function saveFirstDay(service,plan,read=work=>work()){
  const profiles=await read(()=>service.filter("Profile",{},{limit:2}));
  if(!Array.isArray(profiles)||profiles.length>1)throw new Error("Your profile needs review before setup can continue.");
  const profile=profiles[0]||null;
  if(profile?.onboarding_complete===true)return {alreadyComplete:true};
  const areas=await allRecords(service,"LifeArea",{},read);
  const results=[];
  let order=Math.max(-1,...areas.map(a=>Number.isFinite(Number(a.order))?Number(a.order):-1))+1;
  for(const area of plan.areas){
    const existing=areas.find(a=>normalizeName(a.name)===normalizeName(area.name)&&a.archived!==true)||areas.find(a=>normalizeName(a.name)===normalizeName(area.name));
    if(existing){results.push({name:existing.name,state:existing.archived===true?"archived":existing.hidden===true?"hidden":"existing"});continue;}
    const created=await service.create("LifeArea",{...area,order:order++,hidden:false,archived:false});
    if(!created?.id)throw new Error("Area creation not confirmed.");
    areas.push(created);results.push({name:created.name||area.name,state:"saved"});
  }
  let task=null;
  if(plan.task){
    const records=await allRecords(service,"Task",{source:"manual"},read);
    task=records.find(t=>Array.isArray(t.tags)&&t.tags.includes(FIRST_DAY_TAG))||null;
    if(!task){
      task=await service.create("Task",plan.task);
      if(!task?.id)throw new Error("Action creation not confirmed.");
    }
  }
  const patch={onboarding_complete:true};
  if(plan.name)patch.preferred_name=plan.name;
  if(plan.ritual)patch[plan.ritual.field]=true;
  // Completion is the final mutation, after the explicitly selected records are confirmed.
  const saved=profile?.id?await service.update("Profile",profile.id,patch):await service.create("Profile",patch);
  if(!saved?.id||saved.onboarding_complete!==true)throw new Error("Setup completion not confirmed.");
  return {alreadyComplete:false,areas:results,task,ritual:plan.ritual};
}
