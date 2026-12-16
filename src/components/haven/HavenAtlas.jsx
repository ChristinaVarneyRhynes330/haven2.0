import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Sprout, Wallet, Brain, Fingerprint, BookOpen, Layers, LockKeyhole, NotebookPen, CalendarDays, Feather } from "lucide-react";
import { useCollection } from "@/lib/data";
import { DEPARTMENTS } from "./pathways.js";

const icons=[Compass,Sprout,Wallet,Brain,Fingerprint,BookOpen,Layers,LockKeyhole];
const tones=["#b9a4d6","#a5c6a4","#e5c797","#7dbdc7","#dba9b5","#9cbed8","#c6b1e3","#d8c3a0"];
const positions=[[50,13],[77,24],[88,50],[77,76],[50,87],[23,76],[12,50],[23,24]];
const plain=["Choose a direction","Find stability","Understand money","Manage attention","Explore income","Learn","Take action","Manage my records"];

export function HavenAtlas({name,onChoose}){
  const [selected,setSelected]=useState(2);
  const [composition,setComposition]=useState("atlas");
  const {items,loading,error,reload}=useCollection("Task",{status:"open"},{sort:"-created_date",limit:1});
  const d=DEPARTMENTS[selected];
  const task=items[0];
  const panel=(<div className="haven-atlas-panel">
        <div className="haven-atlas-heading"><div><p className="haven-kicker"><span className="haven-editorial-label">The living atlas</span><span className="haven-plain-label">Areas of life</span></p><h2>Eight connected directions</h2></div><span className="haven-atlas-number">01 — 08</span></div>
        <div className="haven-atlas-stage">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="haven-atlas-lines">
            <ellipse cx="50" cy="50" rx="38" ry="37" fill="none" stroke="currentColor" strokeWidth=".2" opacity=".5"/>
            <ellipse cx="50" cy="50" rx="29" ry="28" fill="none" stroke="currentColor" strokeWidth=".14" opacity=".35"/>
            {positions.map(([x,y],i)=><line key={i} x1="50" y1="50" x2={x} y2={y} stroke={tones[i]} strokeWidth={selected===i?".45":".13"} opacity={selected===i?1:.5}/>)}
          </svg>
          <div className="haven-atlas-core" aria-hidden="true"><Feather size={34} strokeWidth={1}/><span>H A V E N</span><small>YOUR CENTER</small></div>
          {DEPARTMENTS.map((node,i)=>{const Icon=icons[i];return <button type="button" key={node.number} className="haven-atlas-node" aria-pressed={selected===i} onClick={()=>setSelected(i)} style={{"--node-tone":tones[i],left:positions[i][0]+"%",top:positions[i][1]+"%"}}><span className="haven-node-gem"><Icon size={23} strokeWidth={1.5} aria-hidden="true"/></span><span className="haven-node-label"><span className="haven-editorial-label">{node.name}</span><span className="haven-plain-label">{plain[i]}</span></span></button>})}
        </div>
        <div className="haven-atlas-selection" aria-live="polite"><div><p className="haven-kicker">Selected · {d.number}</p><h3><span className="haven-editorial-label">{d.name}</span><span className="haven-plain-label">{plain[selected]}</span></h3><p>{d.description}</p>{d.note&&<p>{d.note}</p>}</div>{d.pathway==="direction"?<div className="flex flex-wrap gap-2"><Link className="haven-button" to="/future-self">Open Future Self <ArrowRight size={16}/></Link><Link className="haven-button haven-secondary" to="/decisions">Decision Studio</Link></div>:d.pathway==="money"?<Link className="haven-button" to="/financial-lab">Open Financial Lab <ArrowRight size={16}/></Link>:d.pathway==="income"?<Link className="haven-button" to="/income-lab">Open Identity &amp; Income Lab <ArrowRight size={16}/></Link>:d.pathway==="capacity"?<Link className="haven-button" to="/systems">Open Personal Systems Builder <ArrowRight size={16}/></Link>:d.pathway?<button type="button" className="haven-button" onClick={()=>onChoose(d.pathway)}>Choose this direction <ArrowRight size={16}/></button>:<Link className="haven-button" to={d.to}>Open {selected===7?"vault":"workspace"} <ArrowRight size={16}/></Link>}</div>
      </div>);
  const context=(<aside className="haven-context-rail" aria-label="Your current context">
        <section className="haven-context-panel haven-context-primary"><p className="haven-kicker">Your chosen work</p><h2>One thing at a time.</h2>{loading?<p role="status">Loading your actions…</p>:error?<p role="alert">Actions unavailable. <button className="haven-inline" onClick={reload}>Retry</button></p>:task?<><p className="haven-kicker">Most recently saved open action</p><h3>{task.title}</h3>{task.estimate_min>0&&<p>{task.estimate_min} minutes</p>}<Link to="/focus/$taskId" params={{taskId:task.id}} className="haven-button">Open action <ArrowRight size={16}/></Link></>:<><p>No open actions yet. Choose a direction when you are ready.</p><a className="haven-inline" href="#haven-start">Find a starting point <ArrowRight size={15}/></a></>}</section>
        <section className="haven-context-panel"><NotebookPen size={22} aria-hidden="true"/><p className="haven-kicker">Make space</p><h3><span className="haven-editorial-label">Release the mental load.</span><span className="haven-plain-label">Write down your thoughts.</span></h3><p>Capture first. Organize when you have room.</p><Link className="haven-inline" to="/brain-dump">Open brain dump <ArrowRight size={15}/></Link></section>
        <section className="haven-context-panel"><BookOpen size={22} aria-hidden="true"/><p className="haven-kicker">Learn at your pace</p><h3>Understanding changes what is possible.</h3><Link className="haven-inline" to="/academy">Visit Academy <ArrowRight size={15}/></Link></section>
      </aside>);
  return <section className="haven-hq" aria-label="Headquarters">
    <header className="haven-hq-header"><div><p className="haven-kicker">Headquarters · Your personal environment</p><h1>{name?"Welcome, "+name+".":"Your life, in view."}</h1><p>Understand what matters. Choose what comes next.</p></div><Link className="haven-button haven-secondary" to="/workspace"><CalendarDays size={17}/> Daily workspace <ArrowRight size={16}/></Link></header>
    <div className="haven-composition-control"><span className="haven-kicker" id="haven-composition-label">Design preview</span><div role="group" aria-labelledby="haven-composition-label">{[["atlas","Living atlas"],["editorial","Editorial sanctuary"],["atelier","Personal atelier"]].map(([id,label])=><button key={id} type="button" aria-pressed={composition===id} onClick={()=>setComposition(id)}>{label}</button>)}</div><p>Same saved records. Choose how you want to see your workspace.</p></div>
    <div className="haven-hq-grid" data-composition={composition}>{composition==="atlas"?<>{panel}{context}</>:<>{context}{panel}</>}</div>
  </section>;
}
