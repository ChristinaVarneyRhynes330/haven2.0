import {useEffect,useState} from "react";
import {Check,ImageOff,X} from "lucide-react";
import {ATMOSPHERES,DEFAULT_ATMOSPHERE,findArtwork} from "./atmospheres.js";

export function useAtmosphereImages(expanded){
  const [images,setImages]=useState({});
  useEffect(()=>{
    let active=true;
    const pending=new Set();
    const probe=path=>new Promise(resolve=>{
      if(!active){resolve(false);return;}
      const img=new window.Image();
      const settle=ok=>{img.onload=null;img.onerror=null;pending.delete(cancel);resolve(ok);};
      const cancel=()=>settle(false);
      pending.add(cancel);
      img.onload=()=>settle(img.naturalWidth>0);
      img.onerror=()=>settle(false);
      img.src=path;
    });
    const targets=ATMOSPHERES;
    for(const art of targets){
      findArtwork(art,probe).then(path=>{
        if(active)setImages(current=>({...current,[art.id]:{status:path?"ready":"missing",path}}));
      });
    }
    return ()=>{active=false;for(const cancel of pending)cancel();};
  },[expanded]);
  return images;
}

export function AtmosphereGallery({selected,images,onSelect,onClose,highContrast,sceneLabel,onReset}){
  return <section id="haven-atmospheres" className="haven-atmospheres" aria-label="Artwork atmospheres">
    <div className="haven-atmosphere-heading">
      <div><h2>Atmospheres</h2><p>Choose the artwork for {sceneLabel}. Each space remembers its own selection.</p></div>
      <button type="button" className="haven-atmosphere-close" aria-label="Close atmospheres" onClick={onClose}><X aria-hidden="true" size={20}/></button>
    </div>
    {highContrast&&<p className="haven-atmosphere-message">High contrast keeps the workspaces clear of background artwork. Your selection is saved for when you return to Editorial contrast.</p>}
    {images[selected]?.status==="missing"&&<p className="haven-atmosphere-message" role="status">Your selected artwork is not installed. The original atmosphere or a plain background is shown instead.</p>}
    <div className="haven-atmosphere-grid" role="group" aria-label="Choose an artwork">
      {ATMOSPHERES.map(art=>{
        const state=images[art.id],isSelected=selected===art.id,ready=state?.status==="ready";
        return <button key={art.id} type="button" className="haven-atmosphere-card" aria-pressed={isSelected} disabled={!ready&&art.id!==DEFAULT_ATMOSPHERE} onClick={()=>onSelect(art.id)}>
          <span className="haven-atmosphere-image" aria-hidden="true">
            {ready?<img src={state.path} alt="" width="320" height="180" draggable={false}/>:<span><ImageOff size={20}/>{state?.status==="missing"?"Not installed":"Checking artwork…"}</span>}
            {isSelected&&<span className="haven-atmosphere-check"><Check size={17}/></span>}
          </span>
          <span className="haven-atmosphere-name">{art.title}</span>
          <span className="haven-atmosphere-description">{ready?art.description:state?.status==="missing"?"Not installed":"Checking availability…"}</span>
        </button>;
      })}
    </div>
    <div className="haven-art-gallery-actions"><button type="button" className="haven-inline" onClick={onReset}>Restore curated atmosphere</button>{ATMOSPHERES.some(a=>images[a.id]?.status==="missing")&&<p className="haven-atmosphere-message">Some artwork is missing. Run the artwork installer, then reopen this gallery to check again.</p>}</div>
  </section>;
}

export function AtmosphereStrip({selected,images,onSelect,sceneLabel,onOpen}){
  const installed=ATMOSPHERES.filter(art=>images[art.id]?.status==="ready").length;
  const checked=ATMOSPHERES.every(art=>images[art.id]);
  return <section className="haven-art-strip" aria-label="Your artwork collection">
    <div className="haven-art-strip-header">
      <div><h2>Your collection</h2><p>Set the art for {sceneLabel}</p></div>
      <button className="haven-art-library-link" type="button" onClick={onOpen}> {checked?`${installed}/5 installed`:"Checking artwork…"} <span aria-hidden="true">↗</span></button>
    </div>
    <div className="haven-art-strip-track" role="group" aria-label={`Artwork for ${sceneLabel}`}>
      {ATMOSPHERES.map(art=>{
        const state=images[art.id],ready=state?.status==="ready",isSelected=art.id===selected;
        return <button className="haven-art-tile" type="button" key={art.id} aria-pressed={isSelected} disabled={!ready} onClick={()=>onSelect(art.id)}>
          <span className="haven-art-thumb">{ready?<img src={state.path} alt="" width="320" height="180" draggable={false}/>:<span className="haven-art-missing"><ImageOff size={18} aria-hidden="true"/>{state?.status==="missing"?"Not installed":"Loading…"}</span>}{isSelected&&<span className="haven-art-current"><Check size={14} aria-hidden="true"/></span>}</span>
          <span className="haven-art-title">{art.title}</span>
        </button>;
      })}
    </div>
    {checked&&installed<ATMOSPHERES.length&&<p className="haven-art-install-note" role="status">{installed} of 5 artworks available. Run the installer to add the missing files.</p>}
  </section>;
}
