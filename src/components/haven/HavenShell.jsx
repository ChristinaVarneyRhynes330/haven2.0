import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useTheme } from "next-themes";
import { Compass, BookOpen, Layers, Sparkles, Sun, Moon, Settings, Search, Menu, SlidersHorizontal, NotebookPen, CalendarDays, Wallet, Fingerprint, Brain, ListChecks, ChartNoAxesCombined, LockKeyhole, CircleHelp, Images } from "lucide-react";
import { useProfile } from "@/lib/data";
import { DEFAULT_VIEW, normalizeView } from "./view-preferences.js";
import { SpatialPortal } from "./SpatialPortal";
import { AtmosphereGallery,AtmosphereStrip,useAtmosphereImages } from "./AtmosphereGallery";
import { DEFAULT_ATMOSPHERE,ROOM_SCENES,SCENE_LABELS,sceneKeyForPath,selectedForScene,artworkForSelection,artworkForPane,artTitle } from "./atmospheres.js";
import { ENVIRONMENTS,environmentForPath,entryRoute } from "./spatial-navigation.js";

const places=[{to:"/",label:"Headquarters",icon:Compass,exact:true},{to:"/academy",label:"Academy",icon:BookOpen},{to:"/execution",label:"Execution",icon:Layers}];
const tools=[{to:"/workspace",label:"Daily workspace",icon:Compass},{to:"/today",label:"Today",icon:CalendarDays},{to:"/projects",label:"Projects",icon:Layers},{to:"/research",label:"Research",icon:BookOpen},{to:"/vault",label:"Digital Life Vault",icon:LockKeyhole},{to:"/financial-lab",label:"Financial Lab",icon:Wallet},{to:"/income-lab",label:"Identity & Income",icon:Fingerprint},{to:"/systems",label:"Personal systems",icon:Brain},{to:"/future-self",label:"Future Self",icon:Compass},{to:"/decisions",label:"Decisions",icon:Compass},{to:"/tasks",label:"Actions",icon:ListChecks},{to:"/brain-dump",label:"Clear my mind",icon:NotebookPen},{to:"/review",label:"Weekly review",icon:ChartNoAxesCombined},{to:"/life-areas",label:"My life areas",icon:Layers}];
const groups=[
  {label:"Daily rhythm",routes:["/workspace","/today","/tasks","/brain-dump","/review"]},
  {label:"Build & understand",routes:["/projects","/research","/future-self","/decisions"]},
  {label:"Life infrastructure",routes:["/financial-lab","/income-lab","/systems","/life-areas","/vault"]}
];
const KEY="haven:view-preferences:v1";

