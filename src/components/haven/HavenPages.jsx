import { useRef, useState } from "react";
import { HavenAtlas } from "./HavenAtlas";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Brain, Compass, Fingerprint, Layers, Sprout, Wallet, LockKeyhole, Check, Feather, CalendarDays, ListChecks, NotebookPen, Search, Sparkles } from "lucide-react";
import { useProfile, useCollection } from "@/lib/data";
import { entityService } from "@/services/entity-service";
import { PROGRAM, PROGRAM_DAYS } from "@/lib/program";
import { LESSONS, TRACKS } from "@/lib/lessons";
import { CAPACITIES, PATHWAYS, DEPARTMENTS, getPathway, buildPathwayTask } from "./pathways.js";

const icons={compass:Compass,sprout:Sprout,wallet:Wallet,brain:Brain,fingerprint:Fingerprint,book:BookOpen,layers:Layers,vault:LockKeyhole};

function Heading({label,title,description}){
  return <header className="haven-page-heading"><p className="haven-kicker">{label}</p><h1>{title}</h1><p>{description}</p></header>;
}
function Section({label,title,children,action}){
  return <section className="haven-section"><div className="haven-section-heading"><div><p className="haven-kicker">{label}</p><h2>{title}</h2></div>{action}</div>{children}</section>;
}
function ProgressCard(){
  const p=useCollection("ProgramDay",{program_id:PROGRAM.id},{limit:60});
  const completed=new Set(p.items.filter(x=>x.status==="done").map(x=>Number(x.day_number)));
  const resumable=p.items.filter(x=>x.status==="in_progress").sort((a,b)=>String(b.updated_date||"").localeCompare(String(a.updated_date||""))).find(x=>PROGRAM_DAYS.some(d=>d.n===Number(x.day_number)));
  const next=(resumable&&PROGRAM_DAYS.find(d=>d.n===Number(resumable.day_number)))||PROGRAM_DAYS.find(d=>!completed.has(d.n));
  return <div className="haven-resume haven-surface">
    <BookOpen size={26} strokeWidth={1.4} aria-hidden="true"/>
    <div><p className="haven-kicker">Your learning journey</p><h3>Starting From Zero</h3>
    {p.error?<p role="alert">Your progress could not be loaded. <button className="haven-inline" onClick={p.reload}>Try again</button></p>:p.loading?<p role="status">Finding your place…</p>:<p>{completed.size?completed.size+" days marked complete. ":"No catch-up required. "}{next?"A place to return: "+next.title+".":"All 30 days explored. Revisit anything."}</p>}</div>
    <Link className="haven-button haven-secondary" to={!p.loading&&!p.error&&next?"/program/$day":"/program"} params={!p.loading&&!p.error&&next?{day:String(next.n)}:undefined}>{!p.loading&&!p.error&&completed.size>0?"Return to learning":"Explore program"}<ArrowRight size={16} aria-hidden="true"/></Link>
  </div>;
}

