import {useEffect,useRef,useState} from "react";
import {Button} from "@/components/ui/button";
import {SPEEDS} from "./learning-core.js";
// Only explicitly local browser voices are eligible. Text never goes to a remote voice.
export function ReadAlong({segments}){
 const [rate,setRate]=useState(1.25),[voices,setVoices]=useState([]),[voiceName,setVoiceName]=useState(""),[active,setActive]=useState(-1),[status,setStatus]=useState("idle"),[error,setError]=useState("");
 const generation=useRef(0),utterance=useRef(null);
 const key=JSON.stringify(segments);
 useEffect(()=>{if(typeof window==="undefined"||!window.speechSynthesis)return;const synth=window.speechSynthesis;const load=()=>setVoices(synth.getVoices().filter(v=>v.localService===true));load();synth.addEventListener("voiceschanged",load);return()=>synth.removeEventListener("voiceschanged",load);},[]);
 function stop(){generation.current++;if(typeof window!=="undefined")window.speechSynthesis?.cancel();utterance.current=null;setActive(-1);setStatus("idle");}
 useEffect(()=>{return()=>{generation.current++;if(typeof window!=="undefined")window.speechSynthesis?.cancel();};},[key]);
 const chosen=voices.find(v=>v.name===voiceName)||voices.find(v=>v.lang.startsWith("en"))||voices[0];
 function play(start=0){
  stop();setError("");const synth=window.speechSynthesis;
  if(!synth||!chosen){setError("No local narration voice is available. The text remains available to read.");return;}
  const run=++generation.current;
  function next(i){if(generation.current!==run)return;if(i>=segments.length){setActive(-1);setStatus("idle");return;}
   setActive(i);setStatus("playing");
   const u=new SpeechSynthesisUtterance(segments[i]);utterance.current=u;u.voice=chosen;u.rate=rate;
   u.onend=()=>next(i+1);u.onerror=()=>{if(generation.current===run){setStatus("idle");setActive(-1);setError("Narration stopped. You can try again or continue reading.");}};
   synth.speak(u);
  }next(start);
 }
 function pause(){window.speechSynthesis.pause();setStatus("paused");}
 function resume(){window.speechSynthesis.resume();setStatus("playing");}
 return <section className="haven-reading-pane space-y-3 rounded border p-3" aria-label="Read and listen"><div className="haven-reader-controls flex flex-wrap gap-2 items-end"><label className="text-sm">Narration speed<select className="block rounded border bg-background p-2" value={rate} onChange={e=>{stop();setRate(Number(e.target.value));}}>{SPEEDS.map(r=><option key={r} value={r}>{r}×</option>)}</select></label><label className="text-sm">Local voice<select className="block max-w-52 rounded border bg-background p-2" value={chosen?.name||""} disabled={!voices.length} onChange={e=>{stop();setVoiceName(e.target.value);}}>{voices.length?voices.map(v=><option key={v.name} value={v.name}>{v.name}</option>):<option value="">No local voice</option>}</select></label><Button size="sm" disabled={!chosen||!segments.length} onClick={()=>play(0)}>Listen</Button>{status==="playing"&&<Button size="sm" variant="outline" onClick={pause}>Pause</Button>}{status==="paused"&&<Button size="sm" variant="outline" onClick={resume}>Resume</Button>}{status!=="idle"&&<Button size="sm" variant="outline" onClick={stop}>Stop</Button>}</div><p className="text-xs text-muted-foreground">Optional on-device narration. Highlight follows the spoken section, not individual words. No autoplay.</p>{!chosen&&<p className="text-sm">Local speech is unavailable on this browser or device. Reading still works.</p>}{error&&<p role="alert" className="text-sm">{error}</p>}<div className="haven-reading-text space-y-3">{segments.map((s,i)=><p key={i} aria-current={active===i?"true":undefined} className={"whitespace-pre-wrap break-words text-sm leading-relaxed rounded p-2 "+(active===i?"bg-secondary ring-2 ring-primary":"")}>{s}</p>)}</div></section>;
}