export function HavenShell({children}){
  const {resolvedTheme,setTheme}=useTheme();
  const dark=resolvedTheme==="dark";
  const pathname=useRouterState({select:s=>s.location.pathname});
  const navigate=useNavigate();
  const {profile,reload}=useProfile();
  const [portal,setPortal]=useState(pathname==="/");
  const [room,setRoom]=useState(()=>environmentForPath(pathname));
  const portalOrigin=useRef(pathname);
  const mainRef=useRef(null);
  const entering=useRef(false);
  const [view,setView]=useState(DEFAULT_VIEW);
  const [ready,setReady]=useState(false);
  const [open,setOpen]=useState(false);
  const [gallery,setGallery]=useState(false);
  const galleryButton=useRef(null);
  const images=useAtmosphereImages(gallery);
  const [mobile,setMobile]=useState(false);
  const environment=environmentForPath(pathname);
  const sceneKey=sceneKeyForPath(pathname,portal?room:environment,portal);
  const selected=selectedForScene(sceneKey,view.sceneArt);
  const artwork=artworkForSelection(selected,images);
  const roomArt=ROOM_SCENES.map(key=>artworkForPane(selectedForScene(key,view.sceneArt),images));
  const artworkStyle=artwork.path?{"--haven-art":`url("${artwork.path}")`}:images[DEFAULT_ATMOSPHERE]?.status==="missing"?{"--haven-art":"none"}:undefined;
  const studio=pathname==="/learn"||pathname.startsWith("/learn/");
  const immersive=["/onboarding","/morning","/evening","/focus"].some(p=>pathname===p||pathname.startsWith(p+"/"));
  useEffect(()=>{
    try{setView(normalizeView(JSON.parse(window.localStorage.getItem(KEY)||"null")));}catch{/* storage unavailable */}
    setReady(true);
  },[]);
  useEffect(()=>{
    if(!ready)return;
    try{window.localStorage.setItem(KEY,JSON.stringify(view));}catch{/* current session remains usable */}
  },[view,ready]);
  useEffect(()=>{setMobile(false);setOpen(false);setGallery(false);if(portalOrigin.current!==pathname){portalOrigin.current=pathname;setPortal(false);setRoom(environmentForPath(pathname));}if(entering.current){entering.current=false;mainRef.current?.focus({preventScroll:true});}},[pathname]);
  const previousPath=useRef(pathname);
  useEffect(()=>{if(["/settings","/onboarding"].includes(previousPath.current)&&pathname!==previousPath.current)reload();previousPath.current=pathname;},[pathname,reload]);
  const reduced=view.motion==="reduced"||Boolean(profile?.reduced_motion);
  const high=view.contrast==="high"||Boolean(profile?.high_contrast);
  const larger=Boolean(profile?.larger_text);
  useEffect(()=>{
    const root=document.documentElement;
    root.dataset.havenMotion=reduced?"reduced":"system";
    root.dataset.havenContrast=high?"high":"rich";
    root.dataset.havenText=larger?"large":"normal";
    return ()=>{delete root.dataset.havenMotion;delete root.dataset.havenContrast;delete root.dataset.havenText;};
  },[reduced,high,larger]);
  function showPortal(){setRoom(environmentForPath(pathname));setPortal(true);setMobile(false);setOpen(false);setGallery(false);requestAnimationFrame(()=>document.querySelector(".haven-spatial-stage")?.focus({preventScroll:true}));}
  function enterRoom(i){setGallery(false);setPortal(false);setRoom(i);const to=entryRoute(pathname,i);if(pathname!==to){entering.current=true;navigate({to});}else requestAnimationFrame(()=>mainRef.current?.focus({preventScroll:true}));}
  const patch=(value)=>setView(v=>normalizeView({...v,...value}));
  function chooseArtwork(id){setView(v=>normalizeView({...v,sceneArt:{...v.sceneArt,[sceneKey]:id}}));}
  function resetArtwork(){setView(v=>{const sceneArt={...v.sceneArt};delete sceneArt[sceneKey];return normalizeView({...v,sceneArt});});}
  function openGallery(){setOpen(false);setGallery(true);requestAnimationFrame(()=>document.getElementById("haven-atmospheres")?.scrollIntoView({block:"nearest",behavior:"instant"}));}
  const attributes={style:artworkStyle,"data-atmosphere":artwork.id,"data-scene-key":sceneKey,"data-density":view.density,"data-contrast":high?"high":"rich","data-plain":view.plain?"true":"false","data-focus":view.focus?"true":"false"};
  if(pathname==="/onboarding")return <div className="haven-onboarding-shell haven-scene-flow" data-scene="1" {...attributes}><a className="sr-only-focusable" href="#main">Skip to content</a><main id="main">{children}</main></div>;
  if(studio||immersive)return <div className="haven-legacy-flow haven-scene-flow" data-scene={environment} {...attributes}><a className="sr-only-focusable" href="#main">Skip to content</a><div className="haven-scene-escape"><Link to={studio?"/academy":"/execution"} className="haven-scene-back"><span aria-hidden="true">←</span> {studio?"Academy":"Execution"}</Link><span>HAVEN · {studio?"Learning sanctuary":"Focused workspace"}</span></div><main id="main" className={immersive?"mx-auto max-w-3xl px-4 py-6 sm:px-6":""}>{children}</main><Link className="haven-return" to={studio?"/academy":"/execution"}>Return to {studio?"Academy":"Execution"}</Link></div>;
  return <div className="haven-shell haven-experience" data-spatial={portal?"portal":"workspace"} data-room={room} data-scene={environment} data-tools-open={mobile?"true":"false"} data-environment={pathname==="/academy"?"academy":pathname==="/execution"?"execution":pathname==="/"?"hq":"department"} {...attributes}>
    <a className="sr-only-focusable fixed top-2 left-2 z-50 haven-button" href="#main" onClick={e=>{if(portal){e.preventDefault();setPortal(false);requestAnimationFrame(()=>mainRef.current?.focus());}}}>Skip to content</a>
    <header className="haven-header">
      <Link to="/" onClick={()=>{setPortal(pathname==="/");setRoom(1);}} className="haven-brand" aria-label="HAVEN Headquarters"><span className="haven-brand-emblem" aria-hidden="true">✧</span><span><strong>H A V E N</strong><small>THE ART &amp; SCIENCE OF LIVING</small></span></Link>
      <nav aria-label="Main environments" className="haven-nav">{portal?ENVIRONMENTS.map((p,i)=><button key={p.to} type="button" aria-pressed={room===i} onClick={()=>setRoom(i)} className={"haven-nav-link "+(room===i?"is-active":"")}><span>{p.label}</span></button>):places.map(p=><Link key={p.to} to={p.to} onClick={()=>setPortal(false)} activeOptions={{exact:!!p.exact}} activeProps={{"aria-current":"page",className:"haven-nav-link is-active"}} className="haven-nav-link"><p.icon size={18} strokeWidth={1.6} aria-hidden="true"/><span>{p.label}</span></Link>)}</nav>
      <div className="haven-header-tools">
        {!portal&&<button className="haven-spatial-return" type="button" onClick={showPortal}>Environments <span aria-hidden="true">✧</span></button>}
        <Link className="haven-icon-button" to="/search" aria-label="Search your records" title="Search"><Search size={19}/></Link>
        <button className="haven-icon-button" onClick={()=>setTheme(dark?"light":"dark")} type="button" aria-label={dark?"Switch to Antique Reverie light theme":"Switch to Enchanted Forest dark theme"}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
        <button className="haven-icon-button" type="button" aria-expanded={open} aria-controls="haven-view-controls" aria-label="Appearance and accessibility" onClick={()=>{setGallery(false);setOpen(v=>!v);}}><SlidersHorizontal size={19}/></button>
        <button ref={galleryButton} className="haven-spatial-return haven-atmosphere-toggle" type="button" aria-expanded={gallery} aria-controls="haven-atmospheres" onClick={()=>{setOpen(false);setGallery(v=>!v);}}><Images size={18} aria-hidden="true"/>Atmospheres</button>
        {!portal&&!view.focus&&<button className="haven-spatial-return haven-tools-toggle" type="button" aria-expanded={mobile} aria-controls="haven-tools" onClick={()=>setMobile(v=>!v)}><Menu size={18} aria-hidden="true"/>{mobile?"Hide tools":"Tools"}</button>}
      </div>
    </header>
    {open&&<section id="haven-view-controls" className="haven-view-panel" aria-label="Appearance and accessibility">
      <div><p className="haven-kicker">Make this space yours</p><h2>Comfort & clarity</h2><p>Changes apply immediately and are saved on this device.</p></div>
      <label>Layout <select value={view.density} onChange={e=>patch({density:e.target.value})}><option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
      <label>Contrast <select value={view.contrast} onChange={e=>patch({contrast:e.target.value})}><option value="rich">Editorial</option><option value="high">High contrast</option></select></label>
      <label>Motion <select value={view.motion} onChange={e=>patch({motion:e.target.value})}><option value="system">Follow system</option><option value="reduced">Reduce motion</option></select></label>
      {profile?.reduced_motion&&<p>Reduced motion is also enabled in your profile.</p>}
      {profile?.high_contrast&&<p>High contrast is enabled in your profile.</p>}
      <label><input type="checkbox" checked={view.plain} onChange={e=>patch({plain:e.target.checked})}/> Plain-language workspace labels</label>
      <label><input type="checkbox" checked={view.focus} onChange={e=>patch({focus:e.target.checked})}/> Focus layout (hide side navigation)</label>
      <button className="haven-inline" type="button" onClick={()=>setView(DEFAULT_VIEW)}>Reset display preferences</button>
    </section>}
    {gallery&&<AtmosphereGallery selected={selected} images={images} highContrast={high} sceneLabel={SCENE_LABELS[sceneKey]} onSelect={chooseArtwork} onReset={resetArtwork} onClose={()=>{setGallery(false);galleryButton.current?.focus();}}/>}
    {portal&&<SpatialPortal active={room} onSelect={setRoom} onEnter={enterRoom} reduced={reduced} roomArt={roomArt} highContrast={high} collection={<AtmosphereStrip selected={selected} images={images} onSelect={chooseArtwork} sceneLabel={SCENE_LABELS[sceneKey]} onOpen={openGallery}/>}/>}
    <div className="haven-workbench" hidden={portal}>
      <aside className={"haven-toolrail "+(mobile?"is-open":"")} id="haven-tools" hidden={!mobile||view.focus}>
        <div className="haven-rail-title"><p className="haven-kicker">Your workspace</p><h2>Daily life</h2></div>
        <nav aria-label="Daily workspace tools">{groups.map(g=><div className="haven-tool-group" key={g.label}><h3>{g.label}</h3>{g.routes.map(route=>{const t=tools.find(x=>x.to===route);return <Link key={t.to} to={t.to} className="haven-tool-link" activeProps={{"aria-current":"page",className:"haven-tool-link is-active"}}><t.icon size={18} strokeWidth={1.5} aria-hidden="true"/><span>{t.label}</span></Link>;})}</div>)}</nav>
        <div className="haven-rail-divider"/>
        <Link className="haven-tool-link" to="/assistant"><Sparkles size={18} aria-hidden="true"/><span>Genius <small>Manual planning · AI off</small></span></Link>
        <Link className="haven-tool-link" to="/settings"><Settings size={18} aria-hidden="true"/> Account & privacy</Link>
        <Link className="haven-tool-link" to="/more"><CircleHelp size={18} aria-hidden="true"/> All tools</Link>
        <div className="haven-rail-note"><span>✧</span><p>Develop at your own pace.</p></div>
      </aside>
      <main id="main" ref={mainRef} tabIndex={-1} className="haven-main"><div className="haven-scene-caption"><span>{SCENE_LABELS[sceneKey]}</span><button type="button" className="haven-scene-art-button" onClick={openGallery}>{artTitle(artwork.id)} <Images size={15} aria-hidden="true"/></button></div><div className="haven-scene-content">{children}</div></main>
    </div>
    <footer className="haven-footer" hidden={portal}><span>HAVEN · Your life, your pace.</span><Link to="/workspace">Daily workspace</Link><Link to="/settings">Privacy & settings</Link><Link to="/more">All tools</Link></footer>
  </div>;
}