export function Headquarters(){
  const {profile,loading:profileLoading,error:profileError}=useProfile();
  const [choice,setChoice]=useState(null);
  const [capacity,setCapacity]=useState(null);
  const [saveState,setSaveState]=useState({key:null,status:"idle"});
  const saving=useRef(false);
  const [showDepartments,setShowDepartments]=useState(false);
  const path=getPathway(choice,capacity);
  const key=choice+":"+capacity;
  function choose(id){setChoice(id);}
  function chooseDepartment(id){choose(id);document.getElementById("haven-start")?.scrollIntoView({block:"start"});document.getElementById("haven-start-title")?.focus({preventScroll:true});}
  async function save(){
    if(!path||saving.current||saveState.key===key&&saveState.status==="saved")return;
    saving.current=true;setSaveState({key,status:"saving"});
    try{await entityService.create("Task",buildPathwayTask(path));setSaveState({key,status:"saved"});}
    catch{setSaveState({key,status:"error"});}
    finally{saving.current=false;}
  }
  const name=profile?.preferred_name?.trim();
  return <div className="haven-pages">
    <HavenAtlas name={name} onChoose={chooseDepartment}/>
    {!profileLoading&&!profileError&&profile?.onboarding_complete!==true&&<section className="haven-first-invitation"><div><p className="haven-kicker">An optional beginning</p><h2>Make this space your own.</h2><p>Five small questions. Preview one action, the spaces you choose, and a moment for yourself.</p></div><Link to="/onboarding" className="haven-button">Personalize my space <ArrowRight size={17}/></Link></section>}
    <section id="haven-start" className="haven-start haven-surface" aria-labelledby="haven-start-title">
      <div className="haven-start-intro"><p className="haven-kicker">A guided beginning · No prerequisites</p><h2 id="haven-start-title" tabIndex={-1}>What would help you most right now?</h2><p>Choose what feels useful today. This is a starting point, not a commitment or a score.</p></div>
      <fieldset disabled={saving.current}><legend>01 / Choose a direction</legend><div className="haven-choices">{PATHWAYS.map(p=><label className="haven-choice" key={p.id} data-selected={choice===p.id}><input type="radio" name="haven-direction" checked={choice===p.id} onChange={()=>choose(p.id)}/><span><strong>{p.title}</strong><small>{p.description}</small></span></label>)}</div></fieldset>
      <fieldset disabled={saving.current}><legend>02 / How much room do you have today?</legend><div className="haven-capacities">{CAPACITIES.map(c=><label className="haven-choice" key={c.id} data-selected={capacity===c.id}><input type="radio" name="haven-capacity" checked={capacity===c.id} onChange={()=>setCapacity(c.id)}/><span><strong>{c.label}</strong><small>{c.detail}</small></span></label>)}</div></fieldset>
      {path?<div className="haven-recommendation" aria-live="polite"><p className="haven-kicker">{path.department} · Your suggested starting point</p><h3>{path.action.title}</h3><p>A {path.action.minutes}-minute action. No purchase, account balance or finished plan required.</p>
        <div className="haven-action-row">
          <Link className="haven-button" to={path.short?"/learn/$lessonId":"/program/$day"} params={path.short?{lessonId:path.lesson}:{day:String(path.day)}}><BookOpen size={17} aria-hidden="true"/> {path.short?"Learn in a few minutes":"Explore connected learning"}</Link>
          <button className="haven-button haven-secondary" type="button" disabled={saveState.status==="saving"||saveState.key===key&&saveState.status==="saved"} onClick={save}>{saveState.key===key&&saveState.status==="saved"?<><Check size={17}/>Saved to Execution</>:saveState.status==="saving"?"Saving…":"Save this action"}</button>
          <Link className="haven-inline" to="/execution">Open Execution Studio <ArrowRight size={15} aria-hidden="true"/></Link>
        </div>
        {saveState.key===key&&saveState.status==="error"&&<p role="alert">The action wasn't confirmed saved. Check your connection and task list before trying again.</p>}
        {saveState.key===key&&saveState.status==="saved"&&<p role="status">Saved to your personal tasks, without a deadline. You decide when to act.</p>}
      </div>:<p className="haven-note">Choose a direction and a capacity to receive a tailored starting point, or skip this entirely and explore the Academy.</p>}
      <p className="haven-note">Your selections stay on this page until you explicitly save an action. You can change direction whenever you want.</p>
    </section>
    <ProgressCard/>
    <Section label="Your developing ecosystem" title="Explore the departments" action={<button type="button" className="haven-inline" aria-expanded={showDepartments} aria-controls="haven-departments" onClick={()=>setShowDepartments(v=>!v)}>{showDepartments?"Show less":"Explore all eight"} <ArrowRight size={15}/></button>}>
      {showDepartments&&<div className="haven-departments" id="haven-departments">{DEPARTMENTS.map(d=>{const Icon=icons[d.icon];const content=<><div className="haven-department-top"><Icon size={24} strokeWidth={1.5}/><span>{d.number}</span></div><h3>{d.name}</h3><p>{d.description}</p>{d.note&&<small>{d.note}</small>}</>;return d.pathway==="direction"?<Link className="haven-department haven-surface" key={d.name} to="/future-self">{content}</Link>:d.pathway==="money"?<Link className="haven-department haven-surface" key={d.name} to="/financial-lab">{content}</Link>:d.pathway==="income"?<Link className="haven-department haven-surface" key={d.name} to="/income-lab">{content}</Link>:d.pathway==="capacity"?<Link className="haven-department haven-surface" key={d.name} to="/systems">{content}</Link>:d.pathway?<button type="button" className="haven-department haven-surface" key={d.name} onClick={()=>chooseDepartment(d.pathway)}>{content}</button>:<Link className="haven-department haven-surface" key={d.name} to={d.to}>{content}</Link>;})}</div>}
      {!showDepartments&&<p className="haven-note">Eight connected areas, organized around what you are developing rather than which tools you need. The first five lead into available guided pathways; the dedicated vault is still in development.</p>}
    </Section>
    <div className="haven-quiet"><span><Sparkles size={20} aria-hidden="true"/> Genius · optional intelligence</span><p>Review your actual saved context and edit a personal planning note. External AI is disabled in this development environment.</p><Link className="haven-inline" to="/assistant">Open Genius <ArrowRight size={16}/></Link></div>
  </div>;
}
export function Academy(){
  return <div className="haven-pages">
    <Heading label="02 / THE ACADEMY" title="Learn to understand. Understand to create." description="An education that belongs to you. Explore the foundations, revisit ideas and connect what you learn to a real situation. No deadlines, grades or catch-up debt."/>
    <div className="haven-academy-feature haven-surface"><div><p className="haven-kicker">FOUNDATIONAL PROGRAM · 30 DAYS, YOUR PACE</p><h2>Starting From Zero</h2><p>{PROGRAM.line}</p><p>Start with no income, no established bank account or financial system. Choose any day, repeat or pause.</p><Link className="haven-button" to="/program">Explore the full program <ArrowRight size={17}/></Link></div><div className="haven-feature-mark" aria-hidden="true"><BookOpen size={72} strokeWidth={.8}/><span>LEARN<br/>WITHOUT<br/>LIMITS</span></div></div>
    <ProgressCard/>
    <Section label="Apply what you learn" title="Financial Reconstruction Lab" action={<Link className="haven-inline" to="/financial-lab">Open lab <ArrowRight size={15}/></Link>}><p className="haven-note">Practice cash-flow concepts using your own manual money snapshot, with no bank connection.</p></Section>
    <Section label="Apply what you learn" title="Identity & Income Lab" action={<Link className="haven-inline" to="/income-lab">Open lab <ArrowRight size={15}/></Link>}><p className="haven-note">Explore existing skills and design a small, zero-cost test.</p></Section>
    <Section label="Apply what you learn" title="Personal Systems Builder" action={<Link className="haven-inline" to="/systems">Open builder <ArrowRight size={15}/></Link>}><p className="haven-note">Build adaptable minimum, standard and recovery routines.</p></Section>
    <Section label="Your knowledge" title="Research & Knowledge Workspace" action={<Link className="haven-inline" to="/research">Open research <ArrowRight size={15}/></Link>}><p className="haven-note">Keep actual sources, questions and connected concepts together.</p></Section>
    <Section label="Knowledge pathways" title="Build understanding in layers">
      <div className="haven-departments">{PROGRAM.weeks.map(w=><Link className="haven-department haven-surface" key={w.n} to="/program/$day" params={{day:String(w.first)}}><span className="haven-kicker">Days {w.first}–{w.last}</span><h3>{w.title}</h3><p>{w.line}</p><span className="haven-link">Explore the first day <ArrowRight size={15}/></span></Link>)}</div>
    </Section>
    <Section label="Smaller learning sessions" title="Learn a concept in 3–5 minutes" action={<Link to="/learn" className="haven-inline">Open Learning Studio <ArrowRight size={15}/></Link>}>
      <div className="haven-departments">{TRACKS.map(t=>{const lesson=LESSONS.find(l=>l.track===t.id);return <Link key={t.id} className="haven-department haven-surface" to="/learn/$lessonId" params={{lessonId:lesson.id}}><p className="haven-kicker">Micro-learning pathway</p><h3>{t.title}</h3><p>{t.blurb}</p><span className="haven-link">Start with {lesson.title} <ArrowRight size={15}/></span></Link>;})}</div>
    </Section>
    <div className="haven-quiet"><h3>Knowledge is only the beginning.</h3><p>Take one idea from a lesson and use it in your own circumstances. You can choose a capacity-based action in Headquarters and save it to your personal execution space.</p><Link className="haven-inline" to="/" hash="haven-start">Connect learning to action <ArrowRight size={16}/></Link></div>
  </div>;
}
const tools=[{to:"/vault",name:"Digital Life Vault",desc:"Find actual records and retain document references.",icon:LockKeyhole},{to:"/research",name:"Research & Knowledge",desc:"Preserve sources, concepts, questions and reasoning.",icon:BookOpen},{to:"/projects",name:"Project workspaces",desc:"Retain project context, records, handoffs and actions.",icon:Layers},{to:"/future-self",name:"Future Self Studio",desc:"Connect your direction to real work and revisable experiments.",icon:Compass},{to:"/decisions",name:"Decision Studio",desc:"Preserve evidence, options, dependencies and decisions.",icon:Compass},{to:"/systems",name:"Personal Systems Builder",desc:"Build routines with minimum, standard and recovery modes.",icon:Brain},{to:"/income-lab",name:"Identity & Income Lab",desc:"Explore skills and record evidence from zero-cost tests.",icon:Fingerprint},{to:"/financial-lab",name:"Financial Reconstruction Lab",desc:"Build a manual money snapshot and choose an action.",icon:Wallet},{to:"/tasks",name:"Your actions",desc:"Manage the steps you've deliberately chosen.",icon:ListChecks},{to:"/calendar",name:"Time & commitments",desc:"See what needs your attention in time.",icon:CalendarDays},{to:"/brain-dump",name:"Clear your mind",desc:"Capture thoughts without organizing them first.",icon:NotebookPen},{to:"/life-areas",name:"Life systems",desc:"Organize areas of life and their related records.",icon:Layers},{to:"/search",name:"Find something",desc:"Return to records without remembering where they are.",icon:Search},{to:"/workspace",name:"Daily workspace",desc:"Access the original daily check-in and focus tools.",icon:Compass}];
export function Execution(){
  const {items,loading,error,reload}=useCollection("Task",{status:"open"},{sort:"-created_date",limit:100});
  const linked=items.filter(t=>Array.isArray(t.tags)&&t.tags.includes("haven-pathway"));
  return <div className="haven-pages"><Heading label="03 / EXECUTION STUDIO" title="Make understanding tangible." description="Put knowledge into practice. Build systems that support your life, not a list that measures your worth."/>
    <section className="haven-surface haven-start"><p className="haven-kicker">YOUR PROJECTS</p><h2>Return to what you are building.</h2><p>Open real project workspaces, keep a record of decisions and dependencies, and save your place.</p><Link className="haven-button" to="/projects">Open project workspaces <ArrowRight size={17}/></Link></section>
    <section className="haven-surface haven-start"><p className="haven-kicker">YOUR CHOSEN ACTIONS</p><h2>From understanding to application</h2>
      {loading?<p role="status">Finding your saved actions…</p>:error?<p role="alert">Your actions couldn't be loaded. <button className="haven-inline" onClick={reload}>Try again</button></p>:linked.length?<div className="haven-saved-actions">{linked.slice(0,6).map(t=><div key={t.id} className="haven-action-item"><span className="haven-task-mark"><Feather size={18}/></span><div><h3>{t.title}</h3><p>{t.estimate_min? t.estimate_min+" minutes · ":""}{t.description}</p></div></div>)}</div>:<><p>Nothing has been chosen yet. Instead of asking you to build a plan from scratch, Headquarters can suggest a small, practical next step.</p><Link to="/" hash="haven-start" className="haven-button">Find one action <ArrowRight size={17}/></Link></>}
      <Link to="/tasks" search={{view:"unscheduled"}} className="haven-inline">Manage unscheduled actions <ArrowRight size={16}/></Link>
      <p className="haven-note">Showing up to six of your most recent open pathway actions from the latest 100 open tasks. All records remain accessible in Your actions.</p>
    </section>
    <Section label="Practical support" title="Tools that serve your direction"><div className="haven-departments">{tools.map(t=><Link className="haven-department haven-surface" to={t.to} key={t.to}><t.icon size={24} strokeWidth={1.5}/><h3>{t.name}</h3><p>{t.desc}</p><span className="haven-link">Open <ArrowRight size={15}/></span></Link>)}</div></Section>
    <div className="haven-quiet"><h3>Returning is part of the process.</h3><p>There is no requirement to finish everything. Choose what matters today, revisit a lesson, or reduce a task to its smallest version.</p><Link to="/academy" className="haven-inline">Return to the Academy <ArrowRight size={16}/></Link></div>
  </div>;
}
