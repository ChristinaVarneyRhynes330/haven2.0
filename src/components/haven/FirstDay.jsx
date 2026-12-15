import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Check, Feather, Layers, ListChecks } from "lucide-react";
import { useProfile } from "@/lib/data";
import { withUserScope } from "@/services/entity-service";
import { useAuth } from "@/lib/AuthContext";
import { withReadDeadline } from "@/lib/read-reliability.js";
import { CAPACITIES, PATHWAYS, getPathway, buildPathwayTask } from "./pathways.js";
import { FIRST_DAY_AREAS, RITUALS, buildFirstDay, saveFirstDay } from "./first-day.js";

const questions=[
  {title:"What may we call you?",detail:"A name is optional. HAVEN can be your space without a label."},
  {title:"What would make life feel a little more manageable?",detail:"Pick a direction, not a permanent goal."},
  {title:"How much room do you have right now?",detail:"There is no best answer. Your starting point can be as small as you need."},
  {title:"Which parts of life would you like space for?",detail:"Choose only what is useful. You can add or change areas later."},
  {title:"How would you like to return to yourself?",detail:"Choose an optional check-in. Nothing will be scheduled or sent to you."},
];
function Choice({label,detail,checked,onChange,name,multiple=false}){
  return <label className="haven-first-choice" data-selected={checked}><input type={multiple?"checkbox":"radio"} name={name} checked={checked} onChange={onChange}/><span><strong>{label}</strong>{detail&&<small>{detail}</small>}</span></label>;
}
function Preview({plan,receipt,includeAction,setIncludeAction,locked}){
  const actual=!!receipt;
  const areas=actual?receipt.areas:plan.areas;
  const task=actual?receipt.task:plan.task;
  const ritual=actual?receipt.ritual:plan.ritual;
  return <div className="haven-first-preview">
    <section className="haven-first-piece"><Layers size={23} aria-hidden="true"/><p className="haven-kicker">01 · Your spaces</p><h3>Make room for your life.</h3>{areas.length?<div className="haven-first-tags">{areas.map(a=><span key={a.name}>{a.name}{a.state==="archived"?" (already archived)":a.state==="hidden"?" (already hidden)":""}</span>)}</div>:<p>No areas selected. Add them whenever you want.</p>}</section>
    <section className="haven-first-piece"><ListChecks size={23} aria-hidden="true"/><p className="haven-kicker">02 · One next step</p><h3>{task?.title||"No action required."}</h3>{task&&<p>{task.estimate_min} minutes · no deadline added by setup{actual&&task.status!=="open"?" · "+task.status:""}</p>}
    {!actual&&task&&<label className="haven-first-confirm"><input type="checkbox" checked={includeAction} disabled={locked} onChange={e=>setIncludeAction(e.target.checked)}/> Include this action in my workspace</label>}
    {actual&&task&&<Link className="haven-inline" to="/tasks" search={{view:"unscheduled"}}>Open my actions <ArrowRight size={15}/></Link>}</section>
    <section className="haven-first-piece"><Feather size={23} aria-hidden="true"/><p className="haven-kicker">03 · A moment for you</p><h3>{ritual?.label||"Return whenever you like."}</h3><p>{ritual?.description||"No ritual selected."}</p>{actual&&ritual&&<Link className="haven-inline" to={ritual.to}>Open check-in <ArrowRight size={15}/></Link>}</section>
  </div>;
}
export function FirstDay(){
  const {profile,loading,error,reload}=useProfile();
  const {user}=useAuth();
  const [step,setStep]=useState(0);
  const [name,setName]=useState("");
  const [direction,setDirection]=useState("");
  const [capacity,setCapacity]=useState("");
  const [areas,setAreas]=useState([]);
  const [ritualId,setRitualId]=useState("");
  const [includeAction,setIncludeAction]=useState(true);
  const [saving,setSaving]=useState(false);
  const [attempted,setAttempted]=useState(false);
  const [receipt,setReceipt]=useState(null);
  const [saveError,setSaveError]=useState("");
  const initialized=useRef(false),lock=useRef(false),heading=useRef(null);
  useEffect(()=>{if(!loading&&!error&&!initialized.current){initialized.current=true;setName(profile?.preferred_name||"");}},[loading,error,profile]);
  useEffect(()=>{heading.current?.focus();},[step,receipt]);
  const path=getPathway(direction,capacity);
  const plan=buildFirstDay({name,areaNames:areas,ritualId,task:path?buildPathwayTask(path):null});
  const toggleArea=area=>setAreas(current=>current.includes(area)?current.filter(a=>a!==area):[...current,area]);
  async function confirm(){
    if(lock.current||loading||error||!user?.id||profile?.onboarding_complete===true||receipt)return;
    lock.current=true;setSaving(true);setAttempted(true);setSaveError("");
    const confirmed={...plan,task:includeAction?plan.task:null};
    const work=()=>withUserScope(user.id,service=>saveFirstDay(service,confirmed,fn=>withReadDeadline(fn)));
    try{
      const result=typeof navigator!=="undefined"&&navigator.locks?.request
        ?await navigator.locks.request("haven-first-day-setup",{ifAvailable:true},async held=>{if(!held)throw new Error("Setup already running");return work();})
        :await work();
      setReceipt(result);
    }catch{setSaveError("Setup wasn't fully confirmed. Some selected records may already be saved. Retry the same choices to check those records before continuing, or return to Headquarters.");}
    finally{lock.current=false;setSaving(false);}
  }
  const done=receipt||(!loading&&!error&&profile?.onboarding_complete===true);
  return <div className="haven-first-day">
    <header className="haven-first-top"><Link className="haven-brand" to="/"><span className="haven-brand-emblem" aria-hidden="true">✧</span><span><strong>H A V E N</strong><small>THE ART &amp; SCIENCE OF LIVING</small></span></Link>{!saving&&<Link className="haven-inline" to="/">Return to Headquarters</Link>}</header>
    {loading?<div className="haven-first-panel" role="status"><h1>Preparing your space…</h1></div>:error?<div className="haven-first-panel" role="alert"><h1>We couldn't load your setup.</h1><p>We won't create anything until your existing profile is checked.</p><button className="haven-button" onClick={reload}>Try again</button></div>:done?<div className="haven-first-panel">
      <p className="haven-kicker">Your beginning · confirmed</p><h1 tabIndex={-1} ref={heading}>{receipt&&!receipt.alreadyComplete?"Your first day is ready.":"Your space is already set up."}</h1>
      {receipt&&!receipt.alreadyComplete?<><p>Here is what you chose. No deadline, score, or automatic reminder.</p><Preview plan={plan} receipt={receipt}/></>:<p>Nothing new was created. Explore your existing areas and actions or change preferences in Settings.</p>}
      <div className="haven-first-actions"><Link className="haven-button" to="/">Enter Headquarters <ArrowRight size={17}/></Link><Link className="haven-button haven-secondary" to="/today">See Today</Link></div>
    </div>:<div className="haven-first-panel">
      <p className="haven-kicker">{step<5?"A beginning, not an assessment · "+(step+1)+" / 5":attempted?"Resume · verify existing records":"Preview · nothing saved yet"}</p>
      <div className="haven-first-progress" aria-hidden="true">{questions.map((_,i)=><span key={i} data-active={i<=step}/>)}</div>
      {step<5?<div key={step} className="haven-first-question"><h1 tabIndex={-1} ref={heading}>{questions[step].title}</h1><p>{questions[step].detail}</p>
        {step===0&&<label className="haven-first-name"><span>Preferred name (optional)</span><input type="text" value={name} maxLength={80} autoComplete="given-name" onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>}
        {step===1&&<fieldset className="haven-first-options"><legend className="sr-only">Direction</legend>{PATHWAYS.map(p=><Choice key={p.id} name="first-direction" label={p.title} detail={p.description} checked={direction===p.id} onChange={()=>setDirection(p.id)}/>)}<Choice name="first-direction" label="Not sure yet" checked={!direction} onChange={()=>setDirection("")}/></fieldset>}
        {step===2&&<fieldset className="haven-first-options"><legend className="sr-only">Capacity</legend>{CAPACITIES.map(c=><Choice key={c.id} name="first-capacity" label={c.label} detail={c.detail} checked={capacity===c.id} onChange={()=>setCapacity(c.id)}/>)}<Choice name="first-capacity" label="Not today" checked={!capacity} onChange={()=>setCapacity("")}/></fieldset>}
        {step===3&&<fieldset className="haven-first-options haven-first-areas"><legend className="sr-only">Life areas</legend>{FIRST_DAY_AREAS.map(a=><Choice key={a.name} multiple label={a.name} checked={areas.includes(a.name)} onChange={()=>toggleArea(a.name)}/>)}</fieldset>}
        {step===4&&<fieldset className="haven-first-options"><legend className="sr-only">Optional ritual</legend>{RITUALS.map(r=><Choice key={r.id} name="first-ritual" label={r.label} detail={r.description} checked={ritualId===r.id} onChange={()=>setRitualId(r.id)}/>)}<Choice name="first-ritual" label="No ritual for now" checked={!ritualId} onChange={()=>setRitualId("")}/></fieldset>}
      </div>:<><h1 tabIndex={-1} ref={heading}>See your first day take shape.</h1><p>Only these choices will be saved if you confirm. The check-in is a preference, not an appointment.</p><Preview plan={plan} includeAction={includeAction} setIncludeAction={setIncludeAction} locked={attempted}/></>}
      {saveError&&<p className="haven-first-error" role="alert">{saveError}</p>}
      <div className="haven-first-actions">
        {step>0&&!attempted&&<button type="button" className="haven-button haven-secondary" onClick={()=>setStep(s=>s-1)}><ArrowLeft size={17}/> Back</button>}
        {step<5?<button type="button" className="haven-button" onClick={()=>setStep(s=>s+1)}>{step===4?"Preview my first day":"Continue"}<ArrowRight size={17}/></button>:<button type="button" className="haven-button" onClick={confirm} disabled={saving||!user?.id}>{saving?"Saving your confirmed choices…":attempted?"Retry confirmed choices":"Create my first day"}{!saving&&<Check size={17}/>}</button>}
      </div>
      <p className="haven-first-foot">{saving?"Please keep this page open while your choices are being saved.":"Every question is optional. You can leave without completing setup. No AI processing is used."}</p>
    </div>}
  </div>;
}
