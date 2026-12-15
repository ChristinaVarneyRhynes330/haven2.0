// Bound the UI's wait for reads. Never use this to retry or report failure of a write.
export function withReadDeadline(work, ms=15000){
  let timer;
  const timeout=new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(Object.assign(new Error("This read is taking too long. Check your connection and try again."),{code:"READ_TIMEOUT"})),ms);
  });
  return Promise.race([Promise.resolve().then(work),timeout]).finally(()=>clearTimeout(timer));
}

// Latest request wins; a slow response must not overwrite a newer result.
export function createReadGeneration(){
  let generation=0;
  return {begin:()=>++generation,current:id=>id===generation,invalidate:()=>{generation++;}};
}

// Coalesce concurrent verification only. Never retain a settled result or token.
export function createInFlightVerifier(verify){
  const pending=new Map();
  return (key)=>{
    if(pending.has(key))return pending.get(key);
    const request=Promise.resolve().then(()=>verify(key));
    pending.set(key,request);
    const clear=()=>{if(pending.get(key)===request)pending.delete(key);};
    request.then(clear,clear);
    return request;
  };
}
