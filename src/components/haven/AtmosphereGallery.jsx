import {useEffect,useState} from "react";
import {Check,ImageOff,X} from "lucide-react";
import {ATMOSPHERES,DEFAULT_ATMOSPHERE,findArtwork} from "./atmospheres.js";

export function useAtmosphereImages(selected,expanded){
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
    const targets=expanded?ATMOSPHERES:ATMOSPHERES.filter(art=>art.id===selected||art.id===DEFAULT_ATMOSPHERE);
    for(const art of targets){
      findArtwork(art,probe).then(path=>{
        if(active)setImages(current=>({...current,[art.id]:{status:path?"ready":"missing",path}}));
      });
    }
    return ()=>{active=false;for(const cancel of pending)cancel();};
  },[selected,expanded]);
  return images;
}

export function AtmosphereGallery({selected,images,onSelect,onClose,highContrast}){
  return <section id="haven-atmospheres" className="haven-atmospheres" aria-label="Artwork atmospheres">
    <div className="haven-atmosphere-heading">
      <div><h2>Atmospheres</h2><p>Choose the artwork surrounding your spaces. Your selection stays on this device.</p></div>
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
    <p className="haven-atmosphere-message">Missing artwork? Extract the collection into your HAVEN project, then close and reopen this gallery.</p>
  </section>;
}
