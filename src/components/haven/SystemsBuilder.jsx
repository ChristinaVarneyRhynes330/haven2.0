import {useEffect,useRef,useState} from "react";
import {Link,useNavigate} from "@tanstack/react-router";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import {Surface} from "@/components/shared/Surface";
import {PageHeader} from "@/components/shared/PageHeader";
import {ErrorBlock,LoadingBlock} from "@/components/shared/States";
import {useAuth} from "@/lib/AuthContext";
import {useCollection,useRecord} from "@/lib/data";
import {useAreas} from "@/lib/useAreas";
import {withUserScope} from "@/services/entity-service";
import {withReadDeadline} from "@/lib/read-reliability.js";
import {SYSTEM_FIELDS,MODES,STATUSES,buildSystem,isSystem,isPractice,decodeSystem,buildPractice,decodePractice,saveSystem,savePractice,savePracticeAction} from "./personal-system.js";
const read=fn=>withReadDeadline(fn);
const modeLabels={minimum:"Minimum — difficult days",standard:"Standard — ordinary days",recovery:"Recovery — returning after disruption"};
const statusLabels={planned:"Planned, not attempted",tried:"Tried",used:"Used as chosen",skipped:"Skipped",paused:"Paused"};
const fields=[["purpose","What should this system support?","A need, not a performance target."],["cue","What might remind you to begin?","An existing activity, place or signal."],["minimum",modeLabels.minimum,"The smallest helpful version."],["standard",modeLabels.standard,"A sustainable ordinary version."],["recovery",modeLabels.recovery,"A way to return without catching up."],["fallback","Fallback if the plan is not workable","Pause, ask for support, or choose another version."],["resources","Resources and support","What would make this possible?"],["review","When or how to review it","An optional interval or condition; no reminder is scheduled."]];
async function exclusive(owner,work){
 if(!owner)throw Error("Verified account required.");
 const run=()=>withUserScope(owner,work);
 return typeof navigator!=="undefined"&&navigator.locks?.request?navigator.locks.request("haven-personal-systems",{ifAvailable:true},held=>{if(!held)throw Error("Another system operation is running.");return run();}):run();
}
function Summary({plan,area}){
 return <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">{plan.title}</h2><p className="text-sm text-muted-foreground">Life area: {plan.areaId?(area?.name||"Assigned area unavailable"):"Unassigned"}</p><dl className="space-y-3 text-sm">{fields.map(([key,label])=><div key={key}><dt className="font-medium">{label}</dt><dd className="whitespace-pre-wrap break-words text-muted-foreground">{plan[key]||"Not chosen"}</dd></div>)}</dl>{plan.previousId&&<Button asChild variant="outline"><Link to="/systems" search={{system:plan.previousId}}>Open previous version</Link></Button>}</Surface>;
}
function Editor({owner,initial,onCancel}){
 const navigate=useNavigate(),{areas,byId,error:areaError,loading:areaLoading}=useAreas();
 const [draft,setDraft]=useState(initial||{...Object.fromEntries(Object.keys(SYSTEM_FIELDS).map(k=>[k,""])),areaId:"",previousId:""});
 const [preview,setPreview]=useState(null),[attempted,setAttempted]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const lock=useRef(false),request=useRef(null);
 const patch=p=>{setDraft(d=>({...d,...p}));setPreview(null);setError("");};
 async function save(){
  if(lock.current||!preview||!owner)return;lock.current=true;setBusy(true);setAttempted(true);setError("");
  try{request.current??=crypto.randomUUID();const saved=await exclusive(owner,s=>saveSystem(s,preview,request.current,read));await navigate({to:"/systems",search:{system:saved.id}});onCancel?.();}
  catch{setError("Save not confirmed. Retry the same choices or check saved systems before creating another.");}
  finally{lock.current=false;setBusy(false);}
 }
 return <div className="space-y-4"><Surface className="space-y-4 p-5"><h2 className="font-display text-xl">{draft.previousId?"Revise as a new version":"Build a system that adapts"}</h2><p className="text-sm">All fields are optional. You can design just one mode and add the others later. Nothing repeats automatically.</p>
 <label className="block text-sm">System name<Input className="mt-1" maxLength={120} value={draft.title} disabled={attempted} onChange={e=>patch({title:e.target.value})}/></label>
 <label className="block text-sm">Life area<select className="mt-1 block w-full rounded border bg-background p-2" value={draft.areaId} disabled={attempted||areaLoading||!!areaError} onChange={e=>patch({areaId:e.target.value})}><option value="">Unassigned</option>{draft.areaId&&!areas.some(a=>a.id===draft.areaId)&&<option value={draft.areaId}>Previously assigned area (unavailable)</option>}{areas.filter(a=>!a.hidden).map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>{areaError&&<p className="text-sm">Life areas could not load. You can still save an unassigned system.</p>}
 {fields.map(([key,label,hint])=><label key={key} className="block text-sm">{label}<Textarea className="mt-1" rows={3} maxLength={SYSTEM_FIELDS[key]} placeholder={hint} value={draft[key]} disabled={attempted} onChange={e=>patch({[key]:e.target.value})}/></label>)}
 </Surface>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
 {!attempted&&<Button onClick={()=>{try{setPreview(buildSystem(draft));setError("");}catch(e){setError(e.message);}}}>Preview system</Button>}
 {preview&&<><Summary plan={preview} area={byId[preview.areaId]}/><Button disabled={busy||!owner} onClick={save}>{busy?"Saving…":attempted?"Retry confirmed system":"Confirm and save system"}</Button></>}{onCancel&&!busy&&<Button variant="outline" onClick={onCancel}>Return to saved version</Button>}</div>;
}
function PracticeAction({systemId,n,owner,practice}){
 const [busy,setBusy]=useState(false),[result,setResult]=useState(null),[error,setError]=useState("");const lock=useRef(false);
 async function add(){if(lock.current||!owner)return;lock.current=true;setBusy(true);setError("");try{setResult(await exclusive(owner,s=>savePracticeAction(s,systemId,n.id,read)));}catch{setError("Action not confirmed. Check your actions before retrying.");}finally{lock.current=false;setBusy(false);}}
 if(!practice.action)return null;
 return <div className="space-y-2"><p>Chosen next action: {practice.action}</p>{result?<p role="status">{result.reused?"Existing action: ":"Saved action: "}{result.record.title} · {result.record.status}</p>:<Button size="sm" disabled={busy||!owner} onClick={add}>{busy?"Saving…":"Confirm and save this action"}</Button>}{error&&<p role="alert" className="text-destructive">{error}</p>}</div>;
}
function Practice({id,plan,owner}){
 const history=useCollection("Note",{title:"System practice · "+id},{sort:"-created_date",limit:100});
 const initial={mode:"minimum",status:"planned",action:"",minutes:"",reflection:""};
 const [draft,setDraft]=useState(initial),[preview,setPreview]=useState(null),[busy,setBusy]=useState(false),[attempted,setAttempted]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const lock=useRef(false),request=useRef(null);
 const patch=p=>{setDraft(d=>({...d,...p}));setPreview(null);setError("");setNotice("");};
 async function save(){if(lock.current||!preview||!owner)return;lock.current=true;setBusy(true);setAttempted(true);setError("");try{request.current??=crypto.randomUUID();await exclusive(owner,s=>savePractice(s,id,preview,request.current,read));request.current=null;setDraft(initial);setPreview(null);setAttempted(false);setNotice("Practice record saved. No task was created.");await history.reload();}catch{setError("Save not confirmed. Retry the same practice record to reconcile a prior save.");}finally{lock.current=false;setBusy(false);}}
 return <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">Choose how to use this system</h2><p className="text-sm">Choose a mode for this instance. A plan, a pause and a completed practice are different; no streak or score is recorded.</p>
 <label className="block text-sm">Mode<select className="mt-1 block w-full rounded border bg-background p-2" disabled={attempted} value={draft.mode} onChange={e=>patch({mode:e.target.value,action:""})}>{MODES.map(m=><option value={m} key={m}>{modeLabels[m]}</option>)}</select></label>
 <p className="whitespace-pre-wrap break-words text-sm">{plan[draft.mode]||"This version is not defined. You can record a pause or revise the system."}</p>
 <label className="block text-sm">What happened?<select className="mt-1 block w-full rounded border bg-background p-2" disabled={attempted} value={draft.status} onChange={e=>patch({status:e.target.value,...(["paused","skipped"].includes(e.target.value)?{action:"",minutes:""}:{})})}>{STATUSES.map(s=><option key={s} value={s}>{statusLabels[s]}</option>)}</select></label>
 <label className="block text-sm">Reflection or adjustment<Textarea className="mt-1" rows={3} maxLength={3000} disabled={attempted} value={draft.reflection} onChange={e=>patch({reflection:e.target.value})} placeholder="What helped? What would you change?"/></label>
 {plan[draft.mode]&&!["paused","skipped"].includes(draft.status)&&<><label className="block text-sm">Optional next action<Input className="mt-1" maxLength={160} disabled={attempted} value={draft.action} onChange={e=>patch({action:e.target.value})} placeholder="A small action you choose"/></label><label className="block text-sm">Estimated minutes (optional)<Input className="mt-1" inputMode="numeric" disabled={attempted} value={draft.minutes} onChange={e=>patch({minutes:e.target.value})}/></label></>}
 {!attempted&&<Button variant="outline" onClick={()=>{try{setPreview(buildPractice(draft));setError("");}catch(e){setError(e.message);}}}>Preview practice record</Button>}
 {preview&&<div className="space-y-2 rounded border p-3 text-sm"><p>{modeLabels[preview.mode]} · {statusLabels[preview.status]}</p><p className="whitespace-pre-wrap break-words">{preview.reflection||"No reflection entered."}</p><p>{preview.action?"Optional next action: "+preview.action:"No action selected."}</p><Button disabled={busy||!owner} onClick={save}>{busy?"Saving…":attempted?"Retry practice record":"Confirm and save practice"}</Button></div>}
 {notice&&<p role="status">{notice}</p>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
 <h3 className="font-medium">Practice history</h3>{history.loading?<LoadingBlock rows={2}/>:history.error?<ErrorBlock message="Practice history unavailable." onRetry={history.reload}/>:history.items.filter(isPractice).map(n=>{try{const p=decodePractice(n,id);return <div key={n.id} className="space-y-2 rounded border p-3 text-sm"><p className="font-medium">{modeLabels[p.mode]} · {statusLabels[p.status]}</p><p className="text-xs text-muted-foreground">{n.created_date?new Date(n.created_date).toLocaleString():""}</p><p className="whitespace-pre-wrap break-words">{p.reflection}</p><PracticeAction systemId={id} n={n} practice={p} owner={owner}/></div>;}catch{return <p key={n.id}>Unsupported practice record.</p>;}})}
 {!history.loading&&!history.error&&!history.items.filter(isPractice).length&&<p className="text-sm">No practice records yet.</p>}<p className="text-xs text-muted-foreground">Latest 100 entries for this version. Entries record your own observations, not automatically measured outcomes.</p></Surface>;
}
function Saved({id,owner}){
 const record=useRecord("Note",id),{byId}=useAreas();const [revise,setRevise]=useState(false);
 if(record.loading)return <LoadingBlock/>;
 if(record.error)return <ErrorBlock message="System could not load." onRetry={record.reload}/>;
 let plan;try{plan=decodeSystem(record.record);}catch{return <ErrorBlock message="System unavailable or unsupported."/>;}
 if(revise)return <Editor owner={owner} initial={{...plan,previousId:id}} onCancel={()=>setRevise(false)}/>;
 return <div className="space-y-4"><Summary plan={plan} area={byId[plan.areaId]}/><Button variant="outline" onClick={()=>setRevise(true)}>Revise as a new version</Button><Practice id={id} plan={plan} owner={owner}/><div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link to="/execution">Open Execution</Link></Button><Button asChild variant="outline"><Link to="/today">Open Today</Link></Button><Button asChild variant="outline"><Link to="/systems" search={{}}>Create another system</Link></Button></div></div>;
}
export function SystemsBuilder({systemId}){
 const {user}=useAuth();const history=useCollection("Note",{},{sort:"-created_date",limit:200});const previous=useRef(systemId);
 useEffect(()=>{if(previous.current!==systemId){previous.current=systemId;history.reload();}},[systemId,history.reload]);
 const systems=history.items.filter(isSystem);
 return <div className="space-y-6"><PageHeader eyebrow="Executive Function · Personal systems" title="Build around your real capacity." description="Create adaptable systems, choose a mode, record what happens and revise without starting over."/><div className="flex flex-wrap gap-2">{[[16,"Understand Your Capacity"],[27,"Low-Maintenance Financial Routine"],[29,"Minimum Viable Financial System"]].map(([day,label])=><Button key={day} asChild variant="outline"><Link to="/program/$day" params={{day:String(day)}}>{label}</Link></Button>)}</div>{systemId?<Saved key={systemId} id={systemId} owner={user?.id}/>:<Editor owner={user?.id}/>}
 <Surface className="space-y-3 p-4"><div className="flex justify-between gap-2"><h2 className="font-display text-xl">Saved systems and versions</h2><Button size="sm" variant="outline" onClick={history.reload}>Refresh</Button></div><p className="text-xs text-muted-foreground">Systems among the latest 200 notes. Older versions remain saved.</p>{history.loading?<LoadingBlock rows={2}/>:history.error?<ErrorBlock message="History unavailable." onRetry={history.reload}/>:systems.length?systems.map(n=><Link key={n.id} to="/systems" search={{system:n.id}} className="block rounded border p-3 text-sm">{n.title}<span className="ml-2 text-xs text-muted-foreground">{n.created_date?new Date(n.created_date).toLocaleString():""}</span></Link>):<p className="text-sm">No systems in the loaded history.</p>}</Surface></div>;
}
