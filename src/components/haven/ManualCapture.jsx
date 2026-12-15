import { useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Surface } from "@/components/shared/Surface";
import { PageHeader, BackLink } from "@/components/shared/PageHeader";
import { EmptyState, ErrorBlock, LoadingBlock } from "@/components/shared/States";
import { useCollection, useRecord } from "@/lib/data";
import { useAreas } from "@/lib/useAreas";
import { useAuth } from "@/lib/AuthContext";
import { withUserScope } from "@/services/entity-service";
import { withReadDeadline } from "@/lib/read-reliability.js";
import { MAX_CAPTURE, normalizeCapture, generateCandidates, decideCandidate, finishReview, isManualCandidate } from "./manual-capture.js";

const read=fn=>withReadDeadline(fn);
async function exclusive(owner,work){
  if(!owner)throw Error("Verified account required.");
  const run=()=>withUserScope(owner,work);
  return typeof navigator!=="undefined"&&navigator.locks?.request
    ?navigator.locks.request("haven-manual-capture",{ifAvailable:true},held=>{if(!held)throw Error("Another capture operation is running.");return run();})
    :run();
}
export function ManualCapture(){
  const {user}=useAuth();
  const navigate=useNavigate();
  const history=useCollection("BrainDump",{},{sort:"-created_date",limit:60});
  const [text,setText]=useState(""),[filter,setFilter]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const lock=useRef(false);
  async function capture(){
    if(lock.current||!user?.id)return;
    lock.current=true;setBusy(true);setError("");
    try{
      const raw=normalizeCapture(text);
      const dump=await exclusive(user.id,service=>service.create("BrainDump",{raw_text:raw,input_type:"text",status:"new",item_count:0}));
      if(!dump?.id)throw Error("Capture not confirmed.");
      setText("");
      await navigate({to:"/brain-dump/$dumpId",params:{dumpId:dump.id}});
    }catch{setError("Save not confirmed. Your text remains here unless saving succeeded. Refresh history and check whether it is already saved before retrying.");history.reload();}
    finally{lock.current=false;setBusy(false);}
  }
  const visible=history.items.filter(d=>String(d.raw_text||"").toLowerCase().includes(filter.toLowerCase()));
  return <div className="space-y-6">
    <PageHeader eyebrow="Capture first, organize second" title="Brain dump" description="Put your thoughts somewhere safe. You can review them without using AI."/>
    <Surface className="space-y-3 p-5">
      <label htmlFor="manual-capture">What's on your mind?</label>
      <Textarea id="manual-capture" rows={8} maxLength={MAX_CAPTURE} value={text} disabled={busy} onChange={e=>setText(e.target.value)} placeholder="Write freely. Use a new line for each thought if you want to separate them later."/>
      <p className="text-xs text-muted-foreground">{text.length}/{MAX_CAPTURE} characters. Only the original text is saved at this step. Voice and AI are not enabled.</p>
      {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button onClick={capture} disabled={busy||!text.trim()||!user?.id}>{busy?"Saving…":"Save and open review"}</Button>
    </Surface>
    <section className="space-y-3"><h2 className="font-display text-xl">Saved captures</h2><Input aria-label="Search saved captures" placeholder="Search the latest 60 captures" value={filter} onChange={e=>setFilter(e.target.value)}/>
      {history.loading?<LoadingBlock/>:history.error?<ErrorBlock message="Capture history could not load." onRetry={history.reload}/>:visible.length?visible.map(d=><Link key={d.id} to="/brain-dump/$dumpId" params={{dumpId:d.id}} className="block rounded-xl border bg-card p-4"><p className="line-clamp-2 whitespace-pre-wrap">{d.raw_text}</p><p className="mt-2 text-xs text-muted-foreground">{d.status==="reviewed"?"Reviewed":"Open for review"}</p></Link>):<EmptyState title="No matching captures"/>}
    </section>
  </div>;
}
function Candidate({p,areas,disabled,onDecision}){
  const [draft,setDraft]=useState({kind:p.kind==="task"?"task":"note",title:p.title||"",detail:p.detail||"",area_id:p.area_id||""});
  const patch=value=>setDraft(v=>({...v,...value}));
  return <Surface className="space-y-3 p-4">
    <p className="text-xs text-muted-foreground">Candidate {Number(p.order_index)+1}</p>
    {!isManualCandidate(p)?<><p>{p.title}</p><p className="text-sm text-muted-foreground">Older proposal. Check existing records manually. Dismissing this candidate does not remove records that may already have been created.</p><Button variant="outline" disabled={disabled} onClick={()=>onDecision(p,"ignore",draft)}>Dismiss older candidate</Button></>:<>
      <label className="block text-sm">Keep as<select className="mt-1 block w-full rounded-md border bg-background p-2" value={draft.kind} disabled={disabled} onChange={e=>patch({kind:e.target.value})}><option value="note">Note</option><option value="task">Action</option></select></label>
      <label className="block text-sm">Title<Input className="mt-1" maxLength={160} value={draft.title} disabled={disabled} onChange={e=>patch({title:e.target.value})}/></label>
      <label className="block text-sm">Detail<Textarea className="mt-1" maxLength={MAX_CAPTURE} rows={3} value={draft.detail} disabled={disabled} onChange={e=>patch({detail:e.target.value})}/></label>
      <label className="block text-sm">Life area<select className="mt-1 block w-full rounded-md border bg-background p-2" disabled={disabled} value={draft.area_id} onChange={e=>patch({area_id:e.target.value})}><option value="">Unassigned</option>{draft.area_id&&!areas.some(a=>a.id===draft.area_id)&&<option value={draft.area_id}>Existing area (unavailable)</option>}{areas.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
      <div className="flex flex-wrap gap-2">
        <Button disabled={disabled||!draft.title.trim()} onClick={()=>onDecision(p,"approve",draft)}>{draft.kind==="task"?"Add action":"Keep note"}</Button>
        <Button variant="outline" disabled={disabled||!draft.title.trim()} onClick={()=>onDecision(p,"edit",draft)}>Save draft</Button>
        <Button variant="ghost" disabled={disabled} onClick={()=>onDecision(p,"ignore",draft)}>Leave in original only</Button>
      </div>
      {draft.kind==="task"&&<p className="text-xs text-muted-foreground">An open action with no deadline or reminder. It appears in Today and unscheduled actions.</p>}
    </>}
  </Surface>;
}
export function ManualCaptureReview({dumpId}){
  const {user}=useAuth();
  const dump=useRecord("BrainDump",dumpId);
  const proposals=useCollection("Proposal",{dump_id:dumpId},{sort:"order_index",limit:100});
  const {areas,error:areaError}=useAreas();
  const [busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const lock=useRef(false);
  const pending=proposals.items.filter(p=>p.status==="pending");
  const decided=proposals.items.filter(p=>p.status!=="pending");
  const disabled=busy||proposals.loading||!!proposals.error||!user?.id;
  async function operation(work,success){
    if(lock.current||disabled)return;
    lock.current=true;setBusy(true);setError("");setNotice("");
    try{const result=await exclusive(user.id,work);setNotice(typeof success==="function"?success(result):success);}
    catch(e){setError(e?.message==="Use at most 40 nonempty lines per review, or keep this capture as an original note."?e.message:"Operation not confirmed. Refreshing records; check the saved status before retrying.");}
    finally{await Promise.all([proposals.reload(),dump.reload()]);lock.current=false;setBusy(false);}
  }
  if(dump.loading&&!dump.record)return <LoadingBlock/>;
  if(dump.error)return <ErrorBlock message="Could not load this capture." onRetry={dump.reload}/>;
  if(!dump.record)return <EmptyState title="Capture unavailable" action={<Link to="/brain-dump">Return to captures</Link>}/>;
  const reviewed=dump.record.status==="reviewed";
  return <div className="space-y-6">
    <BackLink to="/brain-dump">Brain dump</BackLink>
    <PageHeader title="Review your thoughts" description="Choose what becomes an action or a note. The original stays unchanged."/>
    <Surface className="p-4"><h2 className="font-medium">Original capture</h2><p className="mt-2 whitespace-pre-wrap break-words text-sm">{dump.record.raw_text}</p></Surface>
    {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}{notice&&<p role="status" className="text-sm">{notice}</p>}
    {proposals.error?<ErrorBlock message="Candidates could not be loaded." onRetry={proposals.reload}/>:proposals.loading&&!proposals.items.length?<LoadingBlock/>:<>
      {!reviewed&&!proposals.items.length&&<Surface className="space-y-3 p-4"><h2 className="font-medium">Separate thoughts into candidates</h2><p className="text-sm text-muted-foreground">Each nonempty line becomes an editable note candidate. No meaning, deadline or priority is inferred. Up to 40 lines.</p><Button disabled={disabled} onClick={()=>operation(s=>generateCandidates(s,dumpId,read),"Candidates saved. Nothing has been added to your actions or notes.")}>Separate into candidates</Button></Surface>}
      {areaError&&<p role="status" className="text-sm text-muted-foreground">Life areas unavailable. You can leave a candidate unassigned.</p>}
      {pending.length>0&&<section className="space-y-3"><h2 className="font-display text-xl">{pending.length} to review</h2>{pending.map(p=><Candidate key={p.id+":"+String(p.updated_date||"")} p={p} areas={areas} disabled={disabled||reviewed} onDecision={(candidate,decision,fields)=>operation(s=>decideCandidate(s,dumpId,candidate.id,decision,fields,read),r=>r.record?"Record saved and approval confirmed.":r.ignored?"Kept in original only.":r.edited?"Draft saved.":"Candidate already decided.")}/>)}</section>}
      {decided.length>0&&<Surface className="space-y-2 p-4"><h2 className="font-medium">Decided ({decided.length})</h2>{decided.map(p=><div key={p.id} className="flex flex-wrap justify-between gap-2 text-sm"><span>{p.title}</span><span className="text-muted-foreground">{p.status==="approved"?"Saved "+(p.created_record_type==="Task"?"action":"note"):isManualCandidate(p)?"Original only":"Dismissed older candidate"}</span></div>)}</Surface>}
      {!reviewed&&pending.length===0&&<Button variant="outline" disabled={disabled} onClick={()=>operation(s=>finishReview(s,dumpId,read),"Review closed.")}>Mark as reviewed</Button>}
      {reviewed&&<p role="status">Reviewed. Your original remains available.</p>}
    </>}
    <div className="flex flex-wrap gap-3"><Button asChild variant="outline"><Link to="/today">Open Today</Link></Button><Button asChild variant="outline"><Link to="/tasks" search={{view:"unscheduled"}}>Open actions</Link></Button><Button asChild variant="outline"><Link to="/search">Find saved notes</Link></Button></div>
  </div>;
}
