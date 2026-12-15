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
import {withUserScope} from "@/services/entity-service";
import {withReadDeadline} from "@/lib/read-reliability.js";
import {FIELDS,buildExperiment,canStart,isExperiment,isObservation,decodeExperiment,buildObservation,decodeObservation,saveExperiment,saveExperimentAction,saveObservation} from "./income-experiment.js";
const read=work=>withReadDeadline(work);
const money=n=>n===null?"Unknown":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n/100);
const statusLabels={not_started:"Not started",in_progress:"In progress",observed:"Evidence recorded",revise:"Revise or try another approach",stop:"Discontinue"};
async function exclusive(owner,work){
 if(!owner)throw Error("Verified account required.");
 const run=()=>withUserScope(owner,work);
 return typeof navigator!=="undefined"&&navigator.locks?.request?navigator.locks.request("haven-income-lab",{ifAvailable:true},held=>{if(!held)throw Error("Another income-lab operation is running.");return run();}):run();
}
const fields=[
 ["skills","Skills and experience","What can you already do? Include everyday and unpaid experience."],
 ["interests","Interests","What would you like to explore or learn?"],
 ["resources","Available resources","Tools, time, knowledge, access, people or free resources."],
 ["constraints","Real constraints","Capacity, childcare, transport, safety, access, or requirements you need to check."],
 ["audience","Who might need this?","Describe a person or group, without entering private contact information."],
 ["hypothesis","What might be useful to them?","A possibility to investigate, not an earnings prediction."],
 ["signal","What would count as evidence?","For example, a response, a request for details, or an indication that the idea is not useful."],
 ["costAssumptions","Costs and requirements to investigate","What would offering the service or product eventually require? Unknown is a valid answer."]
];
function Summary({plan:p}){
 return <Surface className="space-y-3 p-5"><h2 className="font-display text-xl">{p.title}</h2><dl className="space-y-3 text-sm">{fields.map(([key,label])=><div key={key}><dt className="font-medium">{label}</dt><dd className="whitespace-pre-wrap break-words text-muted-foreground">{p[key]||"Not supplied"}</dd></div>)}<div><dt className="font-medium">Small test</dt><dd>{p.test||"Not chosen"}</dd></div><div><dt className="font-medium">Estimated test cost / effort</dt><dd>{money(p.cost)} · {p.minutes===null?"Unknown effort":p.minutes+" min"}</dd></div></dl><p className="text-sm">{canStart(p)?"You confirmed this specific test requires no new spending.":"This is an exploration record, not a confirmed zero-cost test."}</p><p className="text-xs text-muted-foreground">No earnings are estimated or guaranteed. Check applicable requirements before offering or accepting paid work.</p></Surface>;
}
function Editor({owner}){
 const navigate=useNavigate();
 const [draft,setDraft]=useState({...Object.fromEntries(Object.keys(FIELDS).map(k=>[k,""])),cost:"",minutes:"",zeroCostConfirmed:false});
 const [preview,setPreview]=useState(null),[attempted,setAttempted]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const lock=useRef(false),request=useRef(null);
 const patch=p=>{setDraft(d=>({...d,...p}));setPreview(null);setError("");};
 function review(){try{setPreview(buildExperiment(draft));setError("");}catch(e){setError(e.message);}}
 async function save(){
  if(lock.current||!preview||!owner)return;lock.current=true;setBusy(true);setAttempted(true);setError("");
  try{request.current??=crypto.randomUUID();const n=await exclusive(owner,s=>saveExperiment(s,preview,request.current,read));await navigate({to:"/income-lab",search:{experiment:n.id}});}
  catch{setError("Save not confirmed. Retry these same choices, or check saved experiments before starting another.");}
  finally{lock.current=false;setBusy(false);}
 }
 return <div className="space-y-4">
 <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">1. Recognize what you already have</h2><p className="text-sm">All fields are optional. You do not need a business idea, a bank account, or a finished skills list.</p><label className="block text-sm">Experiment name<Input className="mt-1" value={draft.title} disabled={attempted} maxLength={FIELDS.title} onChange={e=>patch({title:e.target.value})}/></label>{fields.slice(0,4).map(([key,label,hint])=><label key={key} className="block text-sm">{label}<Textarea className="mt-1" rows={3} value={draft[key]} maxLength={FIELDS[key]} placeholder={hint} disabled={attempted} onChange={e=>patch({[key]:e.target.value})}/></label>)}</Surface>
 <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">2. Explore one possibility</h2>{fields.slice(4).map(([key,label,hint])=><label key={key} className="block text-sm">{label}<Textarea className="mt-1" rows={3} value={draft[key]} maxLength={FIELDS[key]} placeholder={hint} disabled={attempted} onChange={e=>patch({[key]:e.target.value})}/></label>)}</Surface>
 <Surface className="space-y-3 p-5"><h2 className="font-display text-xl">3. Design a small test</h2><p className="text-sm">A test can be a conversation or a research step. It does not need to involve a sale, spending, or making a promise to anyone.</p>
 <label className="block text-sm">One test action<Input className="mt-1" maxLength={160} value={draft.test} disabled={attempted} onChange={e=>patch({test:e.target.value})} placeholder="What could I learn without spending money?"/></label>
 <label className="block text-sm">Estimated test cost (USD)<Input className="mt-1" inputMode="decimal" value={draft.cost} disabled={attempted} onChange={e=>patch({cost:e.target.value})} placeholder="Unknown — enter 0 only if known"/></label>
 <label className="block text-sm">Estimated effort in minutes<Input className="mt-1" inputMode="numeric" value={draft.minutes} disabled={attempted} onChange={e=>patch({minutes:e.target.value})} placeholder="Unknown"/></label>
 <label className="flex gap-2 text-sm"><input type="checkbox" checked={draft.zeroCostConfirmed} disabled={attempted} onChange={e=>patch({zeroCostConfirmed:e.target.checked})}/>I have checked that this specific test needs no new spending.</label></Surface>
 {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
 {!attempted&&<Button onClick={review}>Preview exploration</Button>}{preview&&<><Summary plan={preview}/><Button disabled={busy||!owner} onClick={save}>{busy?"Saving…":attempted?"Retry confirmed record":"Confirm and save exploration"}</Button><p className="text-xs text-muted-foreground">No action or observation is created by this save.</p></>}
 </div>;
}
function Evidence({id,owner}){
 const history=useCollection("Note",{title:"Income observation · "+id},{sort:"-created_date",limit:100});
 const initial={outcome:"not_started",evidence:"",reflection:"",received:"",spent:""};
 const [draft,setDraft]=useState(initial),[preview,setPreview]=useState(null),[busy,setBusy]=useState(false),[attempted,setAttempted]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const lock=useRef(false),request=useRef(null);
 const patch=p=>{setDraft(d=>({...d,...p}));setPreview(null);setNotice("");setError("");};
 async function save(){
  if(lock.current||!preview||!owner)return;lock.current=true;setBusy(true);setAttempted(true);setError("");
  try{request.current??=crypto.randomUUID();await exclusive(owner,s=>saveObservation(s,id,preview,request.current,read));request.current=null;setDraft(initial);setPreview(null);setAttempted(false);setNotice("Observation saved.");await history.reload();}
  catch{setError("Save not confirmed. Retry the same observation to reconcile a prior save.");}
  finally{lock.current=false;setBusy(false);}
 }
 return <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">Record what actually happened</h2><p className="text-sm">An observation can be a lack of response, a reason to stop, or an idea to revise. Do not record expected income as received.</p>
 <label className="block text-sm">Status<select className="mt-1 block w-full rounded border bg-background p-2" value={draft.outcome} disabled={attempted} onChange={e=>patch({outcome:e.target.value})}>{Object.entries(statusLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 {["evidence","reflection"].map(k=><label key={k} className="block text-sm">{k==="evidence"?"Evidence or observations":"What did you learn? What could change?"}<Textarea className="mt-1" rows={3} maxLength={3000} disabled={attempted} value={draft[k]} onChange={e=>patch({[k]:e.target.value})}/></label>)}
 {["received","spent"].map(k=><label key={k} className="block text-sm">{k==="received"?"Actual money received (USD)":"Actual money spent (USD)"}<Input className="mt-1" inputMode="decimal" disabled={attempted} value={draft[k]} placeholder="Unknown — enter 0 if confirmed" onChange={e=>patch({[k]:e.target.value})}/></label>)}
 {!attempted&&<Button variant="outline" onClick={()=>{try{setPreview(buildObservation(draft));setError("");}catch(e){setError(e.message);}}}>Preview observation</Button>}
 {preview&&<><p className="text-sm">Observed net cash for this entry: {money(preview.net)}. This is not profit or an earnings forecast.</p><Button disabled={busy||!owner} onClick={save}>{busy?"Saving…":attempted?"Retry observation":"Confirm and save observation"}</Button></>}
 {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}{notice&&<p role="status">{notice}</p>}
 <h3 className="font-medium">Previous observations</h3>
 {history.loading?<LoadingBlock rows={2}/>:history.error?<ErrorBlock message="Observations unavailable." onRetry={history.reload}/>:history.items.filter(isObservation).map(n=>{try{const o=decodeObservation(n,id);return <div className="space-y-1 rounded border p-3 text-sm" key={n.id}><p className="font-medium">{statusLabels[o.outcome]}</p><p className="text-xs text-muted-foreground">{n.created_date?new Date(n.created_date).toLocaleString():""}</p><p className="whitespace-pre-wrap break-words">{o.evidence||"No evidence entered."}</p><p className="whitespace-pre-wrap break-words">{o.reflection}</p><p>Received: {money(o.received)} · Spent: {money(o.spent)} · Net cash: {money(o.net)}</p></div>;}catch{return <p key={n.id}>Unsupported observation record.</p>;}})}
 {!history.loading&&!history.error&&!history.items.filter(isObservation).length&&<p className="text-sm">No observations recorded.</p>}<p className="text-xs text-muted-foreground">Showing up to 100 latest observation records. Entries are separate, not cumulative earnings.</p>
 </Surface>;
}
function Saved({id,owner}){
 const record=useRecord("Note",id),[busy,setBusy]=useState(false),[result,setResult]=useState(null),[error,setError]=useState("");
 const lock=useRef(false);
 if(record.loading)return <LoadingBlock/>;
 if(record.error)return <ErrorBlock message="Experiment unavailable." onRetry={record.reload}/>;
 let plan;try{plan=decodeExperiment(record.record);}catch{return <ErrorBlock message="Experiment unavailable or unsupported."/>;}
 async function start(){
  if(lock.current||!owner)return;lock.current=true;setBusy(true);setError("");
  try{setResult(await exclusive(owner,s=>saveExperimentAction(s,id,read)));}
  catch{setError("Action not confirmed. Check your actions before retrying; a previously saved action will be reused.");}
  finally{lock.current=false;setBusy(false);}
 }
 return <div className="space-y-4"><Summary plan={plan}/><Surface className="space-y-3 p-4"><h2 className="font-medium">Put the test into practice</h2>{canStart(plan)?result?<p role="status">{result.reused?"Existing action: ":"Saved action: "}{result.record.title} · {result.record.status}</p>:<Button onClick={start} disabled={busy||!owner}>{busy?"Saving…":"Confirm and save test action"}</Button>:<p className="text-sm">Keep exploring. A specific test with confirmed zero new cost is needed to create an action here. Start a new exploration with revised choices whenever you want.</p>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link to="/execution">Open Execution</Link></Button><Button asChild variant="outline"><Link to="/tasks" search={{view:"unscheduled"}}>Open unscheduled actions</Link></Button></div></Surface><Evidence id={id} owner={owner}/><Button asChild variant="outline"><Link to="/income-lab" search={{}}>Start another exploration</Link></Button></div>;
}
export function IncomeLab({experimentId}){
 const {user}=useAuth();
 const history=useCollection("Note",{},{sort:"-created_date",limit:200}),previous=useRef(experimentId);
 useEffect(()=>{if(previous.current!==experimentId){previous.current=experimentId;history.reload();}},[experimentId,history.reload]);
 const plans=history.items.filter(isExperiment);
 return <div className="space-y-6"><PageHeader eyebrow="Identity & Income" title="Discover what you can develop and offer." description="Recognize your resources, test a possibility without new spending, and learn from real evidence. No promise of income."/><div className="flex flex-wrap gap-2">{[[15,"Recognize Your Skills"],[17,"Identify a Possible Income Pathway"],[20,"Explore the Real Cost of an Opportunity"]].map(([day,label])=><Button key={day} asChild variant="outline"><Link to="/program/$day" params={{day:String(day)}}>{label}</Link></Button>)}</div>
 {experimentId?<Saved key={experimentId} id={experimentId} owner={user?.id}/>:<Editor owner={user?.id}/>}
 <Surface className="space-y-3 p-4"><div className="flex justify-between gap-2"><h2 className="font-display text-xl">Saved explorations</h2><Button size="sm" variant="outline" onClick={history.reload}>Refresh</Button></div><p className="text-xs text-muted-foreground">Showing experiments among the latest 200 notes. Older plans remain saved.</p>{history.loading?<LoadingBlock rows={2}/>:history.error?<ErrorBlock message="History could not load." onRetry={history.reload}/>:plans.length?plans.map(n=><Link key={n.id} className="block rounded border p-3 text-sm" to="/income-lab" search={{experiment:n.id}}>{n.title}</Link>):<p className="text-sm">No experiments in the loaded history.</p>}</Surface></div>;
}
