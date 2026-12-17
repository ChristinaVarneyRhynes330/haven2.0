import {useRef,useState} from "react";
import {ChevronLeft,ChevronRight,ArrowUpRight} from "lucide-react";
import {artTitle} from "./atmospheres.js";
import {ENVIRONMENTS,wrapRoom,roomPosition,gestureIntent,finishSwipe} from "./spatial-navigation.js";

export function SpatialPortal({active,onSelect,onEnter,reduced,roomArt,highContrast,collection}){
 const stage=useRef(null),gesture=useRef(null),suppress=useRef(false);
 const [drag,setDrag]=useState(0),[dragging,setDragging]=useState(false);
 function reset(){gesture.current=null;setDrag(0);setDragging(false);}
 function down(e){
  suppress.current=false;
  if(!e.isPrimary||e.button!==0||e.target.closest("button,a,input,textarea,select,[contenteditable=true]"))return;
  gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,axis:"pending"};
 }
 function move(e){
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(g.axis==="pending")g.axis=gestureIntent(dx,dy);
  if(g.axis==="vertical"){reset();return;}
  if(g.axis!=="horizontal")return;
  suppress.current=true;setDragging(true);
  if(!e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);
  setDrag(reduced?0:Math.max(-stage.current.clientWidth*.42,Math.min(stage.current.clientWidth*.42,dx*.72)));
 }
 function end(e,cancelled=false){
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x;
  if(g.axis==="horizontal"&&!cancelled)onSelect(finishSwipe(active,dx,stage.current.clientWidth));
  reset();
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 }
 function reflect(e){if(reduced||highContrast||e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--reflection-x",Math.round((e.clientX-r.left)/r.width*100)+"%");e.currentTarget.style.setProperty("--reflection-y",Math.round((e.clientY-r.top)/r.height*100)+"%");}
 function key(e){if(e.target!==e.currentTarget)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();onSelect(wrapRoom(active+(e.key==="ArrowRight"?1:-1)));}else if(e.key==="Enter"){e.preventDefault();onEnter(active);}}
 return <section className="haven-spatial" aria-label="Choose a HAVEN environment" data-room={active}>
  <div className="haven-spatial-world" aria-hidden="true"/>
  {highContrast&&<p className="haven-art-contrast-note" role="status">High contrast is active. Background art and decorative glass effects are intentionally simplified; change Appearance and accessibility to return to Editorial contrast.</p>}
  <div className="haven-entrance-topline"><span>Choose your environment</span><span className="haven-entrance-instruction">Swipe or drag to move between spaces</span></div>
  <div className="haven-spatial-stage" ref={stage} tabIndex={0} aria-label="Environment carousel. Use left and right arrow keys to select, Enter to open." onKeyDown={key} onPointerDown={down} onPointerMove={move} onPointerUp={e=>end(e)} onPointerCancel={e=>end(e,true)} onLostPointerCapture={reset} onPointerLeave={()=>{if(gesture.current?.axis!=="horizontal")reset();}} data-dragging={dragging?"true":"false"} style={{"--haven-drag":drag+"px"}}>
   {ENVIRONMENTS.map((room,i)=><article className="haven-spatial-pane" key={room.to} data-room={i} data-pos={roomPosition(i,active)} onPointerMove={reflect} onClick={()=>{if(suppress.current){suppress.current=false;return;}if(i!==active)onSelect(i);}}>
    <div className="haven-pane-art" aria-hidden="true">{!highContrast&&(roomArt?.[i]?.path?<img src={roomArt[i].path} alt="" draggable={false}/>:<span className="haven-pane-art-placeholder">{roomArt?.[i]?.status==="missing"?"Artwork not installed":"Loading artwork…"}</span>)}</div>
    <div className="haven-pane-reflection" aria-hidden="true"/>
    <div className="haven-pane-details"><span className="haven-spatial-eyebrow">{room.verb}</span>
    <h1>{room.label}</h1>
    {i===active?<><p>{room.description}</p><button className="haven-spatial-enter" type="button" onClick={e=>{e.stopPropagation();onEnter(i);}}>Enter {room.label}<ArrowUpRight size={17} aria-hidden="true"/></button></>:<button className="haven-spatial-side" type="button" onClick={e=>{e.stopPropagation();onSelect(i);}} aria-label={"Select "+room.label}>Bring forward <span aria-hidden="true">↗</span></button>}
   </div>{!highContrast&&roomArt?.[i]&&<span className="haven-pane-art-credit">{artTitle(roomArt[i].id)}</span>}</article>)}
  </div>
  <div className="haven-spatial-controls">
   <button type="button" className="haven-spatial-arrow" onClick={()=>onSelect(wrapRoom(active-1))} aria-label="Previous environment"><ChevronLeft aria-hidden="true"/></button>
   <div className="haven-spatial-dots" role="group" aria-label="Select an environment">{ENVIRONMENTS.map((room,i)=><button key={room.to} type="button" onClick={()=>onSelect(i)} aria-label={room.label} aria-pressed={i===active}><span aria-hidden="true"/></button>)}</div>
   <button type="button" className="haven-spatial-arrow" onClick={()=>onSelect(wrapRoom(active+1))} aria-label="Next environment"><ChevronRight aria-hidden="true"/></button>
   
  </div>{collection}<p className="sr-only" aria-live="polite">{ENVIRONMENTS[active].label} selected.</p>
 </section>;
}
