import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Surface } from "@/components/shared/Surface";
import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorBlock, LoadingBlock } from "@/components/shared/States";
import { useAuth } from "@/lib/AuthContext";
import { useCollection, useRecord } from "@/lib/data";
import { withUserScope } from "@/services/entity-service";
import { withReadDeadline } from "@/lib/read-reliability.js";
import { MAX_EXPENSES, buildSnapshot, isSnapshot, decodeSnapshot, saveSnapshot, saveSnapshotAction } from "./money-snapshot.js";

const read=work=>withReadDeadline(work);
const money=value=>value===null?"Unknown":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value/100);
function dateKey(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
function emptyDraft(){const now=new Date(),end=new Date(now);end.setDate(end.getDate()+7);return {asOf:dateKey(now),through:dateKey(end),available:"",expected:"",expenses:[],complete:false,resources:""};}
async function exclusive(owner,work){
  if(!owner)throw Error("Verified account required.");
  const run=()=>withUserScope(owner,work);
  return typeof navigator!=="undefined"&&navigator.locks?.request?navigator.locks.request("haven-financial-lab",{ifAvailable:true},held=>{if(!held)throw Error("A financial record is being saved in another tab.");return run();}):run();
}
function MoneyField({label,value,onChange,disabled}){
  return <label className="block text-sm font-medium">{label}<Input className="mt-1" inputMode="decimal" placeholder="Unknown (leave blank)" value={value} onChange={e=>onChange(e.target.value)} disabled={disabled}/><span className="mt-1 block text-xs text-muted-foreground">Enter 0 only if the amount is known to be zero.</span></label>;
}
function Summary({snapshot:s}){
  return <Surface className="space-y-3 p-5">
    <h2 className="font-display text-2xl">Your snapshot</h2>
    <p className="text-sm text-muted-foreground">{s.asOf} through {s.through} · USD · based only on what you entered</p>
    <dl className="grid gap-3 sm:grid-cols-2">
      <div><dt className="text-sm text-muted-foreground">Available money now</dt><dd className="text-xl font-medium">{money(s.available)}</dd></div>
      <div><dt className="text-sm text-muted-foreground">Known essential costs</dt><dd className="text-xl font-medium">{money(s.knownTotal)}</dd></div>
      <div><dt className="text-sm text-muted-foreground">Expected money (not available yet)</dt><dd className="text-xl font-medium">{money(s.expected)}</dd></div>
      <div><dt className="text-sm text-muted-foreground">{s.exact?"Funding gap":"Gap against known costs only"}</dt><dd className="text-xl font-medium">{money(s.knownGap)}</dd></div>
    </dl>
    {s.exact?<p className="text-sm">{s.remaining>=0?money(s.remaining)+" remains after the listed essential costs. This is not a recommendation to spend it.":money(-s.remaining)+" more is needed to cover the listed essentials."}</p>:<p className="text-sm" role="status">The full position is not known. {s.available===null?"Available money is unknown. ":""}{s.unknownCount?s.unknownCount+" expense amount(s) are unknown. ":""}{!s.complete?"The list has not been confirmed complete. ":""}A zero gap against known costs does not establish that your needs are covered.</p>}
    <p className="text-xs text-muted-foreground">This compares money available now with costs you listed for this period. It is not a timing forecast, bank balance, or credit assessment.</p>
  </Surface>;
}
function SavedSnapshot({id,userId}){
  const record=useRecord("Note",id);
  const [title,setTitle]=useState(""),[busy,setBusy]=useState(false),[result,setResult]=useState(null),[error,setError]=useState("");
  const lock=useRef(false);
  if(record.loading)return <LoadingBlock/>;
  if(record.error)return <ErrorBlock message="Snapshot could not be loaded." onRetry={record.reload}/>;
  let snapshot;try{snapshot=decodeSnapshot(record.record);}catch{return <ErrorBlock message="This snapshot is unavailable or uses an unsupported format."/>;}
  async function add(){
    if(lock.current||!userId)return;
    lock.current=true;setBusy(true);setError("");
    try{setResult(await exclusive(userId,service=>saveSnapshotAction(service,id,title,read)));}
    catch{setError("Action not confirmed. Check your actions, then retry to reconcile any already saved record.");}
    finally{lock.current=false;setBusy(false);}
  }
  return <div className="space-y-4">
    <Summary snapshot={snapshot}/>
    <Surface className="space-y-3 p-4"><h2 className="font-medium">Essential expenses in this snapshot</h2>{snapshot.expenses.length?<ul className="space-y-2">{snapshot.expenses.map((e,i)=><li key={i} className="flex justify-between gap-3 text-sm"><span>{e.name}</span><span>{money(e.amount)}</span></li>)}</ul>:<p className="text-sm">No expenses entered.</p>}
      {snapshot.resources&&<><h3 className="font-medium">Resources and possibilities</h3><p className="whitespace-pre-wrap break-words text-sm">{snapshot.resources}</p></>}
    </Surface>
    <Surface className="space-y-3 p-4"><h2 className="font-display text-xl">Choose one next action</h2><p className="text-sm">Optional. You might check an unknown amount, identify a source of support, or explore an income possibility. Nothing is scheduled.</p>
      {!result?<><label className="block text-sm">Your action<Input className="mt-1" value={title} onChange={e=>setTitle(e.target.value)} disabled={busy} maxLength={160} placeholder="What would be useful next?"/></label><Button disabled={busy||!title.trim()||!userId} onClick={add}>{busy?"Saving…":"Confirm and save action"}</Button><p className="text-xs text-muted-foreground">One linked action per saved snapshot. If one was already created, it is reused rather than duplicated.</p></>:<p role="status" className="text-sm">{result.reused?"Existing linked action: ":"Saved action: "}{result.record.title} · {result.record.status}</p>}
      {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link to="/execution">Open Execution</Link></Button><Button asChild variant="outline"><Link to="/tasks" search={{view:"unscheduled"}}>Open unscheduled actions</Link></Button></div>
    </Surface>
    <Button asChild variant="outline"><Link to="/financial-lab" search={{}}>Start a new snapshot</Link></Button>
  </div>;
}
function SnapshotEditor({userId}){
  const navigate=useNavigate();
  const [draft,setDraft]=useState(emptyDraft),[preview,setPreview]=useState(null),[busy,setBusy]=useState(false),[attempted,setAttempted]=useState(false),[error,setError]=useState("");
  const lock=useRef(false),requestId=useRef(null);
  const patch=value=>{setDraft(d=>({...d,...value}));setPreview(null);setError("");};
  const updateExpense=(i,value)=>patch({expenses:draft.expenses.map((e,j)=>i===j?{...e,...value}:e)});
  function calculate(){try{setPreview(buildSnapshot(draft));setError("");}catch(e){setPreview(null);setError(e.message);}}
  async function save(){
    if(lock.current||!preview||!userId)return;
    lock.current=true;setBusy(true);setAttempted(true);setError("");
    try{
      if(!requestId.current)requestId.current=crypto.randomUUID();
      const saved=await exclusive(userId,service=>saveSnapshot(service,preview,requestId.current,read));
      await navigate({to:"/financial-lab",search:{snapshot:saved.id}});
    }catch{setError("Save not confirmed. Your preview is retained. Retry the same snapshot to check for a previously saved record, or inspect the saved history before starting again.");}
    finally{lock.current=false;setBusy(false);}
  }
  return <div className="space-y-4">
    <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">1. What is available?</h2><p className="text-sm text-muted-foreground">No account numbers or bank connection needed. Only include money you can actually access now.</p>
      <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Snapshot date<Input type="date" className="mt-1" value={draft.asOf} disabled={attempted} onChange={e=>patch({asOf:e.target.value})}/></label><label className="text-sm">Period through (inclusive)<Input type="date" className="mt-1" value={draft.through} disabled={attempted} onChange={e=>patch({through:e.target.value})}/></label></div>
      <MoneyField label="Total available money now (USD)" value={draft.available} disabled={attempted} onChange={available=>patch({available})}/>
      <MoneyField label="Expected money during this period (optional, excluded from available)" value={draft.expected} disabled={attempted} onChange={expected=>patch({expected})}/>
    </Surface>
    <Surface className="space-y-4 p-5"><h2 className="font-display text-xl">2. Essentials for this period</h2><p className="text-sm text-muted-foreground">Enter amounts still needing to be covered in the selected period. Do not include expenses already paid or costs covered entirely by someone else. Leave unknown amounts blank.</p>
      {draft.expenses.map((e,i)=><div key={i} className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-start"><label className="text-sm">Expense {i+1}<Input className="mt-1" value={e.name} maxLength={120} disabled={attempted} onChange={event=>updateExpense(i,{name:event.target.value})}/></label><MoneyField label="Amount (USD)" value={e.amount} disabled={attempted} onChange={amount=>updateExpense(i,{amount})}/><Button variant="outline" className="self-center" disabled={attempted} onClick={()=>patch({expenses:draft.expenses.filter((_,j)=>j!==i)})}>Remove</Button></div>)}
      <Button variant="outline" disabled={attempted||draft.expenses.length>=MAX_EXPENSES} onClick={()=>patch({expenses:[...draft.expenses,{name:"",amount:""}]})}>Add essential expense</Button>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={draft.complete} disabled={attempted} onChange={e=>patch({complete:e.target.checked})}/>I have included all the essential costs I know need to be covered in this period.</label>
    </Surface>
    <Surface className="space-y-3 p-5"><h2 className="font-display text-xl">3. Resources and possibilities</h2><label className="block text-sm">Optional notes<Textarea className="mt-1" rows={4} value={draft.resources} maxLength={3000} disabled={attempted} onChange={e=>patch({resources:e.target.value})} placeholder="Food or housing support, existing skills, a possible income source, questions to check. Do not enter passwords or account numbers."/></label></Surface>
    {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
    {!attempted&&<Button onClick={calculate}>Preview snapshot</Button>}
    {preview&&<><Summary snapshot={preview}/><p className="text-sm text-muted-foreground">Confirm to save a dated, private record. No action will be created yet.</p><Button disabled={busy||!userId} onClick={save}>{busy?"Saving…":attempted?"Retry confirmed snapshot":"Confirm and save snapshot"}</Button></>}
  </div>;
}
export function FinancialLab({snapshotId}){
  const {user}=useAuth();
  const history=useCollection("Note",{},{sort:"-created_date",limit:200});
  const previous=useRef(snapshotId);
  useEffect(()=>{if(previous.current!==snapshotId){previous.current=snapshotId;history.reload();}},[snapshotId,history.reload]);
  const snapshots=history.items.filter(isSnapshot);
  return <div className="space-y-6">
    <PageHeader eyebrow="Financial Reconstruction · Manual lab" title="Understand what is available." description="Start at zero, with unknown amounts, or wherever you are. Compare essentials with accessible money and choose a practical next step."/>
    <div className="flex flex-wrap gap-3"><Button asChild variant="outline"><Link to="/program/$day" params={{day:"11"}}>Learn: Understand Cash Flow</Link></Button><Button asChild variant="outline"><Link to="/academy">Return to Academy</Link></Button></div>
    {snapshotId?<SavedSnapshot key={snapshotId} id={snapshotId} userId={user?.id}/>:<SnapshotEditor userId={user?.id}/>}
    <Surface className="space-y-3 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl">Saved snapshots</h2><Button variant="outline" size="sm" onClick={history.reload}>Refresh history</Button></div><p className="text-xs text-muted-foreground">Showing snapshots among the latest 200 notes. Previous snapshots are retained rather than overwritten.</p>
      {history.error?<ErrorBlock message="Snapshot history could not load." onRetry={history.reload}/>:history.loading?<LoadingBlock rows={2}/>:snapshots.length?snapshots.map(n=><Link className="block rounded-md border p-3 text-sm" key={n.id} to="/financial-lab" search={{snapshot:n.id}}>{n.title}<span className="ml-2 text-xs text-muted-foreground">{n.created_date?new Date(n.created_date).toLocaleString():""}</span></Link>):<p className="text-sm">No snapshots in the loaded history.</p>}
    </Surface>
  </div>;
}
