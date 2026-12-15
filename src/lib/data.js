import { useCallback, useEffect, useRef, useState } from "react";
import { entityService } from "@/services/entity-service";
import { createReadGeneration, withReadDeadline } from "./read-reliability.js";

const independent=import.meta.env.VITE_HAVEN_INDEPENDENT==="true";
const read=work=>independent?withReadDeadline(work):Promise.resolve().then(work);
const asArray=result=>Array.isArray(result)?result:result?.items||[];

/** Page of records, with explicit read failure and last-request-wins semantics. */
export function useCollection(entityName, query = {}, options = {}) {
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
  const key=JSON.stringify({query,options});
  const generation=useRef(null);
  if(!generation.current)generation.current=createReadGeneration();
  const reload=useCallback(async()=>{
    const g=generation.current,id=g.begin();
    setLoading(true);setError(null);
    try{
      const args=JSON.parse(key);
      const result=await read(()=>entityService.filter(entityName,args.query,args.options));
      if(g.current(id))setItems(asArray(result));
    }catch(err){if(g.current(id))setError(err);}
    finally{if(g.current(id))setLoading(false);}
  },[entityName,key]);
  useEffect(()=>{
    setItems([]);reload();
    return ()=>generation.current.invalidate();
  },[reload]);
  return {items,setItems,loading,error,reload};
}

export function useProfile(){
  const {items,setItems,loading,error,reload}=useCollection("Profile",{},{limit:1});
  const profile=items[0]||null;
  const save=useCallback(async patch=>{
    if(loading||error)throw new Error("Your existing profile has not been loaded. Try again after the read completes.");
    if(profile?.id){
      const updated=await entityService.update("Profile",profile.id,patch);
      const next={...profile,...patch,...(updated||{})};
      setItems([next]);return next;
    }
    const created=await entityService.create("Profile",patch);
    setItems([created]);return created;
  },[profile,loading,error,setItems]);
  return {profile,loading,error,save,reload};
}

export function useRecord(entityName,id){
  const [record,setRecord]=useState(null);
  const [loading,setLoading]=useState(!!id);
  const [error,setError]=useState(null);
  const generation=useRef(null);
  if(!generation.current)generation.current=createReadGeneration();
  const reload=useCallback(async()=>{
    const g=generation.current,request=g.begin();
    setError(null);
    if(!id){setRecord(null);setLoading(false);return;}
    setLoading(true);
    try{
      const result=await read(()=>entityService.get(entityName,id));
      if(g.current(request))setRecord(result);
    }catch(err){if(g.current(request)){setRecord(null);setError(err);}}
    finally{if(g.current(request))setLoading(false);}
  },[entityName,id]);
  useEffect(()=>{
    setRecord(null);reload();
    return ()=>generation.current.invalidate();
  },[reload]);
  return {record,setRecord,loading,error,reload};
}
